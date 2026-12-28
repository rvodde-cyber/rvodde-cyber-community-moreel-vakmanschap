import test from "node:test";
import assert from "node:assert/strict";
import { controleerAanmelding, leesInstellingen, verwerkAanmelding } from "../../lib/aanmelding.js";
import handler from "../../api/aanmelden.js";

const invoer = { voornaam: "Test", achternaam: "Persoon", email: "Test@Example.com ", nieuwsbrief: true };
const instellingen = leesInstellingen({ BREVO_API_KEY: "sleutel", BREVO_LIST_ID: "3" });

function nepBrevo(statusPerPad = {}) {
  const calls = [];
  const fetchFn = async (url, opties) => {
    const pad = url.replace("https://api.brevo.com/v3", "");
    calls.push({ pad, body: JSON.parse(opties.body) });
    const status = statusPerPad[pad] ?? 201;
    return { ok: status < 400, status };
  };
  return { calls, fetchFn };
}

test("organisatie en bericht zijn optioneel", () => {
  const r = controleerAanmelding(invoer);
  assert.equal(r.ok, true);
  assert.equal(r.gegevens.email, "test@example.com");
});

test("weigert ontbrekende naam, fout adres en te lange tekst", () => {
  assert.equal(controleerAanmelding({ ...invoer, voornaam: " " }).fout, "naam_ontbreekt");
  assert.equal(controleerAanmelding({ ...invoer, email: "geen-adres" }).fout, "email_ongeldig");
  assert.equal(controleerAanmelding({ ...invoer, bericht: "x".repeat(3001) }).fout, "te_lang");
  assert.equal(controleerAanmelding(null).ok, false);
});

test("nieuwsbrief aangevinkt: op de lijst en melding verstuurd", async () => {
  const { calls, fetchFn } = nepBrevo();
  await verwerkAanmelding(controleerAanmelding(invoer).gegevens, instellingen, fetchFn);
  assert.deepEqual(calls.map((c) => c.pad), ["/contacts", "/smtp/email"]);
  assert.deepEqual(calls[0].body.listIds, [3]);
  assert.equal(calls[1].body.to[0].email, "r.vodde@fontys.nl");
  assert.equal(calls[1].body.replyTo.email, "test@example.com");
});

test("niet aangevinkt: alleen een melding, geen contact", async () => {
  const { calls, fetchFn } = nepBrevo();
  await verwerkAanmelding(controleerAanmelding({ ...invoer, nieuwsbrief: false }).gegevens, instellingen, fetchFn);
  assert.deepEqual(calls.map((c) => c.pad), ["/smtp/email"]);
});

test("mislukte lijst staat in de melding, mislukte melding geeft een fout", async () => {
  const { gegevens } = controleerAanmelding(invoer);
  const lijstStuk = nepBrevo({ "/contacts": 400 });
  await verwerkAanmelding(gegevens, instellingen, lijstStuk.fetchFn);
  assert.match(lijstStuk.calls[1].body.textContent, /MISLUKT/);
  await assert.rejects(verwerkAanmelding(gegevens, instellingen, nepBrevo({ "/smtp/email": 401 }).fetchFn));
});

test("zonder Brevo-instellingen meldt de server een fout in plaats van succes", async () => {
  assert.equal(leesInstellingen({ BREVO_API_KEY: "x" }), null);
  delete process.env.BREVO_API_KEY;
  const res = { status(c) { this.code = c; return this; }, json(b) { this.body = b; } };
  await handler({ method: "POST", body: invoer }, res);
  assert.equal(res.code, 503);
  assert.equal(res.body.ok, false);
});
