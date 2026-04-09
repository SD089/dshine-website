import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, packagesTable } from "@workspace/db";
import {
  CreatePackageBody,
  UpdatePackageBody,
  UpdatePackageParams,
  DeletePackageParams,
  ListPackagesResponse,
  UpdatePackageResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/packages", async (_req, res): Promise<void> => {
  const pkgs = await db.select().from(packagesTable).orderBy(packagesTable.id);
  const mapped = pkgs.map((p) => ({
    ...p,
    price: Number(p.price),
    createdAt: p.createdAt instanceof Date ? p.createdAt.toISOString() : p.createdAt,
  }));
  res.json(ListPackagesResponse.parse(mapped));
});

router.post("/packages", async (req, res): Promise<void> => {
  const parsed = CreatePackageBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [pkg] = await db.insert(packagesTable).values({
    name: parsed.data.name,
    slug: parsed.data.slug,
    price: String(parsed.data.price),
    description: parsed.data.description,
    features: parsed.data.features,
    polishStages: parsed.data.polishStages,
    highlight: parsed.data.highlight,
  }).returning();
  res.status(201).json(UpdatePackageResponse.parse({ ...pkg, price: Number(pkg.price), createdAt: pkg.createdAt instanceof Date ? pkg.createdAt.toISOString() : pkg.createdAt }));
});

router.put("/packages/:id", async (req, res): Promise<void> => {
  const params = UpdatePackageParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdatePackageBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const updateData: Record<string, unknown> = {};
  if (parsed.data.name !== undefined) updateData.name = parsed.data.name;
  if (parsed.data.price !== undefined) updateData.price = String(parsed.data.price);
  if (parsed.data.description !== undefined) updateData.description = parsed.data.description;
  if (parsed.data.features !== undefined) updateData.features = parsed.data.features;
  if (parsed.data.polishStages !== undefined) updateData.polishStages = parsed.data.polishStages;
  if (parsed.data.highlight !== undefined) updateData.highlight = parsed.data.highlight;

  const [pkg] = await db.update(packagesTable).set(updateData).where(eq(packagesTable.id, params.data.id)).returning();
  if (!pkg) {
    res.status(404).json({ error: "Package not found" });
    return;
  }
  res.json(UpdatePackageResponse.parse({ ...pkg, price: Number(pkg.price), createdAt: pkg.createdAt instanceof Date ? pkg.createdAt.toISOString() : pkg.createdAt }));
});

router.delete("/packages/:id", async (req, res): Promise<void> => {
  const params = DeletePackageParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [pkg] = await db.delete(packagesTable).where(eq(packagesTable.id, params.data.id)).returning();
  if (!pkg) {
    res.status(404).json({ error: "Package not found" });
    return;
  }
  res.sendStatus(204);
});

export default router;
