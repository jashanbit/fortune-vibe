import { PlasmaBall } from '../PlasmaBall/PlasmaBall'
import './Loading.css'

type LoadingProps = {
  message?: string
}

export function Loading({ message = '플라즈마 구슬이 운명을 읽는 중…' }: LoadingProps) {
  return (
    <div className="fv-loading" role="status" aria-live="polite">
      <PlasmaBall size="md" className="fv-loading-plasma" />
      <p className="fv-loading-message">{message}</p>
    </div>
  )
}
