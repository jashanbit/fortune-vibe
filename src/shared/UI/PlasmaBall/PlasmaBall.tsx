import './PlasmaBall.css'

type PlasmaBallProps = {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function PlasmaBall({ size = 'md', className = '' }: PlasmaBallProps) {
  return (
    <div
      className={`plasma-ball plasma-ball--${size} ${className}`.trim()}
      aria-hidden="true"
    >
      <div className="plasma-ball__sphere">
        <div className="plasma-ball__plasma">
          <span className="plasma-ball__core" />
          <span className="plasma-ball__bolt plasma-ball__bolt--1" />
          <span className="plasma-ball__bolt plasma-ball__bolt--2" />
          <span className="plasma-ball__bolt plasma-ball__bolt--3" />
          <span className="plasma-ball__arc plasma-ball__arc--1" />
          <span className="plasma-ball__arc plasma-ball__arc--2" />
        </div>
        <div className="plasma-ball__glass" />
      </div>
      <div className="plasma-ball__base" />
    </div>
  )
}
