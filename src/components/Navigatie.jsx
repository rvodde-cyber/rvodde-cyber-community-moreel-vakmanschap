import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { useTaal } from "../context/TaalContext";
import { SITE_TALEN, getNavItems, usesEnglishRoutes } from "../data/vertalingen";

const KERN = "#534ab7";

// Groepen van de navigatie. Elke href staat in precies één groep; de labels komen
// uit de navItems per taal (vertalingen.js / pageUiLocales.js).
const GROEPEN = [
  { sleutel: "over", hrefs: ["/welkom", "/welcome", "/over", "/about", "/model", "/aanbod", "/what-we-offer"] },
  {
    sleutel: "materiaal",
    hrefs: [
      "/gesprekskaarten", "/conversation-cards", "/werkbladen", "/worksheets",
      "/woordenboek", "/dictionary", "/apps", "/bibliotheek", "/library",
    ],
  },
  { sleutel: "lezen", hrefs: ["/verhalen", "/stories", "/artikelen", "/articles", "/veld", "/field"] },
];

// SV, CS en DA zijn nog niet volledig vertaald (HEROES-partners kijken ze na).
const BETA_UITLEG = {
  nl: "Beta: nog niet alles is vertaald.",
  en: "Beta: not everything is translated yet.",
  sv: "Beta: allt är inte översatt ännu.",
  cs: "Beta: zatím není vše přeloženo.",
  da: "Beta: ikke alt er oversat endnu.",
};

const GROEPLABELS = {
  nl: { over: "Over", materiaal: "Materiaal", lezen: "Verder lezen", menu: "Menu", sluit: "Sluit", taal: "Taal" },
  en: { over: "About", materiaal: "Materials", lezen: "Further reading", menu: "Menu", sluit: "Close", taal: "Language" },
  sv: { over: "Om", materiaal: "Material", lezen: "Läs vidare", menu: "Meny", sluit: "Stäng", taal: "Språk" },
  cs: { over: "O nás", materiaal: "Materiály", lezen: "Další čtení", menu: "Menu", sluit: "Zavřít", taal: "Jazyk" },
  da: { over: "Om", materiaal: "Materiale", lezen: "Læs videre", menu: "Menu", sluit: "Luk", taal: "Sprog" },
};

/** Menu-items voor deze taal; ontbrekende items (SV/CS/DA) aangevuld met Engels. */
export function navItemsVoor(taal) {
  const eigen = getNavItems(taal);
  if (taal === "nl" || taal === "en") return eigen;
  const engels = getNavItems("en");
  const eigenPerHref = new Map(eigen.map((item) => [item.href, item]));
  return engels.map((item) => eigenPerHref.get(item.href) ?? item);
}

/** Gegroepeerde menu-items voor deze taal (ook gebruikt door de voettekst). */
export function navGroepen(taal) {
  const labels = GROEPLABELS[taal] ?? GROEPLABELS.en;
  const items = navItemsVoor(taal);
  return GROEPEN.map((groep) => ({
    ...groep,
    label: labels[groep.sleutel],
    items: items.filter((item) => !item.knop && groep.hrefs.includes(item.href)),
  })).filter((groep) => groep.items.length > 0);
}

function isActief(pathname, href) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function Taalkeuze({ taal, setTaal, label, compact = false }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const sluit = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const esc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", sluit);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", sluit);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`${label}: ${taal.toUpperCase()}`}
        className={`flex items-center gap-1 rounded-full border border-rand bg-white/60 font-semibold text-primair transition hover:border-[#534ab7] ${
          compact ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-xs"
        }`}
      >
        {taal.toUpperCase()}
        {SITE_TALEN.find((t) => t.code === taal)?.beta && (
          <span className="text-[0.6rem] font-semibold uppercase tracking-wide text-secundair">beta</span>
        )}
        <ChevronDown size={14} aria-hidden="true" />
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label={label}
          className="absolute right-0 top-full z-50 mt-2 min-w-[7.5rem] rounded-xl border border-rand bg-white p-1 shadow-warm"
        >
          {SITE_TALEN.map(({ code, label: codeLabel, beta }) => (
            <li key={code}>
              <button
                type="button"
                role="option"
                aria-selected={taal === code}
                onClick={() => {
                  setTaal(code);
                  setOpen(false);
                }}
                className="w-full rounded-lg px-3 py-1.5 text-left text-xs font-semibold transition hover:bg-surface-muted"
                style={taal === code ? { backgroundColor: KERN, color: "#ffffff" } : { color: "#1a2744" }}
              >
                {codeLabel}
                {beta && (
                  <span className="ml-2 rounded-full border border-current px-1.5 py-px text-[0.6rem] font-semibold uppercase tracking-wide opacity-70">
                    beta
                  </span>
                )}
              </button>
            </li>
          ))}
          <li className="mt-1 border-t border-rand px-3 pb-1 pt-2 text-[0.65rem] leading-4 text-secundair">
            {BETA_UITLEG[taal] ?? BETA_UITLEG.en}
          </li>
        </ul>
      )}
    </div>
  );
}

