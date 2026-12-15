import { lazy, Suspense } from "react";

import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";

import DocumentTaal from "./components/DocumentTaal";

import TaalRouteSync from "./components/TaalRouteSync";


import { TaalProvider, useTaal } from "./context/TaalContext";
import Navigatie, { navGroepen } from "./components/Navigatie";
import { LICENTIE, STANDAARD_NAAMSVERMELDING } from "./data/licentie";
import NietGevonden from "./pages/NietGevonden";

import AanbodPagina from "./pages/AanbodPagina";

import AanmeldenPagina from "./pages/AanmeldenPagina";

import About from "./pages/About";

import BiblioteekOverzicht from "./pages/BiblioteekOverzicht";
const ZoekPagina = lazy(() => import("./pages/ZoekPagina.jsx"));
import StapPagina from "./pages/StapPagina";
const WerkbladenOverzicht = lazy(() => import("./pages/WerkbladenOverzicht.jsx"));

import GespreksKaartenPagina from "./pages/GespreksKaartenPagina";

import ModelPagina from "./pages/ModelPagina";

import Over from "./pages/Over";

import WelkomPagina from "./pages/WelkomPagina";
import AppsPagina from "./pages/AppsPagina";
import TillywoodHandleiding from "./pages/TillywoodHandleiding";
import WoordenboekPagina from "./pages/WoordenboekPagina";
const VerhalenPagina = lazy(() => import("./pages/VerhalenPagina.jsx"));
const VerhaalPagina = lazy(() => import("./pages/VerhaalPagina.jsx"));
const ArtikelenPagina = lazy(() => import("./pages/ArtikelenPagina.jsx"));
const VeldPagina = lazy(() => import("./pages/VeldPagina.jsx"));
import WorkshopLogin from "./pages/workshop/WorkshopLogin";
import WorkshopHub from "./pages/workshop/WorkshopHub";
import WorkshopUnavailable from "./pages/workshop/WorkshopUnavailable";
import { isWorkshopHubEnabledClient } from "./config/workshopHub";



const FOOTER_EXTRA = {
  nl: { licentie: "Licentie", contact: "Contact" },
  en: { licentie: "Licence", contact: "Contact" },
};

