import { kv } from "@vercel/kv";

export default async function handler(req, res) {
  try {
    const counters = await kv.hgetall("samajh:counters");
    return res.status(200).json({
      sessions: Number(counters?.sessions || 0),
      questions: Number(counters?.questions || 0),
      quiz: Number(counters?.quiz || 0),
    });
  } catch (err) {
    // KV not configured yet — return zeros so the About tab still renders cleanly.
    return res.status(200).json({ sessions: 0, questions: 0, quiz: 0 });
  }
}
