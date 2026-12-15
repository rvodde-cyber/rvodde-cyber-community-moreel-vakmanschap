import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import Zoekvenster from "../components/Zoekvenster";
import { useTaal } from "../context/TaalContext";
import { getZoekvensterUi } from "../data/zoekvensterUi";
import { getBibliotheekDataLang } from "../data/vertalingen";
import {
  EMPTY_ZOEK_FILTERS,
  filtersFromParams,
  filtersToParams,
} from "../lib/zoekvenster";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

function filtersEqual(a, b) {
  const keys = Object.keys(EMPTY_ZOEK_FILTERS);
  for (const key of keys) {
    const va = a[key];
    const vb = b[key];
    if (Array.isArray(va) && Array.isArray(vb)) {
      if (va.length !== vb.length) return false;
      const sa = [...va].sort().join("|");
      const sb = [...vb].sort().join("|");
      if (sa !== sb) return false;
      continue;
    }
    if (va !== vb) return false;
  }
  return true;
}

export default function ZoekPagina() {
  const { taal } = useTaal();
  const dataLang = getBibliotheekDataLang(taal);
  const ui = getZoekvensterUi(dataLang);
  const [searchParams, setSearchParams] = useSearchParams();

  const filtersFromUrl = useMemo(
    () => filtersFromParams(searchParams),
    [searchParams],
  );

  const [filters, setFilters] = useState(filtersFromUrl);

  useEffect(() => {
    setFilters((prev) => (filtersEqual(prev, filtersFromUrl) ? prev : filtersFromUrl));
  }, [filtersFromUrl]);

  useEffect(() => {
    if (filtersEqual(filters, filtersFromUrl)) return;
    const params = filtersToParams(filters);
    setSearchParams(params, { replace: true });
  }, [filters, filtersFromUrl, setSearchParams]);

  return (
    <main
      className="min-h-screen pb-16"
      style={{
        backgroundColor: "var(--achtergrond, #fafaf8)",
        color: "var(--tekst-primair, #1a2744)",
        paddingTop: "80px",
      }}
    >
      <section className="mx-auto max-w-3xl px-6 pb-6 pt-10 text-center">
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-display text-4xl font-semibold text-primair md:text-5xl"
        >
          {ui.paginaTitel}
        </motion.h1>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.05 }}
          className="mx-auto mt-4 max-w-xl text-base text-secundair"
          style={{ fontFamily: "Instrument Sans, sans-serif", lineHeight: 1.75 }}
        >
          {ui.paginaSubtitel}
        </motion.p>
      </section>

      <section className="mx-auto max-w-3xl px-6">
        <div className="rounded-xl border border-rand bg-white p-4 shadow-warm md:p-6">
          <Zoekvenster filters={filters} onFiltersChange={setFilters} />
        </div>
      </section>
    </main>
  );
}