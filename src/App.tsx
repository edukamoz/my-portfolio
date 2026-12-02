import { lazy, Suspense } from 'react'
import { motion, useScroll } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import BackToTop from './components/BackToTop'
import { LanguageProvider } from './contexts/LanguageContext'
import { ThemeProvider } from './contexts/ThemeContext'

// Cena 3D carregada sob demanda: o conteúdo aparece antes do Three.js
const ThreeBackground = lazy(() => import('./components/ThreeBackground'))

function AppContent() {
  // Captura o progresso da rolagem vertical global do navegador
  const { scrollYProgress } = useScroll()

  return (
    <div className="relative min-h-screen text-zinc-100 selection:bg-purple-500/30 selection:text-white transition-colors duration-300">
      {/* Canvas 3D e Partículas de Fundo (Fixados na Tela) */}
      <Suspense fallback={null}>
        <ThreeBackground />
      </Suspense>

      {/* Menu Superior Flutuante */}
      <Navbar />

      {/* Barra de Progresso Horizontal de Leitura no Topo */}
      <motion.div 
        style={{ scaleX: scrollYProgress }} 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 origin-left z-50"
      />

      {/* Conteúdo Principal Vertical */}
      <main className="relative z-10 w-full px-4 overflow-x-hidden max-w-6xl mx-auto">
        {/* Seção Inicial (Sobre) */}
        <Hero />

        {/* Seção de Projetos */}
        <Projects />

        {/* Seção de Habilidades */}
        <Skills />

        {/* Seção de Contato e Rodapé */}
        <Contact />
      </main>

      {/* Botão de retorno ao topo com a11y (exclusivo para mobile & desktop ao rolar) */}
      <BackToTop />
    </div>
  )
}

function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </LanguageProvider>
  )
}

export default App
