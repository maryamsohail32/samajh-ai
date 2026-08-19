// Logs anonymous usage counters (sessions/questions/quiz completions) for pilot evidence.
// Requires Vercel KV attached to this project (Storage tab -> Create Database -> KV).
// If KV isn't set up yet, this fails silently so the app keeps working without pilot logging.

import { kv } from "@vercel/kv";

const VALID_TYPES = new Set(["session", "question", "quiz"]);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { type } = req.body || {};
  if (!VALID_TYPES.has(type)) {
    return res.status(400).json({ error: "Invalid event type" });
  }

  const field = { session: "sessions", question: "questions", quiz: "quiz" }[type];

  try {
    await kv.hincrby("samajh:counters", field, 1);
    return res.status(200).json({ ok: true });
  } catch (err) {
    // KV not configured yet — don't break the app, just skip logging.
    return res.status(200).json({ ok: false, note: "KV not configured" });
  }
}
