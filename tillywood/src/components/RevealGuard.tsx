import { Navigate } from 'react-router-dom'
import type { ReactNode } from 'react'
import { useSessie } from '../context/SessieContext'
import { canAccessReveal } from '../lib/session'

export function RevealGuard({
  volgnr,
  children,
}: {
  volgnr: number
  children: ReactNode
}) {
  const { sessie } = useSessie()
  if (!sessie || !canAccessReveal(sessie, volgnr)) {
    return <Navigate to={`/deel/${volgnr}/werkkaart`} replace />
  }
  return children
}