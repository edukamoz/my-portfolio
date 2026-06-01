import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import * as THREE from 'three'
import { useTheme } from '../contexts/ThemeContext'

// --- GERADORES DE TEXTURAS PROCEDIMENTAIS EM RUNTIME ---

// 1. Textura de Casca de Árvore (Ranhuras verticais e imperfeições marrons)
const barkTexture = (() => {
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  if (!ctx) return new THREE.Texture()

  ctx.fillStyle = '#543d2b'
  ctx.fillRect(0, 0, 128, 256)

  ctx.fillStyle = '#3a271c'
  for (let i = 0; i < 30; i++) {
    const x = Math.random() * 128
    const w = 3 + Math.random() * 5
    ctx.fillRect(x, 0, w, 256)
  }

  ctx.fillStyle = '#6e533c'
  for (let i = 0; i < 15; i++) {
    const x = Math.random() * 128
    const y = Math.random() * 256
    const w = 8 + Math.random() * 12
    const h = 20 + Math.random() * 40
    ctx.fillRect(x, y, w, h)
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(1, 2)
  return texture
})()

// 2. Textura de Folhagem (Granulado verde denso com variações)
const foliageTexture = (() => {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  if (!ctx) return new THREE.Texture()

  ctx.fillStyle = '#143d1f'
  ctx.fillRect(0, 0, 256, 256)

  for (let i = 0; i < 8000; i++) {
    const x = Math.random() * 256
    const y = Math.random() * 256
    const size = 1 + Math.random() * 2
    const rand = Math.random()
    ctx.fillStyle = rand > 0.6 
      ? '#22c55e'
      : rand > 0.25 
        ? '#16a34a'
        : '#052e16'
    ctx.fillRect(x, y, size, size)
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  return texture
})()

// 3. Textura de Pedra (Ruído granular cinza estocástico para realismo mineral)
const stoneTexture = (() => {
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 128
  const ctx = canvas.getContext('2d')
  if (!ctx) return new THREE.Texture()

  ctx.fillStyle = '#78716c'
  ctx.fillRect(0, 0, 128, 128)

  for (let i = 0; i < 2000; i++) {
    const x = Math.random() * 128
    const y = Math.random() * 128
    const size = 1 + Math.random() * 1.5
    ctx.fillStyle = Math.random() > 0.5 ? '#44403c' : '#a8a29e'
    ctx.fillRect(x, y, size, size)
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  return texture
})()

// 4. Textura do Solo Florestal (Mescla de terra marrom escura e manchas de musgo verde)
const groundTexture = (() => {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  if (!ctx) return new THREE.Texture()

  ctx.fillStyle = '#1c1917'
  ctx.fillRect(0, 0, 256, 256)

  for (let i = 0; i < 40; i++) {
    const x = Math.random() * 256
    const y = Math.random() * 256
    const radius = 15 + Math.random() * 25
    const grad = ctx.createRadialGradient(x, y, 0, x, y, radius)
    grad.addColorStop(0, 'rgba(20, 83, 45, 0.75)')
    grad.addColorStop(0.5, 'rgba(21, 128, 61, 0.4)')
    grad.addColorStop(1, 'rgba(28, 25, 23, 0)')
    ctx.fillStyle = grad
    ctx.beginPath()
    ctx.arc(x, y, radius, 0, Math.PI * 2)
    ctx.fill()
  }

  for (let i = 0; i < 300; i++) {
    const x = Math.random() * 256
    const y = Math.random() * 256
    ctx.fillStyle = Math.random() > 0.6 ? '#451a03' : '#292524'
    ctx.fillRect(x, y, 2 + Math.random() * 3, 2 + Math.random() * 2)
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(12, 12)
  return texture
})()


// --- COMPONENTES DA CENA 3D ---

function PineTreeClassic({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const isClose = position[2] >= -4

  return (
    <group position={position} scale={[scale, scale, scale]}>
      <mesh position={[0, 0.4, 0]} castShadow={isClose} receiveShadow={isClose}>
        <cylinderGeometry args={[0.08, 0.12, 0.8, 8]} />
        <meshStandardMaterial map={barkTexture} roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.0, 0]} castShadow={isClose} receiveShadow={isClose}>
        <coneGeometry args={[0.42, 0.8, 6]} />
        <meshStandardMaterial map={foliageTexture} color="#1b4d24" roughness={0.8} flatShading />
      </mesh>
      <mesh position={[0, 1.45, 0]} castShadow={isClose} receiveShadow={isClose}>
        <coneGeometry args={[0.32, 0.6, 6]} />
        <meshStandardMaterial map={foliageTexture} color="#2b6b3b" roughness={0.75} flatShading />
      </mesh>
    </group>
  )
}

function PineTreeTall({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const isClose = position[2] >= -4

  return (
    <group position={position} scale={[scale, scale, scale]}>
      <mesh position={[0, 0.6, 0]} castShadow={isClose} receiveShadow={isClose}>
        <cylinderGeometry args={[0.06, 0.1, 1.2, 8]} />
        <meshStandardMaterial map={barkTexture} roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.4, 0]} castShadow={isClose} receiveShadow={isClose}>
        <coneGeometry args={[0.26, 0.9, 5]} />
        <meshStandardMaterial map={foliageTexture} color="#143c2b" roughness={0.85} flatShading />
      </mesh>
      <mesh position={[0, 1.9, 0]} castShadow={isClose} receiveShadow={isClose}>
        <coneGeometry args={[0.18, 0.7, 5]} />
        <meshStandardMaterial map={foliageTexture} color="#1e4e3b" roughness={0.8} flatShading />
      </mesh>
    </group>
  )
}

function RoundTree({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const isClose = position[2] >= -4

  return (
    <group position={position} scale={[scale, scale, scale]}>
      <mesh position={[0, 0.4, 0]} castShadow={isClose} receiveShadow={isClose}>
        <cylinderGeometry args={[0.1, 0.14, 0.8, 8]} />
        <meshStandardMaterial map={barkTexture} roughness={0.85} />
      </mesh>
      <mesh position={[0, 1.0, 0]} castShadow={isClose} receiveShadow={isClose}>
        <icosahedronGeometry args={[0.42, 1]} />
        <meshStandardMaterial map={foliageTexture} color="#156e35" roughness={0.78} flatShading />
      </mesh>
      <mesh position={[0, 1.35, 0]} castShadow={isClose} receiveShadow={isClose}>
        <icosahedronGeometry args={[0.3, 1]} />
        <meshStandardMaterial map={foliageTexture} color="#2ba14b" roughness={0.7} flatShading />
      </mesh>
    </group>
  )
}

const CAMPFIRE_STONES = (() => {
  const temp = []
  const count = 10
  const radius = 0.28
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2
    temp.push({
      position: [Math.sin(angle) * radius, -0.02, Math.cos(angle) * radius] as [number, number, number],
      scale: [
        0.04 + Math.random() * 0.035,
        0.03 + Math.random() * 0.025,
        0.04 + Math.random() * 0.035,
      ] as [number, number, number],
      rotation: [
        Math.random() * 0.4,
        Math.random() * Math.PI,
        Math.random() * 0.4,
      ] as [number, number, number]
    })
  }
  return temp
})()

function CampfireRing() {
  const stones = CAMPFIRE_STONES

  return (
    <group>
      {stones.map((stone, i) => (
        <mesh 
          key={i} 
          position={stone.position} 
          scale={stone.scale} 
          rotation={stone.rotation}
          castShadow 
          receiveShadow
        >
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial map={stoneTexture} roughness={0.9} flatShading />
        </mesh>
      ))}
    </group>
  )
}

function Campfire() {
  return (
    <group position={[0, -0.9, 1.2]} scale={[0.8, 0.8, 0.8]}>
      <CampfireRing />
      <mesh rotation={[0.4, 0.5, 0.8]} position={[-0.1, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.04, 0.04, 0.4, 8]} />
        <meshStandardMaterial map={barkTexture} roughness={0.9} />
      </mesh>
      <mesh rotation={[0.4, -0.8, -0.6]} position={[0.1, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.04, 0.04, 0.4, 8]} />
        <meshStandardMaterial map={barkTexture} roughness={0.9} />
      </mesh>
      <mesh rotation={[-0.3, 0.2, 1.2]} position={[0, 0, -0.05]} castShadow receiveShadow>
        <cylinderGeometry args={[0.04, 0.04, 0.4, 8]} />
        <meshStandardMaterial map={barkTexture} roughness={0.9} />
      </mesh>
    </group>
  )
}

// Nuvens 3D Flutuantes (Volumétricas, visíveis apenas de dia)
function Clouds() {
  const { theme } = useTheme()
  const transitionRef = useRef(0)
  const cloudsRef = useRef<THREE.Group>(null)

  const cloudsData = useMemo(() => {
    return [
      { y: 1.8, z: -1.5, speed: 0.12, scale: 0.4, offset: 0 },
      { y: 2.2, z: -2.8, speed: 0.08, scale: 0.6, offset: 5 },
      { y: 1.6, z: -0.8, speed: 0.15, scale: 0.3, offset: 12 },
      { y: 2.0, z: -2.0, speed: 0.10, scale: 0.5, offset: 8 },
    ]
  }, [])

  useFrame((state) => {
    if (!cloudsRef.current) return
    const time = state.clock.getElapsedTime()
    
    // Transição de opacidade local baseada no tema
    const target = theme === 'light' ? 1 : 0
    transitionRef.current = THREE.MathUtils.lerp(transitionRef.current, target, 0.04)
    const t = transitionRef.current

    cloudsRef.current.children.forEach((child, i) => {
      const data = cloudsData[i]
      const x = ((time * data.speed + data.offset) % 18) - 9
      child.position.set(x, data.y, data.z)

      const scale = data.scale * t
      child.scale.set(scale, scale * 0.6, scale * 0.8)
    })
  })

  return (
    <group ref={cloudsRef}>
      {cloudsData.map((_, i) => (
        <group key={i}>
          <mesh position={[0, 0, 0]}>
            <dodecahedronGeometry args={[0.8, 1]} />
            <meshStandardMaterial color="#ffffff" roughness={0.9} transparent opacity={0.7} flatShading />
          </mesh>
          <mesh position={[-0.45, -0.1, 0]} scale={0.75}>
            <dodecahedronGeometry args={[0.8, 1]} />
            <meshStandardMaterial color="#ffffff" roughness={0.9} transparent opacity={0.7} flatShading />
          </mesh>
          <mesh position={[0.45, -0.1, 0]} scale={0.75}>
            <dodecahedronGeometry args={[0.8, 1]} />
            <meshStandardMaterial color="#ffffff" roughness={0.9} transparent opacity={0.7} flatShading />
          </mesh>
          <mesh position={[0, 0.25, 0]} scale={0.65}>
            <dodecahedronGeometry args={[0.8, 1]} />
            <meshStandardMaterial color="#ffffff" roughness={0.9} transparent opacity={0.7} flatShading />
          </mesh>
        </group>
      ))}
    </group>
  )
}

const FIRE_SPARKS_DATA = (() => {
  const count = 20
  const temp = []
  for (let i = 0; i < count; i++) {
    temp.push({
      speed: 1.0 + Math.random() * 0.9,
      angleOffset: Math.random() * Math.PI * 2,
      radius: 0.05 + Math.random() * 0.16,
      yStart: -0.9 + Math.random() * 0.4,
    })
  }
  return temp
})()

// Faíscas subindo do fogo com transição local
function FireSparks() {
  const { theme } = useTheme()
  const transitionRef = useRef(0)
  const meshRef = useRef<THREE.Group>(null)

  const sparks = FIRE_SPARKS_DATA

  const dummy = new THREE.Object3D()

  useFrame((state) => {
    if (!meshRef.current) return
    const time = state.clock.getElapsedTime()

    const target = theme === 'light' ? 1 : 0
    transitionRef.current = THREE.MathUtils.lerp(transitionRef.current, target, 0.04)
    const t = transitionRef.current

    meshRef.current.children.forEach((child, i) => {
      const spark = sparks[i]
      const y = spark.yStart + (time * spark.speed) % 1.5
      const angle = time * 4.0 + spark.angleOffset
      const r = spark.radius * (1 - (y + 0.9) / 1.5)
      const x = Math.sin(angle) * r
      const z = Math.cos(angle) * r

      dummy.position.set(x, y, 1.2 + z)
      
      const lifeProgress = (y - spark.yStart) / 1.5
      const scale = (1 - lifeProgress) * (1 - t) * 0.032
      dummy.scale.set(scale, scale, scale)

      dummy.updateMatrix()
      child.position.set(x, y, 1.2 + z)
      child.scale.set(scale, scale, scale)
    })
  })

  return (
    <group ref={meshRef}>
      {sparks.map((_, i) => (
        <mesh key={i}>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial color="#f97316" toneMapped={false} />
        </mesh>
      ))}
    </group>
  )
}

const FIREFLIES_DATA = (() => {
  const count = 30
  const temp = []
  for (let i = 0; i < count; i++) {
    temp.push({
      x: (Math.random() - 0.5) * 8.0,
      y: -0.8 + Math.random() * 1.8,
      z: Math.random() * 2.8,
      speedX: 0.1 + Math.random() * 0.25,
      speedY: 0.1 + Math.random() * 0.2,
      speedZ: 0.08 + Math.random() * 0.15,
      offset: Math.random() * Math.PI * 2,
    })
  }
  return temp
})()

// Vagalumes flutuando (tema escuro)
function Fireflies() {
  const { theme } = useTheme()
  const transitionRef = useRef(0)
  const groupRef = useRef<THREE.Group>(null)

  const flies = FIREFLIES_DATA

  useFrame((state) => {
    if (!groupRef.current) return
    const time = state.clock.getElapsedTime()

    const target = theme === 'light' ? 1 : 0
    transitionRef.current = THREE.MathUtils.lerp(transitionRef.current, target, 0.04)
    const t = transitionRef.current

    groupRef.current.children.forEach((child, i) => {
      const fly = flies[i]
      
      const x = fly.x + Math.sin(time * fly.speedX + fly.offset) * 0.6
      const y = fly.y + Math.cos(time * fly.speedY + fly.offset) * 0.4
      const z = fly.z + Math.sin(time * fly.speedZ + fly.offset) * 0.55

      child.position.set(x, y, z)

      const pulse = 0.35 + Math.sin(time * 4.5 + fly.offset) * 0.65
      const scale = pulse * (1 - t) * 0.038
      child.scale.set(scale, scale, scale)
    })
  })

  return (
    <group ref={groupRef}>
      {flies.map((_, i) => (
        <mesh key={i}>
          <sphereGeometry args={[0.5, 8, 8]} />
          <meshBasicMaterial color="#ca8a04" toneMapped={false} />
        </mesh>
      ))}
    </group>
  )
}

const BIRDS_DATA = (() => {
  const count = 7
  const temp = []
  for (let i = 0; i < count; i++) {
    temp.push({
      radiusX: 5.0 + Math.random() * 3.0,
      radiusZ: 2.5 + Math.random() * 2.0,
      speed: 0.6 + Math.random() * 0.4,
      y: 1.3 + Math.random() * 1.3,
      offset: Math.random() * Math.PI * 2,
      scale: 0.065 + Math.random() * 0.035,
    })
  }
  return temp
})()

// Pássaros voando (tema claro)
function Birds() {
  const { theme } = useTheme()
  const transitionRef = useRef(0)
  const groupRef = useRef<THREE.Group>(null)

  const birds = BIRDS_DATA

  useFrame((state) => {
    if (!groupRef.current) return
    const time = state.clock.getElapsedTime()

    const target = theme === 'light' ? 1 : 0
    transitionRef.current = THREE.MathUtils.lerp(transitionRef.current, target, 0.04)
    const t = transitionRef.current

    groupRef.current.children.forEach((child, i) => {
      const bird = birds[i]
      const angle = time * bird.speed + bird.offset

      const x = Math.sin(angle) * bird.radiusX
      const z = Math.cos(angle) * bird.radiusZ - 1.5
      const y = bird.y + Math.sin(angle * 2) * 0.2

      child.position.set(x, y, z)
      child.rotation.y = angle + Math.PI / 2

      const wingFlap = 0.5 + Math.sin(time * 18 + bird.offset) * 0.5
      const scale = bird.scale * t
      
      child.scale.set(scale, scale * wingFlap, scale)
    })
  })

  return (
    <group ref={groupRef}>
      {birds.map((_, i) => (
        <group key={i}>
          <mesh>
            <coneGeometry args={[0.26, 0.8, 4]} />
            <meshStandardMaterial color="#374151" roughness={0.7} flatShading />
          </mesh>
        </group>
      ))}
    </group>
  )
}

const skyTexture = (() => {
  const canvas = document.createElement('canvas')
  canvas.width = 1
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  if (!ctx) return new THREE.Texture()

  const grad = ctx.createLinearGradient(0, 0, 0, 256)
  grad.addColorStop(0, '#0284c7')
  grad.addColorStop(0.5, '#7dd3fc')
  grad.addColorStop(1, '#ffedd5')

  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 1, 256)

  const texture = new THREE.CanvasTexture(canvas)
  return texture
})()

// Domo do céu com degradê realístico diurno
function SkyDome() {
  const { theme } = useTheme()
  const transitionRef = useRef(0)
  const skyRef = useRef<THREE.Mesh>(null)

  useFrame(() => {
    if (!skyRef.current) return
    
    const target = theme === 'light' ? 1 : 0
    transitionRef.current = THREE.MathUtils.lerp(transitionRef.current, target, 0.03)
    const t = transitionRef.current

    const mat = skyRef.current.material as THREE.MeshBasicMaterial
    mat.opacity = t
  })

  return (
    <mesh ref={skyRef} position={[0, 0, -5]}>
      <sphereGeometry args={[20, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
      <meshBasicMaterial 
        map={skyTexture} 
        side={THREE.BackSide} 
        transparent 
        depthWrite={false}
      />
    </mesh>
  )
}

// Cenário completo da Floresta/Montanha com Transição e Texturas
function Scene() {
  const { theme } = useTheme()
  
  // Refs para atualização imperativa no useFrame (evita acesso no render)
  const groundRef = useRef<THREE.Mesh>(null)
  const mountainGroupRef = useRef<THREE.Group>(null)

  const skyColorRef = useRef(new THREE.Color('#020617'))
  const groundColorRef = useRef(new THREE.Color('#070c18'))
  const mountainColorRef = useRef(new THREE.Color('#0f172a'))
  
  const transitionRef = useRef(0)
  
  const ambientLightRef = useRef<THREE.AmbientLight>(null)
  const dirLightRef = useRef<THREE.DirectionalLight>(null)
  const fireLightRef = useRef<THREE.PointLight>(null)

  useFrame((state) => {
    const target = theme === 'light' ? 1 : 0
    transitionRef.current = THREE.MathUtils.lerp(transitionRef.current, target, 0.03)
    const t = transitionRef.current

    // Cores de interpolação temporárias
    const colorNoiteSky = new THREE.Color('#020617')
    const colorDiaSky = new THREE.Color('#bae6fd')
    skyColorRef.current.lerpColors(colorNoiteSky, colorDiaSky, t)

    const colorNoiteGround = new THREE.Color('#050810')
    const colorDiaGround = new THREE.Color('#0d5a2b')
    groundColorRef.current.lerpColors(colorNoiteGround, colorDiaGround, t)

    const colorNoiteMountain = new THREE.Color('#090d16')
    const colorDiaMountain = new THREE.Color('#94a3b8')
    mountainColorRef.current.lerpColors(colorNoiteMountain, colorDiaMountain, t)

    // Atualiza materiais de forma imperativa (sem render refs)
    if (groundRef.current) {
      const mat = groundRef.current.material as THREE.MeshStandardMaterial
      mat.color.copy(groundColorRef.current)
    }

    if (mountainGroupRef.current) {
      mountainGroupRef.current.children.forEach((child) => {
        const mesh = child as THREE.Mesh
        const mat = mesh.material as THREE.MeshStandardMaterial
        mat.color.copy(mountainColorRef.current)
      })
    }

    // 2. Interpolação de luzes
    if (ambientLightRef.current) {
      ambientLightRef.current.intensity = THREE.MathUtils.lerp(0.08, 0.6, t)
      ambientLightRef.current.color.lerpColors(
        new THREE.Color('#38bdf8'),
        new THREE.Color('#e0f2fe'),
        t
      )
    }

    if (dirLightRef.current) {
      dirLightRef.current.intensity = THREE.MathUtils.lerp(0.2, 1.7, t)
      dirLightRef.current.color.lerpColors(
        new THREE.Color('#60a5fa'),
        new THREE.Color('#fef08a'),
        t
      )
      dirLightRef.current.position.set(
        THREE.MathUtils.lerp(5, 10, t),
        THREE.MathUtils.lerp(3, 10, t),
        THREE.MathUtils.lerp(-5, 2, t)
      )
    }

    if (fireLightRef.current) {
      const flicker = (1 - t) * (Math.sin(state.clock.getElapsedTime() * 14) * 0.45 + 2.5)
      fireLightRef.current.intensity = flicker
    }

    // Aplica cor de fundo do Canvas e névoa atmosférica
    state.scene.background = skyColorRef.current
    if (state.scene.fog) {
      state.scene.fog.color = skyColorRef.current
    }
  })

  const forestData = useMemo(() => {
    const data: [number, number, number, number, number][] = [
      // CAMADA 1: Frente Imediata (Z >= 0.6)
      [-1.1, -0.9, 0.8, 2, 0.75],
      [1.2, -0.9, 0.9, 0, 0.8],
      [-2.2, -0.9, 0.7, 0, 0.85],
      [2.0, -0.9, 0.6, 1, 0.8],
      [-3.4, -0.9, 0.8, 1, 0.7],
      [3.3, -0.9, 0.9, 2, 0.75],
      [-5.0, -0.9, 0.8, 0, 0.85],
      [4.8, -0.9, 0.7, 1, 0.8],

      // CAMADA 2: Centro-Frente (0.6 > Z >= 0.0)
      [-1.6, -0.9, 0.2, 1, 0.9],
      [-2.8, -0.9, 0.0, 2, 0.8],
      [2.4, -0.9, 0.1, 0, 0.95],
      [0.9, -0.9, 0.3, 2, 0.75],
      [-0.7, -0.9, 0.1, 0, 0.8],
      [-4.2, -0.9, 0.3, 0, 0.9],
      [4.1, -0.9, 0.2, 2, 0.85],
      [-6.2, -0.9, 0.1, 1, 0.9],
      [6.0, -0.9, 0.0, 0, 0.95],
      
      // CAMADA 3: Centro (-0.0 > Z >= -0.8)
      [-2.3, -0.9, -0.4, 0, 1.0],
      [2.5, -0.9, -0.5, 1, 1.05],
      [-1.2, -0.9, -0.3, 2, 0.9],
      [1.5, -0.9, -0.2, 0, 1.0],
      [-3.5, -0.9, -0.6, 1, 0.95],
      [3.4, -0.9, -0.5, 2, 0.85],
      [-5.3, -0.9, -0.6, 0, 1.0],
      [5.2, -0.9, -0.7, 1, 0.95],
      [-7.5, -0.9, -0.5, 2, 1.05],
      [7.4, -0.9, -0.4, 0, 1.0],

      // CAMADA 4: Fundo Médio (-0.8 > Z >= -1.8)
      [-2.9, -0.9, -1.2, 2, 1.15],
      [2.8, -0.9, -1.3, 0, 1.2],
      [-0.8, -0.9, -1.0, 1, 1.1],
      [0.7, -0.9, -1.1, 1, 1.05],
      [-1.7, -0.9, -1.4, 0, 1.1],
      [1.8, -0.9, -1.5, 2, 1.1],
      [-4.5, -0.9, -1.3, 0, 1.15],
      [4.4, -0.9, -1.2, 1, 1.2],
      [-6.0, -0.9, -1.4, 2, 1.1],
      [5.9, -0.9, -1.3, 0, 1.1],
      [-8.5, -0.9, -1.2, 1, 1.15],
      [8.6, -0.9, -1.1, 2, 1.2],
      [-11.0, -0.9, -1.3, 0, 1.1],
      [10.8, -0.9, -1.4, 1, 1.1],

      // CAMADA 5: Fundo Distante (-1.8 > Z >= -3.0)
      [-4.0, -0.9, -2.2, 1, 1.25],
      [4.0, -0.9, -2.1, 0, 1.3],
      [-2.4, -0.9, -2.4, 2, 1.25],
      [2.3, -0.9, -2.3, 1, 1.25],
      [-1.1, -0.9, -2.0, 0, 1.3],
      [1.0, -0.9, -2.2, 2, 1.25],
      [-6.5, -0.9, -2.3, 1, 1.2],
      [6.4, -0.9, -2.4, 0, 1.3],
      [-9.2, -0.9, -2.1, 0, 1.25],
      [9.0, -0.9, -2.2, 2, 1.2],
      [-12.2, -0.9, -2.4, 1, 1.25],
      [12.1, -0.9, -2.3, 0, 1.3],
      
      // CAMADA 6: Fundo Extremo (Z < -3.0)
      [-1.5, -0.9, -3.5, 0, 1.35],
      [1.4, -0.9, -3.4, 2, 1.3],
      [-3.8, -0.9, -3.7, 1, 1.35],
      [3.7, -0.9, -3.6, 0, 1.4],
      [-6.0, -0.9, -3.4, 2, 1.3],
      [5.8, -0.9, -3.5, 1, 1.3],
      [-8.5, -0.9, -3.8, 0, 1.4],
      [8.4, -0.9, -3.7, 1, 1.35],
      [-11.2, -0.9, -3.6, 2, 1.35],
      [11.0, -0.9, -3.5, 0, 1.4],
      [-14.0, -0.9, -3.8, 0, 1.3],
      [13.8, -0.9, -3.7, 1, 1.35]
    ]
    return data
  }, [])

  return (
    <>
      <ambientLight ref={ambientLightRef} />
      <directionalLight 
        ref={dirLightRef} 
        castShadow 
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-camera-near={0.5}
        shadow-camera-far={18}
        shadow-bias={-0.0006}
      />
      
      <pointLight 
        ref={fireLightRef} 
        position={[0, -0.6, 1.2]} 
        color="#f97316" 
        distance={4.8} 
        castShadow
        shadow-mapSize={[512, 512]}
        shadow-bias={-0.002}
      />

      <fog attach="fog" args={['#020617', 3.0, 14.0]} />

      <SkyDome />

      <Clouds />

      {/* Montanhas com ref para render sem erros do linter */}
      <group ref={mountainGroupRef} position={[0, 0, -3.5]}>
        <mesh position={[-3.3, -0.3, -2.2]} scale={[2.6, 3.2, 2.6]} rotation={[0, 0.4, 0]} castShadow receiveShadow>
          <coneGeometry args={[1, 2, 5]} />
          <meshStandardMaterial map={stoneTexture} roughness={0.95} flatShading />
        </mesh>
        <mesh position={[3.5, -0.3, -2.7]} scale={[3.1, 3.6, 3.1]} rotation={[0, -0.2, 0]} castShadow receiveShadow>
          <coneGeometry args={[1, 2, 5]} />
          <meshStandardMaterial map={stoneTexture} roughness={0.95} flatShading />
        </mesh>
        <mesh position={[0.2, -0.6, -3.8]} scale={[4.2, 4.8, 4.2]} rotation={[0, 0.1, 0]} castShadow receiveShadow>
          <coneGeometry args={[1, 2, 5]} />
          <meshStandardMaterial map={stoneTexture} roughness={0.95} flatShading />
        </mesh>
        <mesh position={[-7.5, -0.2, -3.0]} scale={[3.5, 4.0, 3.5]} rotation={[0, 0.5, 0]} castShadow receiveShadow>
          <coneGeometry args={[1, 2, 5]} />
          <meshStandardMaterial map={stoneTexture} roughness={0.95} flatShading />
        </mesh>
        <mesh position={[7.8, -0.2, -3.2]} scale={[3.5, 4.2, 3.5]} rotation={[0, -0.3, 0]} castShadow receiveShadow>
          <coneGeometry args={[1, 2, 5]} />
          <meshStandardMaterial map={stoneTexture} roughness={0.95} flatShading />
        </mesh>
        <mesh position={[-11.5, -0.1, -4.0]} scale={[4.5, 5.0, 4.5]} rotation={[0, 0.2, 0]} castShadow receiveShadow>
          <coneGeometry args={[1, 2, 5]} />
          <meshStandardMaterial map={stoneTexture} roughness={0.95} flatShading />
        </mesh>
      </group>

      {/* Renderização da Floresta Densa */}
      {forestData.map((data, i) => {
        const [x, y, z, type, scale] = data
        const key = `${x}-${z}-${i}`
        if (type === 1) {
          return <PineTreeTall key={key} position={[x, y, z]} scale={scale} />
        } else if (type === 2) {
          return <RoundTree key={key} position={[x, y, z]} scale={scale} />
        } else {
          return <PineTreeClassic key={key} position={[x, y, z]} scale={scale} />
        }
      })}

      <Campfire />

      <FireSparks />

      <Fireflies />

      <Birds />

      {/* Solo florestal plano com ref */}
      <mesh ref={groundRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.9, 0]} receiveShadow>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial map={groundTexture} roughness={0.98} />
      </mesh>
    </>
  )
}

export default function ThreeBackground() {
  const { theme } = useTheme()

  if (theme === 'high-contrast') {
    return (
      <div className="fixed inset-0 -z-10 h-screen w-screen bg-black overflow-hidden pointer-events-none" />
    )
  }

  return (
    <div className="fixed inset-0 -z-10 h-screen w-screen overflow-hidden pointer-events-none transition-colors duration-500">
      <Canvas
        camera={{ position: [0, 0, 3.5], fov: 60 }}
        gl={{ antialias: true, alpha: false }}
        shadows
      >
        <Scene />

        {theme === 'dark' && (
          <Stars
            radius={60}
            depth={30}
            count={600}
            factor={3}
            saturation={0.5}
            fade
            speed={1.0}
          />
        )}
      </Canvas>
    </div>
  )
}
