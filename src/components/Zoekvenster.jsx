import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ThemaFilter from "./ThemaFilter";
import { getFaseNaam } from "../data/werkbladen";
import { getZoekvensterUi } from "../data/zoekvensterUi";
import { getBibliotheekDataLang, usesEnglishRoutes } from "../data/vertalingen";
import { useTaal } from "../context/TaalContext";
import { themaLabel } from "../lib/themas";
import {
  EMPTY_ZOEK_FILTERS,
  filterZoekItems,
  groepeerPerType,
  laadZoekindex,
  telFacetten,
} from "../lib/zoekvenster";
import { FASE_SLUGS, NIVEAU_FILTER_KEYS } from "../lib/werkvormenKiezer";
import { COMPLEXITY_KEYS } from "../data/gesprekskaarten/constants";

const TYPE_KEYS = ["werkblad", "gesprekskaart", "app", "overig"];
const PER_TYPE_LIMIT = 12;

function toggleValue(list, value) {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

function ChipButton({ active, disabled, onClick, children }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className="rounded-full px-3 py-1.5 text-xs font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#534ab7] disabled:cursor-not-allowed disabled:opacity-45"
      style={{
        backgroundColor: active ? "#534ab7" : "transparent",
        color: active ? "#ffffff" : "var(--tekst-primair)",
        border: `1.5px solid ${active ? "#534ab7" : "var(--rand)"}`,
      }}
    >
      {children}
    </button>
  );
}

function ResultaatRij({ item, dataLang, ui }) {
  const titel = item.titel?.[dataLang] || item.titel?.nl || "";
  const tekst = item.tekst?.[dataLang] || item.tekst?.nl || "";
  const tekstLang = item.tekst?.[dataLang]?.trim() ? dataLang : "nl";
  const href = dataLang === "en" ? item.link?.en : item.link?.nl;
  const herkomst = item.herkomst;

  return (
    <article className="rounded-xl border border-rand bg-white p-4 shadow-warm">
      <h3 className="font-display text-lg font-semibold text-primair">
        <Link to={href} className="hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#534ab7]">
          {titel}
        </Link>
      </h3>
      {tekst && (
        <p className="mt-2 text-sm text-secundair" lang={tekstLang}>
          {tekst}
        </p>
      )}
      <div className="mt-3 flex flex-wrap gap-2">
        {(item.thema_ids ?? []).map((id) => (
          <span
            key={id}
            className="rounded-full px-2.5 py-0.5 text-xs font-medium"
            style={{ backgroundColor: "var(--surface-muted,#f0ebe3)", color: "var(--tekst-primair)" }}
          >
            {themaLabel(id, dataLang)}
          </span>
        ))}
        {(item.fasen ?? []).map((f) => (
          <span key={f} className="text-xs font-medium text-secundair">
            {getFaseNaam(f, dataLang)}
          </span>
        ))}
        {item.complexiteit && (
          <span className="text-xs font-medium text-secundair">
            {ui.complexiteit[item.complexiteit] ?? item.complexiteit}
          </span>
        )}
      </div>
      {herkomst && (herkomst.land || herkomst.bron) && (
        <p className="mt-2 text-xs text-attributie">
          {ui.herkomstPrefix}: {[herkomst.land, herkomst.bron].filter(Boolean).join(" · ")}
        </p>
      )}
      <Link
        to={href}
        className="mt-3 inline-block text-sm font-semibold text-accent hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#534ab7]"
      >
        {ui.linkLabel} →
      </Link>
    </article>
  );
}

function TypeSectie({ typeKey, items, dataLang, ui }) {
  const [limit, setLimit] = useState(PER_TYPE_LIMIT);
  const labels = {
    werkblad: ui.typeWerkblad,
    gesprekskaart: ui.typeGesprekskaart,
    app: ui.typeApp,
    overig: ui.typeOverig,
  };
  if (!items.length) return null;
  const visible = items.slice(0, limit);
  const more = items.length > limit;

  return (
    <section className="mt-10" aria-labelledby={`zoek-type-${typeKey}`}>
      <h2 id={`zoek-type-${typeKey}`} className="mb-4 font-display text-2xl font-semibold text-primair">
        {labels[typeKey]}
      </h2>
      <ul className="grid list-none gap-4 p-0 sm:grid-cols-2">
        {visible.map((item) => (
          <li key={item.id}>
            <ResultaatRij item={item} dataLang={dataLang} ui={ui} />
          </li>
        ))}
      </ul>
      {more && (
        <button
          type="button"
          className="mt-4 text-sm font-semibold text-accent hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#534ab7]"
          onClick={() => setLimit((n) => n + PER_TYPE_LIMIT)}
        >
          {ui.toonMeer}
        </button>
      )}
    </section>
  );
}

