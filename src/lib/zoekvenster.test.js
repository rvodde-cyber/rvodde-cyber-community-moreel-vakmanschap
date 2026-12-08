import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { validateZoekIndexItems } from "../../scripts/lib/zoekindexValidatie.mjs";
import {
  EMPTY_ZOEK_FILTERS,
  filterZoekItems,
  filtersFromParams,
  filtersToParams,
  groepeerPerType,
  matchesZoekQuery,
  normalizeZoek,
  zoekTermenZonderStopwoorden,
} from "./zoekvenster.js";

const sampleItem = (overrides = {}) => ({
  id: "werkblad:TEST",
  type: "werkblad",
  titel: { nl: "Dialoog oefenen", en: "Practice dialogue" },
  tekst: { nl: "Korte tekst", en: "Short text" },
  thema_ids: ["dialoog"],
  fasen: ["wegen"],
  complexiteit: "micro",
  niveaus: ["HBO"],
  duur: { min: 30, max: 60 },
  groep: { min: 4, max: 8 },
  herkomst: null,
  doel: null,
  link: { nl: "/bibliotheek/werkbladen#TEST", en: "/library/worksheets#TEST" },
  licentie: "CC BY-NC-SA 4.0",
  zoektekst: normalizeZoek("dialoog oefenen practice dialogue"),
  ...overrides,
});

describe("zoekTermenZonderStopwoorden", () => {
  it("filtert stopwoorden", () => {
    assert.deepEqual(zoekTermenZonderStopwoorden("ik wil een dialoog"), ["dialoog"]);
    assert.equal(matchesZoekQuery("tekst met dialoog", "ik wil het om te zien"), false);
    assert.equal(matchesZoekQuery("tekst met dialoog", "ik wil het om te dialoog"), true);
  });

  it("behandelt alleen stopwoorden als lege query", () => {
    assert.equal(matchesZoekQuery("alles", "de het een"), true);
  });
});

describe("filterZoekItems AND/OR", () => {
  const items = [
    sampleItem(),
    sampleItem({
      id: "werkblad:B",
      thema_ids: ["empathie-perspectief"],
      fasen: ["zien"],
      complexiteit: "meso",
      niveaus: ["MBO"],
      zoektekst: normalizeZoek("empathie perspectief"),
    }),
    sampleItem({
      id: "kaart:X",
      type: "gesprekskaart",
      thema_ids: [],
      zoektekst: normalizeZoek("beinvloeding macht"),
    }),
  ];

  it("OR binnen filtergroep themas", () => {
    const out = filterZoekItems(items, {
      ...EMPTY_ZOEK_FILTERS,
      themas: ["dialoog", "empathie-perspectief"],
    });
    assert.equal(out.length, 2);
  });

  it("AND tussen groepen", () => {
    const out = filterZoekItems(items, {
      ...EMPTY_ZOEK_FILTERS,
      themas: ["dialoog"],
      fasen: ["zien"],
    });
    assert.equal(out.length, 0);
  });

  it("item zonder thema_ids niet via themafilter", () => {
    const out = filterZoekItems(items, {
      ...EMPTY_ZOEK_FILTERS,
      themas: ["dialoog"],
    });
    assert.ok(!out.some((i) => i.id === "kaart:X"));
    const viaTekst = filterZoekItems(items, {
      ...EMPTY_ZOEK_FILTERS,
      zoek: "beinvloeding",
    });
    assert.ok(viaTekst.some((i) => i.id === "kaart:X"));
  });
});

describe("groepeerPerType", () => {
  it("sorteert op titel per taal", () => {
    const items = [
      sampleItem({ id: "a", titel: { nl: "Zebra", en: "Zebra" } }),
      sampleItem({ id: "b", titel: { nl: "Alpha", en: "Alpha" } }),
    ];
    const nl = groepeerPerType(items, "nl").werkblad.map((i) => i.id);
    assert.deepEqual(nl, ["b", "a"]);
  });
});

describe("filters URL roundtrip", () => {
  it("behoudt filters", () => {
    const filters = {
      zoek: "macht",
      types: ["werkblad"],
      themas: ["dialoog"],
      fasen: ["wegen"],
      complexiteit: ["micro"],
      niveaus: ["HBO"],
    };
    const params = filtersToParams(filters);
    const back = filtersFromParams(params);
    assert.deepEqual(back, filters);
  });

  it("negeert onbekende parameterwaarden", () => {
    const params = new URLSearchParams("types=werkblad,onbekend&fasen=zien,fake&complexiteit=micro,xx");
    const back = filtersFromParams(params);
    assert.deepEqual(back.types, ["werkblad"]);
    assert.deepEqual(back.fasen, ["zien"]);
    assert.deepEqual(back.complexiteit, ["micro"]);
  });
});

describe("validateZoekIndexItems", () => {
  it("weigert ongeldige thema_id", () => {
    assert.throws(
      () =>
        validateZoekIndexItems([
          sampleItem({ thema_ids: ["bestaat-niet"] }),
        ]),
      /Ongeldige thema_id/,
    );
  });

  it("weigert dubbele id", () => {
    assert.throws(
      () => validateZoekIndexItems([sampleItem(), sampleItem()]),
      /Dubbele id/,
    );
  });
});