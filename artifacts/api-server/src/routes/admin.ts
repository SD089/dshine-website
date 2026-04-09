import { Router, type IRouter } from "express";
import { db, bookingsTable, contactMessagesTable, packagesTable } from "@workspace/db";
import { count, eq, isNull, sql } from "drizzle-orm";
import { AdminLoginBody } from "@workspace/api-zod";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "dshine2024";

const router: IRouter = Router();

router.post("/admin/login", async (req, res): Promise<void> => {
  const parsed = AdminLoginBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  if (parsed.data.password !== ADMIN_PASSWORD) {
    res.status(401).json({ error: "Invalid password" });
    return;
  }
  (req.session as Record<string, unknown>).adminLoggedIn = true;
  res.json({ loggedIn: true, username: "Selman Delic" });
});

router.post("/admin/logout", async (req, res): Promise<void> => {
  req.session.destroy(() => {
    res.clearCookie("connect.sid");
    res.json({ success: true });
  });
});

router.get("/admin/me", async (req, res): Promise<void> => {
  const loggedIn = !!(req.session as Record<string, unknown>).adminLoggedIn;
  if (!loggedIn) {
    res.status(401).json({ loggedIn: false, username: "" });
    return;
  }
  res.json({ loggedIn: true, username: "Selman Delic" });
});

router.get("/admin/stats", async (_req, res): Promise<void> => {
  const [totalBookings] = await db.select({ count: count() }).from(bookingsTable);
  const [pendingBookings] = await db.select({ count: count() }).from(bookingsTable).where(eq(bookingsTable.status, "pending"));
  const [confirmedBookings] = await db.select({ count: count() }).from(bookingsTable).where(eq(bookingsTable.status, "confirmed"));
  const [completedBookings] = await db.select({ count: count() }).from(bookingsTable).where(eq(bookingsTable.status, "completed"));
  const [totalMessages] = await db.select({ count: count() }).from(contactMessagesTable);
  const [unrepliedMessages] = await db.select({ count: count() }).from(contactMessagesTable).where(isNull(contactMessagesTable.adminReply));

  const bookingsWithPkg = await db
    .select({ price: packagesTable.price })
    .from(bookingsTable)
    .innerJoin(packagesTable, eq(bookingsTable.packageId, packagesTable.id))
    .where(eq(bookingsTable.status, "completed"));

  const revenueEstimate = bookingsWithPkg.reduce((sum, b) => sum + Number(b.price), 0);

  res.json({
    totalBookings: totalBookings.count,
    pendingBookings: pendingBookings.count,
    confirmedBookings: confirmedBookings.count,
    completedBookings: completedBookings.count,
    totalMessages: totalMessages.count,
    unrepliedMessages: unrepliedMessages.count,
    revenueEstimate,
  });
});

export default router;
