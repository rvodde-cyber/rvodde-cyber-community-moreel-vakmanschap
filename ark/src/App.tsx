import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { WerkvormPage } from './pages/WerkvormPage'
import { SessieRouter } from './pages/sessie/SessieRouter'

export default function App() {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '') || ''
  return (
    <BrowserRouter basename={base || undefined}>
      <Routes>
        <Route path="/" element={<WerkvormPage />} />
        <Route path="/sessie" element={<SessieRouter />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}