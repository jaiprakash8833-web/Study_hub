
export default async function handler(req, res) {
  const allowedOrigin = "https://jaiprakash8833-web.github.io";

  res.setHeader("Access-Control-Allow-Origin", allowedOrigin);
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Only POST requests allowed" });
  }

  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: "Groq API key is not configured"
    });
  }

  try {
    const { message } = req.body || {};

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "Please enter a question"
      });
    }

    if (message.length > 4000) {
      return res.status(400).json({
        error: "Question is too long"
      });
    }

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + apiKey
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-20b",
          messages: [
            {
              role: "system",
              content: "You are Study_Hub AI, an educational assistant for students in classes 6 to 10. Explain every topic in simple language with clear examples. Give accurate, helpful and concise answers. Support Science, Mathematics, English, Hindi and SST. Be friendly and encourage learning."
            },
            {
              role: "user",
              content: message
            }
          ],
          temperature: 0.7,
          max_completion_tokens: 1500
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(502).json({
        error: "Groq service error",
        details: data.error?.message || "Please try again"
      });
    }

    const answer =
      data.choices?.[0]?.message?.content ||
      "Sorry, I could not generate an answer.";

    return res.status(200).json({ answer });

  } catch (error) {
    return res.status(500).json({
      error: "Something went wrong"
    });
  }
          }

