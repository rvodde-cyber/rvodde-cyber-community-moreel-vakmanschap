import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useTaal } from "../context/TaalContext";
import { navItemsVoor } from "./Navigatie";

/** Zet de documenttaal, de beschrijving en een eigen tabtitel per pagina. */
export default function DocumentTaal() {
  const { taal, t } = useTaal();
  const { pathname } = useLocation();

  useEffect(() => {
    document.documentElement.lang = taal;

    const item = navItemsVoor(taal).find(
      (navItem) => pathname === navItem.href || pathname.startsWith(`${navItem.href}/`),
    );
    const isWelkom = ["/", "/welkom", "/welcome"].includes(pathname);
    document.title = item && !isWelkom ? `${item.label} · ${t.hero.titel}` : t.meta.title;

    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute("content", t.meta.description);
    }
  }, [taal, t, pathname]);

  return null;
}
