import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, contactMessagesTable } from "@workspace/db";
import {
  SubmitContactBody,
  ReplyToContactMessageParams,
  ReplyToContactMessageBody,
  ReplyToContactMessageResponse,
  ListContactMessagesResponse,
} from "@workspace/api-zod";

function serializeMsg(msg: Record<string, unknown>) {
  return {
    ...msg,
    createdAt: msg.createdAt instanceof Date ? (msg.createdAt as Date).toISOString() : msg.createdAt,
    repliedAt: msg.repliedAt instanceof Date ? (msg.repliedAt as Date).toISOString() : msg.repliedAt ?? null,
  };
}

const router: IRouter = Router();

router.post("/contact", async (req, res): Promise<void> => {
  const parsed = SubmitContactBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [msg] = await db.insert(contactMessagesTable).values({
    name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone ?? null,
    subject: parsed.data.subject,
    message: parsed.data.message,
  }).returning();
  res.status(201).json(serializeMsg(msg as unknown as Record<string, unknown>));
});

router.get("/contact/messages", async (_req, res): Promise<void> => {
  const msgs = await db.select().from(contactMessagesTable).orderBy(contactMessagesTable.createdAt);
  const mapped = msgs.map((m) => serializeMsg(m as unknown as Record<string, unknown>));
  res.json(ListContactMessagesResponse.parse(mapped));
});

router.post("/contact/messages/:id/reply", async (req, res): Promise<void> => {
  const params = ReplyToContactMessageParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = ReplyToContactMessageBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [msg] = await db.update(contactMessagesTable)
    .set({ adminReply: parsed.data.reply, repliedAt: new Date() })
    .where(eq(contactMessagesTable.id, params.data.id))
    .returning();
  if (!msg) {
    res.status(404).json({ error: "Message not found" });
    return;
  }
  res.json(ReplyToContactMessageResponse.parse(serializeMsg(msg as unknown as Record<string, unknown>)));
});

export default router;
