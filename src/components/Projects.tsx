import { motion } from 'framer-motion'
import { Smartphone, Globe, Server, ExternalLink, Code2, ArrowUpRight } from 'lucide-react'
import GlassCard from './GlassCard'
import { useLanguage } from '../contexts/LanguageContext'

type ProjectKind = 'Mobile' | 'Full Stack' | 'Back-end'

interface Project {
  name: string
  descKey: string
  kind: ProjectKind
  stack: string[]
  repo: string
  live?: string
}

// Projetos curados (reais) — o recrutador vê primeiro o que é mobile
const projects: Project[] = [
  {
    name: 'Vacina em Dia',
    descKey: 'projects.p1Desc',
    kind: 'Mobile',
    stack: ['React Native', 'Expo', 'Node.js', 'Docker'],
    repo: 'https://github.com/edukamoz/vacina-em-dia',
    live: 'https://vacina-web-338206538250.us-central1.run.app/',
  },
  {
    name: 'ViaCEP CRM Mobile',
    descKey: 'projects.p2Desc',
    kind: 'Mobile',
    stack: ['React Native', 'Expo', 'Express', 'MongoDB'],
    repo: 'https://github.com/edukamoz/fatec-project-class',
  },
  {
    name: 'ArcadeRank',
    descKey: 'projects.p3Desc',
    kind: 'Full Stack',
    stack: ['React', 'NestJS', 'Prisma', 'PostgreSQL'],
    repo: 'https://github.com/edukamoz/arcaderank-frontend',
    live: 'https://arcaderank-frontend.vercel.app',
  },
  {
    name: 'FinAPI',
    descKey: 'projects.p4Desc',
    kind: 'Back-end',
    stack: ['Node.js', 'TypeScript', 'Prisma', 'Docker'],
    repo: 'https://github.com/edukamoz/finapi',
  },
]

const kindIcon: Record<ProjectKind, React.ReactNode> = {
  Mobile: <Smartphone className="w-5 h-5" />,
  'Full Stack': <Globe className="w-5 h-5" />,
  'Back-end': <Server className="w-5 h-5" />,
}

export default function Projects() {
  const { t } = useLanguage()

  return (
    <section id="projetos" className="max-w-6xl w-full mx-auto px-6 py-24 relative z-10">
      {/* Cabeçalho da Seção */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <div>
          <h2 className="text-sm font-semibold tracking-wider text-purple-400 uppercase mb-2">
            {t('projects.subtitle')}
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold text-[var(--heading-color)] tracking-tight">
            {t('projects.title')}
          </h3>
        </div>
        <p className="text-zinc-400 max-w-md font-light text-sm md:text-base leading-relaxed">
          {t('projects.desc')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={project.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: (index % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <GlassCard className="h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                    {kindIcon[project.kind]}
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[11px] font-semibold tracking-wide uppercase">
                    {project.kind}
                  </span>
                </div>

                <h4 className="text-xl font-semibold text-[var(--heading-color)] mb-2.5">
                  {project.name}
                </h4>

                <p className="text-zinc-400 text-sm font-light leading-relaxed mb-5">
                  {t(project.descKey)}
                </p>
              </div>

              <div>
                <ul className="flex flex-wrap gap-1.5 mb-5">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="px-2 py-0.5 rounded bg-zinc-800/40 border border-zinc-700/30 text-zinc-400 text-[11px] font-mono"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center gap-4 text-xs font-semibold text-[var(--heading-color)] pt-3 border-t border-white/5">
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 hover:text-purple-400 transition-colors"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>{t('projects.code')}</span>
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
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
      </div>

      <div className="flex justify-center mt-10">
        <a
          href="https://github.com/edukamoz?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-sm text-[var(--heading-color)] font-semibold transition-all"
        >
          {t('projects.viewAll')}
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  )
}
