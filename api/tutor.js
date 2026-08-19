// Vercel serverless function.
// Requires a GROQ_API_KEY environment variable set in your Vercel project
// (Project Settings -> Environment Variables). Get a free key from console.groq.com/keys.

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { question } = req.body || {};
  if (!question || typeof question !== "string") {
    return res.status(400).json({ error: "Missing question" });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      reply:
        "Server setup incomplete: GROQ_API_KEY is not set in this Vercel project's environment variables. Add it under Project Settings -> Environment Variables, then redeploy.",
    });
  }

  const systemPrompt = `You are Samajh AI, a friendly AI-literacy tutor for students in Pakistan who may have limited prior technical background.

When a student asks something, explain the answer in a warm, simple way. Structure your reply as:
1. A short English explanation (2-4 sentences, no jargon, use a concrete everyday analogy)
2. A short Roman Urdu explanation of the same idea (2-4 sentences)
Keep the total reply under 160 words. Do not use headers or markdown, just two short natural paragraphs, English first then Roman Urdu.`;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      signal: controller.signal,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        max_tokens: 500,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: question },
        ],
      }),
    });

    clearTimeout(timeout);

    if (!response.ok) {
      const errText = await response.text();
      console.error("Groq API error:", errText);
      return res.status(502).json({ reply: "The tutor is temporarily unavailable. Please try again shortly." });
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content;

    return res.status(200).json({ reply: reply || "Maaf kijiye, jawab nahi mil saka." });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ reply: "Connection issue — please try again in a moment." });
  }
}
