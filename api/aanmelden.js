import { controleerAanmelding, leesInstellingen, verwerkAanmelding } from "../lib/aanmelding.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "method_not_allowed" });
    return;
  }

  let invoer;
  try {
    invoer = req.body;
  } catch {
    res.status(400).json({ ok: false, error: "ongeldige_invoer" });
    return;
  }

  // Onzichtbaar veld: alleen spamrobots vullen dit in.
  if (invoer?.website) {
    res.status(200).json({ ok: true });
    return;
  }

  const controle = controleerAanmelding(invoer);
  if (!controle.ok) {
    res.status(400).json({ ok: false, error: controle.fout });
    return;
  }

  const instellingen = leesInstellingen(process.env);
  if (!instellingen) {
    console.error("Aanmelding: BREVO_API_KEY of BREVO_LIST_ID ontbreekt in Vercel.");
    res.status(503).json({ ok: false, error: "niet_ingesteld" });
    return;
  }

  try {
    await verwerkAanmelding(controle.gegevens, instellingen);
    res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Aanmelding: melding versturen mislukt:", err.message);
    res.status(502).json({ ok: false, error: "versturen_mislukt" });
  }
}
