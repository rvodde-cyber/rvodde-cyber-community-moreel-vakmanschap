import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { useEffect } from 'react'
import { SessieProvider } from './context/SessieContext'
import { AppLayout } from './components/AppLayout'
import { assertValidContent } from './lib/content'
import { LandingPage } from './pages/LandingPage'
import { StartPage } from './pages/StartPage'
import { DeelRouter } from './pages/DeelRouter'
import { WerkkaartPage } from './pages/WerkkaartPage'
import { TafelPage } from './pages/TafelPage'
import { RevealPage } from './pages/RevealPage'
import { EpiloogPage } from './pages/EpiloogPage'
import { VoortgangPage } from './pages/VoortgangPage'
import { useTaal } from './lib/taal'
import './styles/app.css'

export default function App() {
  useTaal() // render opnieuw bij een taalwissel
  useEffect(() => {
    try {
      assertValidContent()
    } catch (e) {
      console.error(e)
    }
  }, [])

  return (
    <SessieProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || undefined}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route element={<AppLayout />}>
            <Route path="start" element={<StartPage />} />
            <Route path="voortgang" element={<VoortgangPage />} />
            <Route path="deel/:volgnr" element={<DeelRouter />} />
            <Route path="deel/:volgnr/werkkaart" element={<WerkkaartPage />} />
            <Route path="deel/:volgnr/tafel" element={<TafelPage />} />
            <Route path="deel/:volgnr/reveal" element={<RevealPage />} />
            <Route path="epiloog" element={<EpiloogPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SessieProvider>
  )
}