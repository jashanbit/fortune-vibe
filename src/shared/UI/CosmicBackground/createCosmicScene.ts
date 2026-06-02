import * as THREE from 'three'

export type CosmicScene = {
  resize: () => void
  dispose: () => void
}

const GOLD = 0xd4af37
const GOLD_LIGHT = 0xf0d78c
const PURPLE = 0xa855f7
const PURPLE_DEEP = 0x4c1d95

function createStarField(): THREE.Points {
  const count = 3500
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const colorGold = new THREE.Color(GOLD_LIGHT)
  const colorWhite = new THREE.Color(0xffffff)
  const colorPurple = new THREE.Color(PURPLE)

  for (let i = 0; i < count; i += 1) {
    const i3 = i * 3
    const arm = Math.random() * Math.PI * 4
    const radius = Math.pow(Math.random(), 0.6) * 9 + 0.3
    const spread = (Math.random() - 0.5) * 1.4

    positions[i3] = Math.cos(arm) * radius + spread * 0.3
    positions[i3 + 1] = (Math.random() - 0.5) * 1.6 + Math.sin(arm * 2) * 0.15
    positions[i3 + 2] = Math.sin(arm) * radius * 0.35 - 4 - Math.random() * 2

    const pick = Math.random()
    const c = pick < 0.15 ? colorGold : pick < 0.85 ? colorWhite : colorPurple
    colors[i3] = c.r
    colors[i3 + 1] = c.g
    colors[i3 + 2] = c.b
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

  const material = new THREE.PointsMaterial({
    size: 0.035,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })

  return new THREE.Points(geometry, material)
}

function createWheelRing(radius: number, tube: number, opacity: number): THREE.Mesh {
  return new THREE.Mesh(
    new THREE.TorusGeometry(radius, tube, 12, 96),
    new THREE.MeshBasicMaterial({
      color: GOLD,
      transparent: true,
      opacity,
      blending: THREE.AdditiveBlending,
    }),
  )
}

function createWheelSpokes(count: number, radius: number): THREE.Group {
  const group = new THREE.Group()
  const material = new THREE.MeshBasicMaterial({
    color: GOLD_LIGHT,
    transparent: true,
    opacity: 0.35,
    blending: THREE.AdditiveBlending,
  })

  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * Math.PI * 2
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.025, radius * 1.6, 0.01), material)
    spoke.position.set(Math.cos(angle) * radius * 0.5, Math.sin(angle) * radius * 0.5, 0)
    spoke.rotation.z = angle
    group.add(spoke)
  }

  return group
}

function createWheelMarkers(count: number, radius: number): THREE.Group {
  const group = new THREE.Group()
  const material = new THREE.MeshBasicMaterial({
    color: GOLD_LIGHT,
    transparent: true,
    opacity: 0.9,
  })

  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * Math.PI * 2
    const marker = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.14, 0.02), material)
    marker.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0)
    marker.rotation.z = angle + Math.PI / 2
    group.add(marker)
  }

  return group
}

function createWheelOfFortune(): THREE.Group {
  const wheel = new THREE.Group()

  const outer = createWheelRing(2.35, 0.045, 0.75)
  const mid = createWheelRing(1.75, 0.03, 0.5)
  const inner = createWheelRing(1.15, 0.025, 0.4)

  wheel.add(outer, mid, inner)
  wheel.add(createWheelSpokes(8, 2.1))
  wheel.add(createWheelMarkers(12, 2.35))

  const hub = new THREE.Mesh(
    new THREE.CircleGeometry(0.22, 32),
    new THREE.MeshBasicMaterial({
      color: PURPLE,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
    }),
  )

  const hubGlow = new THREE.Mesh(
    new THREE.CircleGeometry(0.35, 32),
    new THREE.MeshBasicMaterial({
      color: GOLD,
      transparent: true,
      opacity: 0.25,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    }),
  )

  wheel.add(hubGlow, hub)
  wheel.rotation.x = 0.55
  wheel.position.set(0, 0.2, -1.5)

  return wheel
}

function createNebulaGlow(): THREE.Group {
  const group = new THREE.Group()
  const colors = [PURPLE_DEEP, PURPLE, 0xec4899]

  colors.forEach((color, index) => {
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 8),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.06 - index * 0.012,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    )
    plane.position.set(index * 1.5 - 1.5, index * 0.3 - 0.5, -6 - index)
    group.add(plane)
  })

  return group
}

export function createCosmicScene(container: HTMLElement): CosmicScene {
  const width = container.clientWidth
  const height = container.clientHeight

  const scene = new THREE.Scene()
  scene.fog = new THREE.FogExp2(0x06040e, 0.08)

  const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100)
  camera.position.set(0, 0, 4.5)

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
  })
  renderer.setSize(width, height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setClearColor(0x000000, 0)
  container.appendChild(renderer.domElement)

  const stars = createStarField()
  const wheel = createWheelOfFortune()
  const innerWheel = new THREE.Group()
  innerWheel.add(createWheelRing(0.85, 0.02, 0.55))
  innerWheel.add(createWheelMarkers(8, 0.85))
  innerWheel.rotation.x = 0.55
  innerWheel.position.copy(wheel.position)
  innerWheel.position.z += 0.05

  const nebula = createNebulaGlow()

  scene.add(nebula, stars, wheel, innerWheel)

  let frameId = 0
  const clock = new THREE.Clock()

  const animate = () => {
    frameId = requestAnimationFrame(animate)
    const t = clock.getElapsedTime()

    wheel.rotation.z = t * 0.12
    innerWheel.rotation.z = -t * 0.18
    stars.rotation.y = t * 0.015
    stars.rotation.z = Math.sin(t * 0.08) * 0.03
    nebula.rotation.z = t * 0.01

    renderer.render(scene, camera)
  }

  animate()

  const resize = () => {
    const w = container.clientWidth
    const h = container.clientHeight
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    renderer.setSize(w, h)
  }

  const dispose = () => {
    cancelAnimationFrame(frameId)
    window.removeEventListener('resize', resize)
    scene.traverse((object: THREE.Object3D) => {
      if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
        object.geometry.dispose()
        const mat = object.material
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose())
        else mat.dispose()
      }
    })
    renderer.dispose()
    if (renderer.domElement.parentElement === container) {
      container.removeChild(renderer.domElement)
    }
  }

  window.addEventListener('resize', resize)

  return { resize, dispose }
}
