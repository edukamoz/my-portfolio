import React, { useRef } from 'react'
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
}

export default function GlassCard({ children, className = '' }: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  // Motion values para controlar a posição do mouse relativa ao centro do card
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  // Configurações de mola para suavizar as rotações
  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 }
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), springConfig)
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), springConfig)

  // Efeito de brilho reflexivo (Glare effect)
  const glareX = useSpring(useTransform(x, [-0.5, 0.5], ['0%', '100%']), springConfig)
  const glareY = useSpring(useTransform(y, [-0.5, 0.5], ['0%', '100%']), springConfig)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    
    // Calcula a posição do mouse relativa ao centro do card (-0.5 a 0.5)
    const relativeX = (e.clientX - rect.left) / rect.width - 0.5
    const relativeY = (e.clientY - rect.top) / rect.height - 0.5

    x.set(relativeX)
    y.set(relativeY)
  }

  const handleMouseLeave = () => {
    // Retorna o card à posição original quando o mouse sai
    x.set(0)
    y.set(0)
  }

  return (
    <div
      style={{ perspective: 1000 }}
      className="w-full"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`glass-card relative rounded-2xl p-6 md:p-8 overflow-hidden group ${className}`}
      >
        {/* Brilho reflexivo móvel no fundo (glare) */}
        <motion.div
          style={{
            background: 'radial-gradient(circle 120px at var(--glare-x) var(--glare-y), rgba(255, 255, 255, 0.12), transparent)',
            // Injeta as variáveis de estilo dinâmicas no elemento do DOM
            // @ts-ignore
            '--glare-x': glareX,
            // @ts-ignore
            '--glare-y': glareY,
          }}
          className="absolute inset-0 pointer-events-none z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        {/* Efeito de borda gradiente que acende no hover */}
        <div className="absolute inset-0 border border-transparent group-hover:border-purple-500/30 rounded-2xl transition-all duration-300 pointer-events-none -z-10" />

        {/* Conteúdo com efeito parallax 3D (afastado do fundo do card) */}
        <div style={{ transform: 'translateZ(20px)' }} className="relative z-20">
          {children}
        </div>
      </motion.div>
    </div>
  )
}