function GroepMenu({ label, items, pathname, open, onToggle }) {
  const actief = items.some((item) => isActief(pathname, item.href));
  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className={`flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold transition hover:text-primair ${
          actief ? "text-primair" : "text-secundair"
        }`}
      >
        {label}
        <ChevronDown
          size={15}
          aria-hidden="true"
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <ul className="absolute left-0 top-full z-50 mt-2 min-w-[13rem] rounded-xl border border-rand bg-white p-2 shadow-warm">
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={isActief(pathname, item.href) ? "page" : undefined}
                className="block rounded-lg px-3 py-2 text-sm text-primair transition hover:bg-surface-muted"
                style={isActief(pathname, item.href) ? { color: KERN, fontWeight: 600 } : undefined}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Navigatie() {
  const { taal, t, setTaal } = useTaal();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [openGroep, setOpenGroep] = useState(null);
  const [mobielOpen, setMobielOpen] = useState(false);
  const desktopRef = useRef(null);

  const labels = GROEPLABELS[taal] ?? GROEPLABELS.en;
  const items = navItemsVoor(taal);
  const knop = items.find((item) => item.knop);
  const zoeken = items.find((item) => item.href === "/zoeken" || item.href === "/search");
  const groepen = navGroepen(taal);
  const homeHref = usesEnglishRoutes(taal) ? "/welcome" : "/welkom";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Sluit menu's bij navigatie.
  useEffect(() => {
    setOpenGroep(null);
    setMobielOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!openGroep) return undefined;
    const sluit = (e) => {
      if (desktopRef.current && !desktopRef.current.contains(e.target)) setOpenGroep(null);
    };
    const esc = (e) => e.key === "Escape" && setOpenGroep(null);
    document.addEventListener("mousedown", sluit);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", sluit);
      document.removeEventListener("keydown", esc);
    };
  }, [openGroep]);

  // Geen scrollen achter het open mobiele menu.
  useEffect(() => {
    document.body.style.overflow = mobielOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobielOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-achtergrond/95 backdrop-blur transition-shadow ${
        scrolled || mobielOpen ? "border-rand shadow-sm" : "border-transparent"
      }`}
    >
      <nav className="section-shell flex h-16 items-center justify-between gap-4 lg:h-[76px]">
        <a
          href={homeHref}
          className="whitespace-nowrap font-display text-xl font-semibold tracking-tight text-primair sm:text-2xl lg:text-[1.65rem]"
        >
          {t.hero.titel}
        </a>

        {/* Desktop */}
        <div ref={desktopRef} className="hidden items-center gap-1 lg:flex">
          {groepen.map((groep) => (
            <GroepMenu
              key={groep.sleutel}
              label={groep.label}
              items={groep.items}
              pathname={pathname}
              open={openGroep === groep.sleutel}
              onToggle={() => setOpenGroep((huidig) => (huidig === groep.sleutel ? null : groep.sleutel))}
            />
          ))}
          {zoeken && (
            <a
              href={zoeken.href}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition hover:text-primair ${
                isActief(pathname, zoeken.href) ? "text-primair" : "text-secundair"
              }`}
            >
              <Search size={15} aria-hidden="true" />
              {zoeken.label}
            </a>
          )}
          {knop && (
            <a
              href={knop.href}
              className={`ml-2 rounded-lg border border-[#534ab7] px-4 py-1.5 text-sm font-semibold transition hover:bg-[#534ab7] hover:text-white ${
                isActief(pathname, knop.href) ? "bg-[#534ab7] text-white" : "text-[#534ab7]"
              }`}
            >
              {knop.label}
            </a>
          )}
          <div className="ml-3">
            <Taalkeuze taal={taal} setTaal={setTaal} label={labels.taal} />
          </div>
        </div>

        {/* Mobiel */}
        <div className="flex shrink-0 items-center gap-1.5 lg:hidden">
          <Taalkeuze taal={taal} setTaal={setTaal} label={labels.taal} compact />
          <button
            type="button"
            onClick={() => setMobielOpen((v) => !v)}
            aria-expanded={mobielOpen}
            aria-controls="mobiel-menu"
            className="flex items-center gap-1.5 rounded-lg border border-rand bg-white/60 px-3 py-1.5 text-sm font-semibold text-primair"
          >
            {mobielOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
            {mobielOpen ? labels.sluit : labels.menu}
          </button>
        </div>
      </nav>

      {mobielOpen && (
        <div
          id="mobiel-menu"
          className="overflow-y-auto border-t border-rand bg-achtergrond lg:hidden"
          style={{ height: "calc(100dvh - 4rem)" }}
        >
          <div className="section-shell space-y-6 py-6">
            {groepen.map((groep) => (
              <div key={groep.sleutel}>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-secundair">{groep.label}</p>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
                  {groep.items.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        aria-current={isActief(pathname, item.href) ? "page" : undefined}
                        className="block py-1.5 text-base text-primair"
                        style={isActief(pathname, item.href) ? { color: KERN, fontWeight: 600 } : undefined}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="flex flex-wrap items-center gap-3 border-t border-rand pt-5">
              {zoeken && (
                <a href={zoeken.href} className="flex items-center gap-1.5 rounded-lg border border-rand px-4 py-2 text-sm font-semibold text-primair">
                  <Search size={15} aria-hidden="true" />
                  {zoeken.label}
                </a>
              )}
              {knop && (
                <a href={knop.href} className="rounded-lg px-4 py-2 text-sm font-semibold text-white" style={{ backgroundColor: KERN }}>
                  {knop.label}
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
