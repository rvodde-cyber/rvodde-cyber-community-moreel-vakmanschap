import { PresenterPage } from './PresenterPage'
import { SessiePage } from './SessiePage'

export function SessieRouter() {
  const isPresenter =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('presentator') === '1'
  return isPresenter ? <PresenterPage /> : <SessiePage />
}