import { motion } from 'framer-motion'
import { Mail, MessageSquare, ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'

export default function Contact() {
  const { t } = useLanguage()

  return (
    <section id="contato" className="max-w-5xl w-full mx-auto px-6 py-24 relative z-10">
      
      {/* Container de Chamada de Ação em Glassmorphism Gigante */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full rounded-3xl border border-white/5 bg-gradient-to-b from-white/[0.04] to-transparent p-8 md:p-16 text-center backdrop-blur-2xl relative overflow-hidden group"
      >
        {/* Glow de fundo no Hover */}
        <div className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-gradient-to-tr from-purple-500/0 via-purple-500/0 to-purple-500/5 rounded-full pointer-events-none group-hover:scale-110 transition-transform duration-1000" />
        
        <h2 className="text-sm font-semibold tracking-wider text-purple-400 uppercase mb-4">
          {t('contact.subtitle')}
        </h2>
        <h3 className="text-3xl md:text-6xl font-bold text-[var(--heading-color)] tracking-tight mb-6">
          {t('contact.title')}
        </h3>
        <p className="text-zinc-400 max-w-xl mx-auto font-light leading-relaxed mb-10 text-sm md:text-base">
          {t('contact.desc')}
        </p>

        {/* Ações de Contato */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="mailto:eduardo@email.com"
            className="flex items-center gap-2.5 px-8 py-4 rounded-full bg-purple-600 hover:bg-purple-500 text-white font-semibold transition-colors shadow-lg shadow-purple-900/20"
          >
            <Mail className="w-4 h-4" />
            <span>{t('contact.btnEmail')}</span>
          </a>
          <a
            href="https://wa.me/55000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-8 py-4 rounded-full border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-[var(--heading-color)] font-semibold transition-all"
          >
            <MessageSquare className="w-4 h-4" />
            <span>{t('contact.btnWhatsapp')}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </motion.div>

      {/* Rodapé do Portfólio */}
      <footer className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-zinc-500">
        <div>
          <span>© {new Date().getFullYear()} Eduardo. {t('contact.copyright')}</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-[var(--heading-color)] transition-colors">{t('contact.top')}</a>
          <span>•</span>
          <span>{t('contact.builtWith')}</span>
        </div>
      </footer>
    </section>
  )
}
