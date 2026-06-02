import { useEffect, useRef } from 'react'
import { createCosmicScene } from './createCosmicScene'
import './CosmicBackground.css'

export function CosmicBackground() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const scene = createCosmicScene(container)
    return () => scene.dispose()
  }, [])

  return (
    <div
      ref={containerRef}
      className="cosmic-background"
      aria-hidden="true"
    />
  )
}
