// Proxy para Groq en Vercel: la clave se guarda en la variable de entorno GROQ_API_KEY y nunca llega al navegador.
module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Método no permitido" });
  const key = process.env.GROQ_API_KEY;
  if (!key) return res.status(500).json({ error: "Falta la variable GROQ_API_KEY" });

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = {}; } }
  const roles = ["system", "user", "assistant"];
  const messages = Array.isArray(body && body.messages)
    ? body.messages.slice(-12).map(m => ({
        role: roles.includes(m.role) ? m.role : "user",
        content: String(m.content || "").slice(0, 6000)
      }))
    : [];
  if (!messages.length) return res.status(400).json({ error: "Sin mensajes" });

  try {
    const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
        temperature: 0.3,
        max_tokens: 400,
        messages
      })
    });
    const data = await r.json().catch(() => ({}));
    res.status(r.status).json(data);
  } catch (e) {
    res.status(502).json({ error: "No se pudo contactar con Groq" });
  }
};
