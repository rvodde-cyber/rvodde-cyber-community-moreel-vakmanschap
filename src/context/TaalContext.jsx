import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  SITE_TAAL_CODES,
  getVertalingenForLocale,
} from "../data/vertalingen";
import { routeTaalVan } from "../utils/routeTaal";

const TaalContext = createContext();
const TAAL_STORAGE_KEY = "cmv-taal";

function leesOpgeslagenTaal() {
  try {
    const opgeslagen = localStorage.getItem(TAAL_STORAGE_KEY);
    if (SITE_TAAL_CODES.includes(opgeslagen)) return opgeslagen;
  } catch {
    // localStorage niet beschikbaar (privacy-modus, etc.)
  }
  return "nl";
}

/**
 * Starttaal: het adres gaat voor. Een Engels adres geeft Engels (of de opgeslagen
 * SV/CS/DA, die ook Engelse adressen gebruiken); een Nederlands adres geeft Nederlands.
 * Alleen op een taalneutraal adres geldt de opgeslagen voorkeur.
 */
function bepaalStartTaal() {
  const opgeslagen = leesOpgeslagenTaal();
  let pad = "/";
  try {
    pad = window.location.pathname;
  } catch {
    // geen window (bijv. tests)
  }
  const routeTaal = routeTaalVan(pad);
  if (routeTaal === "nl") return "nl";
  if (routeTaal === "en") return opgeslagen === "nl" ? "en" : opgeslagen;
  return opgeslagen;
}

export function TaalProvider({ children }) {
  const [taal, setTaalState] = useState(bepaalStartTaal);
  const t = useMemo(() => getVertalingenForLocale(taal), [taal]);

  const setTaal = (code) => {
    if (SITE_TAAL_CODES.includes(code)) setTaalState(code);
  };

  /** @deprecated gebruik setTaal — behouden voor backwards compatibility */
  const wisselTaal = () => setTaalState((prev) => (prev === "nl" ? "en" : "nl"));

  useEffect(() => {
    try {
      localStorage.setItem(TAAL_STORAGE_KEY, taal);
    } catch {
      // negeren als opslaan niet lukt
    }
  }, [taal]);

  return (
    <TaalContext.Provider value={{ taal, t, setTaal, wisselTaal }}>
      {children}
    </TaalContext.Provider>
  );
}

export function useTaal() {
  return useContext(TaalContext);
}