function Footer() {
  const { taal, t } = useTaal();
  const extra = FOOTER_EXTRA[taal] ?? FOOTER_EXTRA.en;
  const licLang = taal === "nl" ? "nl" : "en";
  const groepen = navGroepen(taal);
  const [kernzin, ...rest] = t.footer.kernzin.split(/(?<=[.!?])\s+(?=[A-ZÀ-Ý])/);

  return (
    <footer className="border-t border-rand bg-achtergrond pb-10 pt-14">
      <div className="section-shell">
        <div className="max-w-3xl">
          <p className="font-display text-2xl italic leading-snug text-primair md:text-[1.7rem]">{kernzin}</p>
          {rest.length > 0 && (
            <p className="mt-4 text-sm leading-7 text-secundair">{rest.join(" ")}</p>
          )}
        </div>

        <div className="mt-12 grid gap-8 border-t border-rand pt-8 text-sm text-secundair sm:grid-cols-2 lg:grid-cols-5">
          <div className="leading-7 lg:col-span-2">
            <p className="font-semibold text-primair">{t.footer.lectoraat}</p>
            <a className="transition hover:text-primair" href={`mailto:${t.footer.contact}`}>
              {t.footer.contact}
            </a>
            <p className="mt-4 text-xs leading-6">
              {extra.licentie}:{" "}
              <a
                className="underline decoration-rand underline-offset-2 transition hover:text-primair"
                href={LICENTIE.url[licLang]}
                rel="license noopener noreferrer"
                target="_blank"
              >
                {LICENTIE.code}
              </a>
              {" · "}
              {STANDAARD_NAAMSVERMELDING}
            </p>
          </div>
          {groepen.map((groep) => (
            <nav key={groep.sleutel} aria-label={groep.label}>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-primair">{groep.label}</p>
              <ul className="space-y-1.5">
                {groep.items.map((item) => (
                  <li key={item.href}>
                    <a className="transition hover:text-primair" href={item.href}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
    </footer>
  );
}

function PageRoute({ children }) {

  return (

    <>

      {children}

      <Footer />

    </>

  );

}



export default function App() {

  return (

    <TaalProvider>

      <BrowserRouter>

        <DocumentTaal />

        <TaalRouteSync />

        <AppRoutes />

      </BrowserRouter>

    </TaalProvider>

  );

}



function AppRoutes() {

  const location = useLocation();

  const isWorkshop =

    location.pathname.startsWith("/workshop") || location.pathname.startsWith("/besloten");



  return (

    <>

      {!isWorkshop && <Navigatie />}

      <Routes>

        <Route path="/workshop/unavailable" element={<WorkshopUnavailable />} />

        <Route
          path="/workshop"
          element={
            isWorkshopHubEnabledClient() ? (
              <WorkshopLogin mode="workshop" />
            ) : (
              <WorkshopUnavailable />
            )
          }
        />
        <Route
          path="/workshop/voorproef"
          element={
            isWorkshopHubEnabledClient() ? (
              <WorkshopLogin mode="voorproef" />
            ) : (
              <WorkshopUnavailable />
            )
          }
        />

        <Route
          path="/workshop/apps"
          element={
            isWorkshopHubEnabledClient() ? <WorkshopHub /> : <WorkshopUnavailable />
          }
        />

        <Route
          path="/besloten"
          element={
            isWorkshopHubEnabledClient() ? (
              <Navigate to="/workshop/apps" replace />
            ) : (
              <WorkshopUnavailable />
            )
          }
        />

        <Route
          path="/besloten/*"
          element={
            isWorkshopHubEnabledClient() ? (
              <Navigate to="/workshop/apps" replace />
            ) : (
              <WorkshopUnavailable />
            )
          }
        />

        <Route path="/" element={<PageRoute><WelkomPagina /></PageRoute>} />

          <Route path="/welkom" element={<PageRoute><WelkomPagina /></PageRoute>} />

          <Route path="/welcome" element={<PageRoute><WelkomPagina /></PageRoute>} />

          <Route path="/model" element={<PageRoute><ModelPagina /></PageRoute>} />

          <Route path="/apps" element={<PageRoute><AppsPagina /></PageRoute>} />

          <Route path="/apps/tillywood-handleiding" element={<PageRoute><TillywoodHandleiding /></PageRoute>} />

          <Route path="/over" element={<PageRoute><Over /></PageRoute>} />

          <Route path="/about" element={<PageRoute><About /></PageRoute>} />

          <Route path="/aanbod" element={<PageRoute><AanbodPagina /></PageRoute>} />

          <Route path="/what-we-offer" element={<PageRoute><AanbodPagina /></PageRoute>} />

          <Route path="/gesprekskaarten" element={<PageRoute><GespreksKaartenPagina /></PageRoute>} />

          <Route path="/conversation-cards" element={<PageRoute><GespreksKaartenPagina /></PageRoute>} />

          <Route
            path="/werkbladen"
            element={
              <PageRoute>
                <Suspense fallback={null}>
                  <WerkbladenOverzicht />
                </Suspense>
              </PageRoute>
            }
          />

          <Route
            path="/worksheets"
            element={
              <PageRoute>
                <Suspense fallback={null}>
                  <WerkbladenOverzicht />
                </Suspense>
              </PageRoute>
            }
          />

          <Route path="/verhalen" element={<PageRoute><Suspense fallback={null}><VerhalenPagina /></Suspense></PageRoute>} />

          <Route path="/verhalen/:slug" element={<PageRoute><Suspense fallback={null}><VerhaalPagina /></Suspense></PageRoute>} />

          <Route path="/stories" element={<PageRoute><Suspense fallback={null}><VerhalenPagina /></Suspense></PageRoute>} />

          <Route path="/stories/:slug" element={<PageRoute><Suspense fallback={null}><VerhaalPagina /></Suspense></PageRoute>} />

          <Route path="/artikelen" element={<PageRoute><Suspense fallback={null}><ArtikelenPagina /></Suspense></PageRoute>} />

          <Route path="/articles" element={<PageRoute><Suspense fallback={null}><ArtikelenPagina /></Suspense></PageRoute>} />

          <Route path="/veld" element={<PageRoute><Suspense fallback={null}><VeldPagina /></Suspense></PageRoute>} />

          <Route path="/field" element={<PageRoute><Suspense fallback={null}><VeldPagina /></Suspense></PageRoute>} />

          <Route path="/woordenboek" element={<PageRoute><WoordenboekPagina /></PageRoute>} />

          <Route path="/dictionary" element={<PageRoute><WoordenboekPagina /></PageRoute>} />

          <Route path="/bibliotheek" element={<PageRoute><BiblioteekOverzicht /></PageRoute>} />

          <Route path="/library" element={<PageRoute><BiblioteekOverzicht /></PageRoute>} />

          <Route
            path="/zoeken"
            element={
              <PageRoute>
                <Suspense fallback={null}>
                  <ZoekPagina />
                </Suspense>
              </PageRoute>
            }
          />

          <Route
            path="/search"
            element={
              <PageRoute>
                <Suspense fallback={null}>
                  <ZoekPagina />
                </Suspense>
              </PageRoute>
            }
          />

          <Route path="/bibliotheek/:stap" element={<PageRoute><StapPagina /></PageRoute>} />

          <Route path="/library/:stap" element={<PageRoute><StapPagina /></PageRoute>} />

          <Route path="/aanmelden" element={<PageRoute><AanmeldenPagina /></PageRoute>} />

          <Route path="/join" element={<PageRoute><AanmeldenPagina /></PageRoute>} />

          <Route path="*" element={<PageRoute><NietGevonden /></PageRoute>} />

        </Routes>

    </>

  );

}


