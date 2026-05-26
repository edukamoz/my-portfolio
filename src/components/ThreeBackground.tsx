import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import * as THREE from 'three'
import { useTheme } from '../contexts/ThemeContext'

// Árvore Low-Poly (Tronco + Copa de Cones)
function Tree({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* Tronco marrom */}
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.08, 0.12, 0.8, 8]} />
        <meshStandardMaterial color="#5c4033" roughness={0.9} />
      </mesh>
      {/* Copa da árvore em cones (baixo polígono) */}
      <mesh position={[0, 1.0, 0]}>
        <coneGeometry args={[0.4, 0.8, 6]} />
        <meshStandardMaterial color="#14532d" roughness={0.8} flatShading />
      </mesh>
      <mesh position={[0, 1.4, 0]}>
        <coneGeometry args={[0.3, 0.6, 6]} />
        <meshStandardMaterial color="#15803d" roughness={0.8} flatShading />
      </mesh>
    </group>
  )
}

// Fogueira no meio da floresta (Troncos)
function Campfire() {
  return (
    <group position={[0, -0.9, 1.2]} scale={[0.8, 0.8, 0.8]}>
      {/* Troncos cruzados */}
      <mesh rotation={[0.4, 0.5, 0.8]} position={[-0.1, 0, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.4, 8]} />
        <meshStandardMaterial color="#3b2314" roughness={0.9} />
      </mesh>
      <mesh rotation={[0.4, -0.8, -0.6]} position={[0.1, 0, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.4, 8]} />
        <meshStandardMaterial color="#3b2314" roughness={0.9} />
      </mesh>
      <mesh rotation={[-0.3, 0.2, 1.2]} position={[0, 0, -0.05]}>
        <cylinderGeometry args={[0.04, 0.04, 0.4, 8]} />
        <meshStandardMaterial color="#3b2314" roughness={0.9} />
      </mesh>
    </group>
  )
}

