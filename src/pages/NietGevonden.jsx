import { useTaal } from "../context/TaalContext";
import { usesEnglishRoutes } from "../data/vertalingen";
import IngangKop from "../components/IngangKop";

const TEKST = {
  nl: {
    label: "Pagina niet gevonden",
    titel: "Deze pagina bestaat niet (meer)",
    intro: "Misschien is het adres veranderd of zit er een tikfout in. Zoek verder via het menu, of probeer een van deze ingangen.",
    links: [
      { href: "/welkom", label: "Naar Welkom" },
      { href: "/gesprekskaarten", label: "Gesprekskaarten" },
      { href: "/werkbladen", label: "Werkbladen" },
      { href: "/zoeken", label: "Zoeken" },
    ],
  },
  en: {
    label: "Page not found",
    titel: "This page does not exist (anymore)",
    intro: "The address may have changed or contain a typo. Use the menu, or try one of these entry points.",
    links: [
      { href: "/welcome", label: "Go to Welcome" },
      { href: "/conversation-cards", label: "Conversation cards" },
      { href: "/worksheets", label: "Worksheets" },
      { href: "/search", label: "Search" },
    ],
  },
};

export default function NietGevonden() {
  const { taal } = useTaal();
  const tekst = usesEnglishRoutes(taal) ? TEKST.en : TEKST.nl;

  return (
    <main className="min-h-[70vh] bg-achtergrond pt-20">
      <IngangKop label={tekst.label} titel={tekst.titel} intro={tekst.intro}>
        <ul className="mt-8 flex list-none flex-wrap gap-3 p-0">
          {tekst.links.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`inline-flex rounded-lg border px-5 py-2.5 text-sm font-semibold transition ${
                  i === 0
                    ? "border-[#534ab7] bg-[#534ab7] text-white hover:opacity-90"
                    : "border-rand bg-white text-primair hover:border-[#534ab7]"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </IngangKop>
    </main>
  );
}
