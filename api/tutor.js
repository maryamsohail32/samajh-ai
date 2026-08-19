// Vercel serverless function.
// Requires an ANTHROPIC_API_KEY environment variable set in your Vercel project
// (Project Settings -> Environment Variables). Get a key from console.anthropic.com.

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { question } = req.body || {};
  if (!question || typeof question !== "string") {
    return res.status(400).json({ error: "Missing question" });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      reply:
        "Server setup incomplete: ANTHROPIC_API_KEY is not set in this Vercel project's environment variables. Add it under Project Settings -> Environment Variables, then redeploy.",
    });
  }

  const prompt = `You are Samajh AI, a friendly AI-literacy tutor for students in Pakistan who may have limited prior technical background. A student asked: "${question}"

Explain the answer in a warm, simple way. Structure your reply as:
1. A short English explanation (2-4 sentences, no jargon, use a concrete everyday analogy)
2. A short Roman Urdu explanation of the same idea (2-4 sentences)
Keep the total reply under 160 words. Do not use headers or markdown, just two short natural paragraphs, English first then Roman Urdu.`;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 500,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Anthropic API error:", errText);
      return res.status(502).json({ reply: "The tutor is temporarily unavailable. Please try again shortly." });
    }

    const data = await response.json();
    const reply = (data.content || [])
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("\n");

    return res.status(200).json({ reply: reply || "Maaf kijiye, jawab nahi mil saka." });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ reply: "Connection issue — please try again in a moment." });
  }
}