// Faíscas que sobem da fogueira (exclusivo para a noite)
function FireSparks({ count = 12, transitionVal }: { count?: number; transitionVal: number }) {
  const meshRef = useRef<THREE.Group>(null)

  const sparks = useMemo(() => {
    const temp = []
    for (let i = 0; i < count; i++) {
      temp.push({
        speed: 0.8 + Math.random() * 0.8,
        angleOffset: Math.random() * Math.PI * 2,
        radius: 0.05 + Math.random() * 0.15,
        yStart: -0.9 + Math.random() * 0.5,
      })
    }
    return temp
  }, [count])

  const dummy = new THREE.Object3D()

  useFrame((state) => {
    if (!meshRef.current) return
    const time = state.clock.getElapsedTime()

    meshRef.current.children.forEach((child, i) => {
      const spark = sparks[i]
      // Simula a subida vertical contínua
      let y = spark.yStart + (time * spark.speed) % 1.5
      // Adiciona espiral horizontal
      const angle = time * 3 + spark.angleOffset
      const r = spark.radius * (1 - (y + 0.9) / 1.5) // Encolhe o raio ao subir
      const x = Math.sin(angle) * r
      const z = Math.cos(angle) * r

      dummy.position.set(x, y, 1.2 + z)
      
      // Oculta gradualmente de dia ou ao atingir o topo da trajetória
      const lifeProgress = (y - spark.yStart) / 1.5
      const scale = (1 - lifeProgress) * (1 - transitionVal) * 0.03
      dummy.scale.set(scale, scale, scale)

      dummy.updateMatrix()
      child.applyMatrix4(dummy.matrix)
      // Reinicia a matriz do filho para a nova atualização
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

// Vagalumes flutuando ao redor da fogueira e das árvores (tema escuro)
function Fireflies({ count = 20, transitionVal }: { count?: number; transitionVal: number }) {
  const groupRef = useRef<THREE.Group>(null)

  const flies = useMemo(() => {
    const temp = []
    for (let i = 0; i < count; i++) {
      temp.push({
        x: (Math.random() - 0.5) * 6,
        y: -0.8 + Math.random() * 1.5,
        z: Math.random() * 2,
        speedX: 0.2 + Math.random() * 0.3,
        speedY: 0.1 + Math.random() * 0.3,
        speedZ: 0.15 + Math.random() * 0.2,
        offset: Math.random() * Math.PI * 2,
      })
    }
    return temp
  }, [count])

  useFrame((state) => {
    if (!groupRef.current) return
    const time = state.clock.getElapsedTime()

    groupRef.current.children.forEach((child, i) => {
      const fly = flies[i]
      
      // Movimento senoidal 3D
      const x = fly.x + Math.sin(time * fly.speedX + fly.offset) * 0.4
      const y = fly.y + Math.cos(time * fly.speedY + fly.offset) * 0.3
      const z = fly.z + Math.sin(time * fly.speedZ + fly.offset) * 0.4

      child.position.set(x, y, z)

      // Brilho pulsante e ocultamento completo de dia
      const pulse = 0.5 + Math.sin(time * 6 + fly.offset) * 0.5
      const scale = pulse * (1 - transitionVal) * 0.04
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

// Pássaros voando em órbitas elípticas (tema claro)
function Birds({ count = 5, transitionVal }: { count?: number; transitionVal: number }) {
  const groupRef = useRef<THREE.Group>(null)

  const birds = useMemo(() => {
    const temp = []
    for (let i = 0; i < count; i++) {
      temp.push({
        radiusX: 4 + Math.random() * 2,
        radiusZ: 2 + Math.random() * 1.5,
        speed: 0.8 + Math.random() * 0.6,
        y: 1.5 + Math.random() * 1.0,
        offset: Math.random() * Math.PI * 2,
        scale: 0.08 + Math.random() * 0.05,
      })
    }
    return temp
  }, [count])

  useFrame((state) => {
    if (!groupRef.current) return
    const time = state.clock.getElapsedTime()

    groupRef.current.children.forEach((child, i) => {
      const bird = birds[i]
      const angle = time * bird.speed + bird.offset

      // Órbita elíptica no plano X-Z
      const x = Math.sin(angle) * bird.radiusX
      const z = Math.cos(angle) * bird.radiusZ - 1 // Afasta da câmera
      const y = bird.y + Math.sin(angle * 2) * 0.2 // Leve oscilação de altitude

      child.position.set(x, y, z)

      // Rotação para apontar na direção do vôo
      child.rotation.y = angle + Math.PI / 2

      // Batimento de asas (oscilação na escala Y ou rotação das sub-partes se existissem, faremos oscilação de escala rápida)
      const wingFlap = 0.6 + Math.sin(time * 15 + bird.offset) * 0.4
      const scale = bird.scale * transitionVal // Invisível à noite
      
      child.scale.set(scale, scale * wingFlap, scale)
    })
  })

  return (
    <group ref={groupRef}>
      {birds.map((_, i) => (
        <group key={i}>
          {/* Corpo do pássaro simplificado (baixo polígono) */}
          <mesh>
            <coneGeometry args={[0.3, 1, 4]} />
            <meshStandardMaterial color="#3f3f46" roughness={0.7} flatShading />
          </mesh>
        </group>
      ))}
    </group>
  )
}

// Cenário completo da Floresta/Montanha com Transição Suave
function Scene() {
  const { theme } = useTheme()
  const skyColorRef = useRef(new THREE.Color('#030712'))
  const groundColorRef = useRef(new THREE.Color('#0b1329'))
  const mountainColorRef = useRef(new THREE.Color('#1e293b'))
  
  // Ref para valor de transição (0 = noite, 1 = dia)
  const transitionRef = useRef(0)
  
  // Luzes
  const ambientLightRef = useRef<THREE.AmbientLight>(null)
  const dirLightRef = useRef<THREE.DirectionalLight>(null)
  const fireLightRef = useRef<THREE.PointLight>(null)

  useFrame((state) => {
    const target = theme === 'light' ? 1 : 0
    // Interpolação suave do estado dia/noite (lerp)
    transitionRef.current = THREE.MathUtils.lerp(transitionRef.current, target, 0.04)
    const t = transitionRef.current

    // 1. Interpolação de cores (céu, solo, montanhas)
    skyColorRef.current.lerpColors(
      new THREE.Color('#030712'), // Noite
      new THREE.Color('#bae6fd'), // Dia
      t
    )
    groundColorRef.current.lerpColors(
      new THREE.Color('#0a1122'), // Solo Noite (azul escuro)
      new THREE.Color('#15803d'), // Solo Dia (verde floresta)
      t
    )
    mountainColorRef.current.lerpColors(
      new THREE.Color('#0f172a'), // Montanha Noite (cinza azulado escuro)
      new THREE.Color('#a1a1aa'), // Montanha Dia (cinza claro)
      t
    )

    // 2. Interpolação das luzes
    if (ambientLightRef.current) {
      ambientLightRef.current.intensity = THREE.MathUtils.lerp(0.15, 0.7, t)
      ambientLightRef.current.color.lerpColors(
        new THREE.Color('#38bdf8'), // Noite (luz da lua azulada)
        new THREE.Color('#ffffff'), // Dia (luz do sol branca)
        t
      )
    }

    if (dirLightRef.current) {
      dirLightRef.current.intensity = THREE.MathUtils.lerp(0.3, 1.8, t)
      dirLightRef.current.color.lerpColors(
        new THREE.Color('#60a5fa'),
        new THREE.Color('#fef08a'), // Sol amarelado
        t
      )
      // Ajusta posição do sol/lua
      dirLightRef.current.position.set(
        THREE.MathUtils.lerp(5, 10, t),
        THREE.MathUtils.lerp(3, 10, t),
        THREE.MathUtils.lerp(-5, 2, t)
      )
    }

    if (fireLightRef.current) {
      // Simula tremor do fogo oscilando a intensidade à noite
      const flicker = (1 - t) * (Math.sin(state.clock.getElapsedTime() * 12) * 0.4 + 2.4)
      fireLightRef.current.intensity = flicker
    }

    // Altera a cor de fundo do Canvas e a Fog diretamente no renderer
    state.scene.background = skyColorRef.current
    if (state.scene.fog) {
      state.scene.fog.color = skyColorRef.current
    }
  })

  // Árvores fixas
  const treePositions: [number, number, number][] = [
    [-2.2, -0.9, 0.5],
    [-1.7, -0.9, -0.2],
    [-2.8, -0.9, -1.0],
    [-1.1, -0.9, 0.8],
    [1.8, -0.9, 0.4],
    [2.3, -0.9, -0.3],
    [1.3, -0.9, 0.8],
    [2.9, -0.9, -0.8],
    [-0.8, -0.9, -1.2],
    [0.9, -0.9, -1.0],
  ]

  return (
    <>
      {/* Luzes Dinâmicas */}
      <ambientLight ref={ambientLightRef} />
      <directionalLight ref={dirLightRef} castShadow />
      
      {/* Luz quente da Fogueira (amarela/laranja), concentrada perto do chão */}
      <pointLight ref={fireLightRef} position={[0, -0.7, 1.2]} color="#f97316" distance={4} />

      {/* Névoa do horizonte para profundidade e degradê */}
      <fog attach="fog" args={['#030712', 4, 15]} />

      {/* Montanhas ao fundo */}
      <group position={[0, 0, -3]}>
        <mesh position={[-3, -0.5, -2]} scale={[2.5, 3, 2.5]} rotation={[0, 0.4, 0]}>
          <coneGeometry args={[1, 2, 4]} />
          <meshStandardMaterial color={mountainColorRef.current} roughness={0.9} flatShading />
        </mesh>
        <mesh position={[3.2, -0.5, -2.5]} scale={[3, 3.5, 3]} rotation={[0, -0.2, 0]}>
          <coneGeometry args={[1, 2, 4]} />
          <meshStandardMaterial color={mountainColorRef.current} roughness={0.9} flatShading />
        </mesh>
        <mesh position={[0.2, -0.8, -3.5]} scale={[4, 4.5, 4]} rotation={[0, 0.1, 0]}>
          <coneGeometry args={[1, 2, 4]} />
          <meshStandardMaterial color={mountainColorRef.current} roughness={0.9} flatShading />
        </mesh>
      </group>

      {/* Árvores da floresta */}
      {treePositions.map((pos, i) => (
        <Tree key={i} position={pos} scale={0.7 + (i % 3) * 0.15} />
      ))}

      {/* Fogueira (física dos troncos) */}
      <Campfire />

      {/* Faíscas subindo do fogo */}
      <FireSparks transitionVal={transitionRef.current} />

      {/* Vagalumes orbitando (noite) */}
      <Fireflies transitionVal={transitionRef.current} />

      {/* Pássaros voando no céu (dia) */}
      <Birds transitionVal={transitionRef.current} />

      {/* Solo florestal */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.9, 0]}>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color={groundColorRef.current} roughness={0.95} />
      </mesh>
    </>
  )
}

export default function ThreeBackground() {
  const { theme } = useTheme()

  // Desativa os efeitos interativos pesados no Alto Contraste para acessibilidade cognitiva
  if (theme === 'high-contrast') {
    return (
      <div className="fixed inset-0 -z-10 h-screen w-screen bg-black overflow-hidden pointer-events-none" />
    )
  }

  return (
    <div className="fixed inset-0 -z-10 h-screen w-screen overflow-hidden pointer-events-none transition-colors duration-500">
      <Canvas
        camera={{ position: [0, 0, 3.5], fov: 65 }}
        gl={{ antialias: true, alpha: false }}
      >
        <Scene />

        {/* Estrelas piscando de noite (completamente ocultas de dia) */}
        {theme === 'dark' && (
          <Stars
            radius={80}
            depth={40}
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
