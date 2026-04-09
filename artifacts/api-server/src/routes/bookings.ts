import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, bookingsTable, packagesTable } from "@workspace/db";
import {
  CreateBookingBody,
  GetBookingParams,
  GetBookingResponse,
  UpdateBookingStatusParams,
  UpdateBookingStatusBody,
  UpdateBookingStatusResponse,
  ListBookingsResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/bookings", async (_req, res): Promise<void> => {
  const bookings = await db.select().from(bookingsTable).orderBy(bookingsTable.createdAt);
  const mapped = bookings.map((b) => ({
    ...b,
    createdAt: b.createdAt instanceof Date ? b.createdAt.toISOString() : b.createdAt,
  }));
  res.json(ListBookingsResponse.parse(mapped));
});

router.post("/bookings", async (req, res): Promise<void> => {
  const parsed = CreateBookingBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [pkg] = await db.select().from(packagesTable).where(eq(packagesTable.id, parsed.data.packageId));
  if (!pkg) {
    res.status(400).json({ error: "Package not found" });
    return;
  }
  const [booking] = await db.insert(bookingsTable).values({
    packageId: parsed.data.packageId,
    packageName: pkg.name,
    name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone,
    carModel: parsed.data.carModel,
    message: parsed.data.message,
    status: "pending",
  }).returning();
  const mappedBooking = { ...booking, createdAt: booking.createdAt instanceof Date ? booking.createdAt.toISOString() : booking.createdAt };
  res.status(201).json(GetBookingResponse.parse(mappedBooking));
});

router.get("/bookings/:id", async (req, res): Promise<void> => {
  const params = GetBookingParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [booking] = await db.select().from(bookingsTable).where(eq(bookingsTable.id, params.data.id));
  if (!booking) {
    res.status(404).json({ error: "Booking not found" });
    return;
  }
  const mappedBooking = { ...booking, createdAt: booking.createdAt instanceof Date ? booking.createdAt.toISOString() : booking.createdAt };
  res.json(GetBookingResponse.parse(mappedBooking));
});

router.patch("/bookings/:id", async (req, res): Promise<void> => {
  const params = UpdateBookingStatusParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdateBookingStatusBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const updateData: Record<string, unknown> = { status: parsed.data.status };
  if (parsed.data.adminReply !== undefined) updateData.adminReply = parsed.data.adminReply;

  const [booking] = await db.update(bookingsTable).set(updateData).where(eq(bookingsTable.id, params.data.id)).returning();
  if (!booking) {
    res.status(404).json({ error: "Booking not found" });
    return;
  }
  const mappedB = { ...booking, createdAt: booking.createdAt instanceof Date ? booking.createdAt.toISOString() : booking.createdAt };
  res.json(UpdateBookingStatusResponse.parse(mappedB));
});

export default router;
