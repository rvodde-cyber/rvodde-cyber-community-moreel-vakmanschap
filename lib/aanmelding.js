/** Aanmelding community: controle, contact in Brevo en meldingsmail aan de beheerder. */
const BREVO_API = "https://api.brevo.com/v3";
const EMAIL_PATROON = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

const MAX = { voornaam: 80, achternaam: 120, email: 254, organisatie: 160, bericht: 3000 };

/** Eén regel: voorkomt dat invoer de onderwerpregel of extra velden kan vervormen. */
const eenRegel = (waarde) => waarde.replace(/\s+/g, " ").trim();

/** @returns {{ ok: true, gegevens: object } | { ok: false, fout: string }} */
export function controleerAanmelding(invoer) {
  const bron = invoer && typeof invoer === "object" ? invoer : {};
  const tekst = (sleutel) => (typeof bron[sleutel] === "string" ? bron[sleutel].trim() : "");

  const gegevens = {
    voornaam: eenRegel(tekst("voornaam")),
    achternaam: eenRegel(tekst("achternaam")),
    email: tekst("email").toLowerCase(),
    organisatie: eenRegel(tekst("organisatie")),
    bericht: tekst("bericht"),
    nieuwsbrief: bron.nieuwsbrief === true,
  };

  if (!gegevens.voornaam || !gegevens.achternaam) return { ok: false, fout: "naam_ontbreekt" };
  if (!EMAIL_PATROON.test(gegevens.email)) return { ok: false, fout: "email_ongeldig" };
  if (Object.entries(MAX).some(([sleutel, max]) => gegevens[sleutel].length > max)) {
    return { ok: false, fout: "te_lang" };
  }
  return { ok: true, gegevens };
}

/** @returns {object | null} null als de koppeling nog niet (volledig) is ingesteld */
export function leesInstellingen(env) {
  const apiKey = env.BREVO_API_KEY?.trim();
  const lijstId = Number(env.BREVO_LIST_ID);
  if (!apiKey || !Number.isInteger(lijstId) || lijstId <= 0) return null;
  return {
    apiKey,
    lijstId,
    afzender: env.AANMELD_AFZENDER?.trim() || "info@moralcraftsmanship.eu",
    meldingAan: env.AANMELD_MELDING_AAN?.trim() || "r.vodde@fontys.nl",
  };
}

async function brevo(pad, body, apiKey, fetchFn) {
  const antwoord = await fetchFn(`${BREVO_API}${pad}`, {
    method: "POST",
    headers: { "api-key": apiKey, "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
  });
  if (!antwoord.ok) throw new Error(`Brevo ${pad} gaf status ${antwoord.status}`);
}

function meldingTekst(gegevens, lijstStatus) {
  return [
    "Nieuwe aanmelding via de website.",
    "",
    `Naam: ${gegevens.voornaam} ${gegevens.achternaam}`,
    `E-mailadres: ${gegevens.email}`,
    `Organisatie: ${gegevens.organisatie || "niet ingevuld"}`,
    `Nieuwsbrief: ${lijstStatus}`,
    "",
    "Wat brengt je hier?",
    gegevens.bericht || "niet ingevuld",
    "",
    "Beantwoord deze mail om de persoon direct te antwoorden.",
  ].join("\n");
}

/**
 * Zet nieuwsbriefabonnees op de lijst en stuurt altijd een melding.
 * Mislukt de lijst, dan staat dat in de melding. Mislukt de melding, dan
 * volgt een fout, zodat een aanmelding nooit ongemerkt verdwijnt.
 */
export async function verwerkAanmelding(gegevens, instellingen, fetchFn = fetch) {
  const { apiKey, lijstId, afzender, meldingAan } = instellingen;
  let lijstStatus = "nee, niet aangevinkt";

  if (gegevens.nieuwsbrief) {
    try {
      await brevo(
        "/contacts",
        {
          email: gegevens.email,
          attributes: { FIRSTNAME: gegevens.voornaam, LASTNAME: gegevens.achternaam },
          listIds: [lijstId],
          updateEnabled: true,
        },
        apiKey,
        fetchFn
      );
      lijstStatus = "ja, toegevoegd aan de lijst in Brevo";
    } catch (err) {
      console.error("Aanmelding: contact toevoegen mislukt:", err.message);
      lijstStatus = "ja, maar toevoegen in Brevo is MISLUKT. Voeg dit adres zelf toe.";
    }
  }

  await brevo(
    "/smtp/email",
    {
      sender: { name: "Community Moreel Vakmanschap", email: afzender },
      to: [{ email: meldingAan }],
      replyTo: { email: gegevens.email, name: `${gegevens.voornaam} ${gegevens.achternaam}` },
      subject: `Nieuwe aanmelding: ${gegevens.voornaam} ${gegevens.achternaam}`,
      textContent: meldingTekst(gegevens, lijstStatus),
    },
    apiKey,
    fetchFn
  );
}
