import { useRef } from 'react'
import { motion } from 'framer-motion'
import { FolderGit2, ExternalLink, Star, Code2, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react'
import GlassCard from './GlassCard'
import { useLanguage } from '../contexts/LanguageContext'
import { useGithubRepos } from '../hooks/useGithubRepos'
import type { GithubRepo } from '../hooks/useGithubRepos'

export default function Projects() {
  const { t } = useLanguage()
  const { repos, loading, error } = useGithubRepos('edukamoz')
  const scrollRef = useRef<HTMLDivElement>(null)

  // Projetos locais de fallback caso a API do GitHub falhe ou bata no rate limit
  const fallbackProjects: GithubRepo[] = [
    {
      id: 1,
      name: t('projects.p1Title'),
      description: t('projects.p1Desc'),
      stars: 24,
      language: 'TypeScript',
      htmlUrl: 'https://github.com',
      homepage: 'https://example.com',
      topics: ['React', 'Web3', 'Analytics']
    },
    {
      id: 2,
      name: t('projects.p2Title'),
      description: t('projects.p2Desc'),
      stars: 42,
      language: 'TypeScript',
      htmlUrl: 'https://github.com',
      homepage: 'https://example.com',
      topics: ['R3F', 'WebGL', 'ThreeJS']
    },
    {
      id: 3,
      name: t('projects.p3Title'),
      description: t('projects.p3Desc'),
      stars: 18,
      language: 'TypeScript',
      htmlUrl: 'https://github.com',
      homepage: 'https://example.com',
      topics: ['Design System', 'a11y', 'React']
    }
  ]

  // Decide quais dados exibir (GitHub real ou Fallback local)
  const displayProjects = error || repos.length === 0 ? fallbackProjects : repos

  // Função de rolagem horizontal assistida para mouses convencionais
  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft } = scrollRef.current
      const scrollAmount = 360 + 24 // Largura do card (360) + gap (24)
      const targetScroll = direction === 'left' 
        ? scrollLeft - scrollAmount 
        : scrollLeft + scrollAmount
      
      scrollRef.current.scrollTo({
        left: targetScroll,
        behavior: 'smooth'
      })
    }
  }

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }
    }
  }

  return (
    <section id="projetos" className="max-w-6xl w-full mx-auto px-6 py-24 relative z-10 overflow-hidden">
      
      {/* Cabeçalho da Seção */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 flex-shrink-0">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <h2 className="text-sm font-semibold tracking-wider text-purple-400 uppercase">
              {t('projects.subtitle')}
            </h2>
            {error && (
              <span className="flex items-center gap-1 text-[10px] text-amber-500 font-mono bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full" title={error}>
                <AlertCircle className="w-3 h-3" />
                Fallback Ativado
              </span>
            )}
          </div>
          <h3 className="text-3xl md:text-5xl font-bold text-[var(--heading-color)] tracking-tight">
            {t('projects.title')}
          </h3>
        </div>
        
        {/* Controles de Navegação Lateral (Seta) */}
        <div className="flex items-center gap-2.5 md:ml-auto">
          <button
            onClick={() => scroll('left')}
            className="p-2.5 rounded-xl glass-panel border border-white/10 hover:border-purple-500/30 text-white cursor-pointer hover:bg-white/5 transition-colors focus:ring-2 focus:ring-purple-500/50 flex items-center justify-center"
            aria-label="Visualizar projetos anteriores"
            title="Projetos Anteriores"
          >
            <ChevronLeft className="w-4 h-4 text-[var(--heading-color)]" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="p-2.5 rounded-xl glass-panel border border-white/10 hover:border-purple-500/30 text-white cursor-pointer hover:bg-white/5 transition-colors focus:ring-2 focus:ring-purple-500/50 flex items-center justify-center"
            aria-label="Visualizar próximos projetos"
            title="Próximos Projetos"
          >
            <ChevronRight className="w-4 h-4 text-[var(--heading-color)]" />
          </button>
        </div>
      </div>

      {/* Exibição em Esqueleto para Estado de Loading */}
      {loading ? (
        <div className="flex flex-row gap-6 w-full py-4 overflow-x-auto no-scrollbar">
          {[1, 2, 3].map((n) => (
            <div key={n} className="w-[320px] md:w-[360px] h-[340px] rounded-2xl border border-white/5 bg-white/[0.01] p-8 flex-shrink-0 animate-pulse flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-white/5 mb-6" />
                <div className="h-6 bg-white/5 rounded w-3/4 mb-4" />
                <div className="h-4 bg-white/5 rounded w-full mb-2" />
                <div className="h-4 bg-white/5 rounded w-5/6 mb-2" />
              </div>
              <div className="flex gap-2">
                <div className="h-5 bg-white/5 rounded w-16" />
                <div className="h-5 bg-white/5 rounded w-16" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Galeria de Projetos com Rolagem Horizontal Assistida */
        <motion.div
          ref={scrollRef}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="flex flex-row gap-6 w-full py-4 overflow-x-auto no-scrollbar scroll-smooth flex-shrink-0"
        >
          {displayProjects.map((project) => (
            <motion.div 
              key={project.id} 
              variants={cardVariants}
              className="w-[320px] md:w-[360px] flex-shrink-0"
            >
              <GlassCard className="h-[360px] flex flex-col justify-between">
                <div>
                  {/* Cabeçalho do Card com Ícone e Estrelas */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                      <FolderGit2 className="w-5 h-5" />
                    </div>
                    {project.stars > 0 && (
                      <div className="flex items-center gap-1 text-xs text-amber-400 font-mono">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <span>{project.stars}</span>
                      </div>
                    )}
                  </div>

                  {/* Nome do Repositório */}
                  <h4 className="text-lg font-semibold text-[var(--heading-color)] mb-2.5 truncate group-hover:text-purple-400 transition-colors">
                    {project.name}
                  </h4>

                  {/* Descrição */}
                  <p className="text-zinc-400 text-xs md:text-sm font-light leading-relaxed mb-4 line-clamp-4">
                    {project.description || 'Nenhuma descrição fornecida pelo repositório.'}
                  </p>
                </div>

                <div>
                  {/* Tags de Tecnologias / Tópicos */}
                  <div className="flex flex-wrap gap-1.5 mb-5 overflow-hidden max-h-[50px]">
                    {project.topics.length > 0 ? (
                      project.topics.slice(0, 3).map((topic) => (
                        <span
                          key={topic}
                          className="px-2 py-0.5 rounded bg-zinc-800/40 border border-zinc-700/30 text-zinc-400 text-[10px] font-mono capitalize"
                        >
                          {topic}
                        </span>
                      ))
                    ) : project.language ? (
                      <span className="px-2 py-0.5 rounded bg-zinc-800/40 border border-zinc-700/30 text-zinc-400 text-[10px] font-mono">
                        {project.language}
                      </span>
                    ) : null}
                  </div>

                  {/* Links do Repositório e Deploy */}
                  <div className="flex items-center gap-4 text-xs font-semibold text-[var(--heading-color)] pt-2 border-t border-white/5">
                    <a
                      href={project.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 hover:text-purple-400 transition-colors"
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      <span>{t('projects.code')}</span>
                    </a>
                    {project.homepage && (
                      <a
                        href={project.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 hover:text-purple-400 transition-colors ml-auto"
                      >
                        <span>{t('projects.deploy')}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      )}
    </section>
  )
}