export default function Zoekvenster({
  compact = false,
  filters,
  onFiltersChange,
}) {
  const { taal } = useTaal();
  const navigate = useNavigate();
  const dataLang = getBibliotheekDataLang(taal);
  const ui = getZoekvensterUi(dataLang);
  const enRoutes = usesEnglishRoutes(taal);
  const zoekPad = enRoutes ? "/search" : "/zoeken";

  const [draft, setDraft] = useState(filters?.zoek ?? "");
  const [loadState, setLoadState] = useState({ status: "idle" });
  const [indexItems, setIndexItems] = useState(null);

  const loadIndex = useCallback(async (force = false) => {
    setLoadState({ status: "loading" });
    const result = await laadZoekindex({ herladen: force });
    if (result.status === "ok") {
      setIndexItems(result.items);
      setLoadState({ status: "ok" });
    } else {
      setLoadState({ status: "error", message: result.message });
    }
  }, []);

  useEffect(() => {
    if (!compact && loadState.status === "idle") {
      loadIndex();
    }
  }, [compact, loadState.status, loadIndex]);

  const handleCompactFocus = () => {
    if (!indexItems && loadState.status !== "loading") {
      loadIndex();
    }
  };

  const handleCompactSubmit = (e) => {
    e.preventDefault();
    const q = draft.trim();
    const params = q ? `?zoek=${encodeURIComponent(q)}` : "";
    navigate(`${zoekPad}${params}`);
  };

  const activeFilters = filters ?? { ...EMPTY_ZOEK_FILTERS, zoek: draft };
  const setFilters = onFiltersChange ?? (() => {});

  const zoekOnlyItems = useMemo(() => {
    if (!indexItems) return [];
    return filterZoekItems(indexItems, {
      ...EMPTY_ZOEK_FILTERS,
      zoek: activeFilters.zoek,
    });
  }, [indexItems, activeFilters.zoek]);

  const facetCounts = useMemo(() => telFacetten(zoekOnlyItems), [zoekOnlyItems]);

  const resultaten = useMemo(() => {
    if (!indexItems) return [];
    return filterZoekItems(indexItems, activeFilters);
  }, [indexItems, activeFilters]);

  const grouped = useMemo(
    () => groepeerPerType(resultaten, dataLang),
    [resultaten, dataLang],
  );

  const filtersActief = Boolean(
    activeFilters.types?.length ||
    activeFilters.themas?.length ||
    activeFilters.fasen?.length ||
    activeFilters.complexiteit?.length ||
    activeFilters.niveaus?.length,
  );

  const wissen = () => {
    const cleared = { ...EMPTY_ZOEK_FILTERS, zoek: activeFilters.zoek ?? "" };
    setFilters(cleared);
    if (!onFiltersChange) setDraft(cleared.zoek);
  };

  const typeLabels = {
    werkblad: ui.typeWerkblad,
    gesprekskaart: ui.typeGesprekskaart,
    app: ui.typeApp,
    overig: ui.typeOverig,
  };

  if (compact) {
    return (
      <form
        onSubmit={handleCompactSubmit}
        className="mx-auto w-full max-w-2xl px-6 pb-2 pt-4"
        aria-label={ui.compactLabel}
      >
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-semibold text-primair">{ui.compactLabel}</span>
          <input
            type="search"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onFocus={handleCompactFocus}
            placeholder={ui.compactPlaceholder}
            className="min-w-0 rounded-lg border border-rand bg-[#fafaf8] px-3 py-2.5 text-primair focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#534ab7]"
          />
        </label>
      </form>
    );
  }

  return (
    <div>
      {!filters && (
        <label className="mb-4 flex flex-col gap-1.5 text-sm">
          <span className="font-semibold text-primair">{ui.zoekLabel}</span>
          <input
            type="search"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={ui.zoekPlaceholder}
            className="min-w-0 rounded-lg border border-rand bg-[#fafaf8] px-3 py-2 text-primair focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#534ab7]"
          />
        </label>
      )}

      {filters && (
        <label className="mb-4 flex flex-col gap-1.5 text-sm">
          <span className="font-semibold text-primair">{ui.zoekLabel}</span>
          <input
            type="search"
            value={activeFilters.zoek}
            onChange={(e) => setFilters({ ...activeFilters, zoek: e.target.value })}
            placeholder={ui.zoekPlaceholder}
            className="min-w-0 rounded-lg border border-rand bg-[#fafaf8] px-3 py-2 text-primair focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#534ab7]"
          />
        </label>
      )}

      <fieldset className="mb-3 border-0 p-0">
        <legend className="mb-2 text-sm font-semibold text-primair">{ui.typeLabel}</legend>
        <div className="flex flex-wrap gap-2">
          {TYPE_KEYS.map((key) => {
            const active = activeFilters.types.includes(key);
            const count = facetCounts.types[key] ?? 0;
            const disabled = !active && count === 0;
            return (
              <ChipButton
                key={key}
                active={active}
                disabled={disabled}
                onClick={() =>
                  setFilters({
                    ...activeFilters,
                    types: toggleValue(activeFilters.types, key),
                  })
                }
              >
                {typeLabels[key]}
                {indexItems ? ` (${count})` : ""}
              </ChipButton>
            );
          })}
        </div>
      </fieldset>

      <ThemaFilter
        selected={activeFilters.themas}
        onChange={(themas) => setFilters({ ...activeFilters, themas })}
        counts={indexItems ? facetCounts.themas : undefined}
        dataLang={dataLang}
      />

      <fieldset className="mb-3 border-0 p-0">
        <legend className="mb-2 text-sm font-semibold text-primair">{ui.faseLabel}</legend>
        <div className="flex flex-wrap gap-2">
          {FASE_SLUGS.map((f) => {
            const active = activeFilters.fasen.includes(f);
            const count = facetCounts.fasen[f] ?? 0;
            const disabled = !active && count === 0;
            return (
              <ChipButton
                key={f}
                active={active}
                disabled={disabled}
                onClick={() =>
                  setFilters({
                    ...activeFilters,
                    fasen: toggleValue(activeFilters.fasen, f),
                  })
                }
              >
                {getFaseNaam(f, dataLang)}
                {indexItems ? ` (${count})` : ""}
              </ChipButton>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="mb-3 border-0 p-0">
        <legend className="mb-2 text-sm font-semibold text-primair">{ui.complexiteitLabel}</legend>
        <div className="flex flex-wrap gap-2">
          {COMPLEXITY_KEYS.map((c) => {
            const active = activeFilters.complexiteit.includes(c);
            const count = facetCounts.complexiteit[c] ?? 0;
            const disabled = !active && count === 0;
            return (
              <ChipButton
                key={c}
                active={active}
                disabled={disabled}
                onClick={() =>
                  setFilters({
                    ...activeFilters,
                    complexiteit: toggleValue(activeFilters.complexiteit, c),
                  })
                }
              >
                {ui.complexiteit[c]}
                {indexItems ? ` (${count})` : ""}
              </ChipButton>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="mb-4 border-0 p-0">
        <legend className="mb-2 text-sm font-semibold text-primair">{ui.niveauLabel}</legend>
        <div className="flex flex-wrap gap-2">
          {NIVEAU_FILTER_KEYS.map((n) => {
            const active = activeFilters.niveaus.includes(n);
            const count = facetCounts.niveaus[n] ?? 0;
            const disabled = !active && count === 0;
            return (
              <ChipButton
                key={n}
                active={active}
                disabled={disabled}
                onClick={() =>
                  setFilters({
                    ...activeFilters,
                    niveaus: toggleValue(activeFilters.niveaus, n),
                  })
                }
              >
                {n}
                {indexItems ? ` (${count})` : ""}
              </ChipButton>
            );
          })}
        </div>
      </fieldset>

      {filtersActief && (
        <button
          type="button"
          onClick={wissen}
          className="mb-4 text-sm font-semibold text-accent hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#534ab7]"
        >
          {ui.filtersWissen}
        </button>
      )}

      <p className="mb-6 text-sm text-secundair" aria-live="polite" role="status">
        {loadState.status === "loading"
          ? ui.laden
          : loadState.status === "ok"
            ? ui.resultaten.replace("{n}", String(resultaten.length))
            : "\u00a0"}
      </p>

      {loadState.status === "error" && (
        <div className="rounded-xl border border-rand bg-white p-5 text-center shadow-warm">
          <p className="font-semibold text-primair">{ui.foutTitel}</p>
          <p className="mt-2 text-sm text-secundair">{ui.foutTekst}</p>
          <button
            type="button"
            onClick={() => loadIndex(true)}
            className="mt-4 rounded-lg bg-[#534ab7] px-4 py-2 text-sm font-semibold text-white hover:bg-[#3f38a0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#534ab7]"
          >
            {ui.opnieuw}
          </button>
        </div>
      )}

      {loadState.status === "ok" && resultaten.length === 0 && (
        <div className="rounded-xl border border-dashed border-rand bg-surface-muted/80 px-4 py-8 text-center">
          <p className="font-semibold text-primair">{ui.leegTitel}</p>
          <p className="mt-2 text-sm text-secundair">{ui.leegTips}</p>
        </div>
      )}

      {loadState.status === "ok" && resultaten.length > 0 && (
        <div>
          {TYPE_KEYS.map((key) => (
            <TypeSectie key={key} typeKey={key} items={grouped[key]} dataLang={dataLang} ui={ui} />
          ))}
        </div>
      )}
    </div>
  );
}