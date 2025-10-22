import { crushHtml } from "../service/index.js";

export const minifyHTML = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método no permitido" });
  }

  try {
    const { html } = req.body;

    if (!html || typeof html !== "string") {
      return res.status(400).json({ error: "No se envió código HTML válido." });
    }

    const result = crushHtml(html);

    return res.json({
      originalLength: html.length,
      minifiedLength: result.length,
      reducedBy: `${(
        ((html.length - result.length) / html.length) *
        100
      ).toFixed(2)}%`,
      result,
    });
  } catch (error) {
    console.error("❌ Error minifying HTML:", error);
    res.status(500).json({ error: "Failed to minify HTML" });
  }
};
