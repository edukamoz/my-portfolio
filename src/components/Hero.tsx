import { motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'

export default function Hero() {
  const { t } = useLanguage()

  // Função segura para renderizar textos contendo trechos em negrito com "**"
  const renderFormattedText = (text: string) => {
    return text.split('**').map((part, i) => {
      return i % 2 === 1 ? (
        <strong key={i} className="font-semibold text-[var(--heading-color)]">
          {part}
        </strong>
      ) : (
        part
      )
    })
  }

  return (
    <section
      id="sobre"
      className="relative min-h-screen flex flex-col justify-center items-center text-center px-4 pt-32 pb-16 overflow-hidden"
    >
      <div className="max-w-4xl z-10 flex flex-col items-center">
        
        {/* Tag de destaque do perfil */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold tracking-wide uppercase mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          {t('hero.tag')}
        </motion.div>

        {/* Título Principal com Gradiente Animado */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-[var(--heading-color)] via-zinc-200 to-zinc-500 tracking-tight leading-none mb-6"
        >
          {t('hero.titleLine1')} <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-fuchsia-500 to-pink-500">
            {t('hero.titleLine2')}
          </span>
        </motion.h1>

        {/* Subtítulo Descritivo (i18n com formatação) */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-xl text-zinc-400 max-w-2xl font-light leading-relaxed mb-10"
        >
          {renderFormattedText(t('hero.description'))}
        </motion.p>

        {/* Ações / CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#projetos"
            className="flex items-center gap-2 px-8 py-4 rounded-full bg-[var(--heading-color)] text-[var(--bg-color)] font-semibold hover:opacity-90 transition-opacity shadow-lg"
          >
            <span>{t('hero.btnProjects')}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <a
            href="#contato"
            className="flex items-center gap-2 px-8 py-4 rounded-full border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-[var(--heading-color)] font-semibold transition-all backdrop-blur-md"
          >
            {t('hero.btnContact')}
          </a>
        </motion.div>
      </div>

      {/* Indicador de Rolagem */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 2, delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-1.5 text-zinc-500 cursor-pointer"
        onClick={() => document.getElementById('projetos')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-xs tracking-widest uppercase">{t('hero.scroll')}</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </motion.div>
    </section>
  )
}
