import { motion } from 'framer-motion'
import { Smartphone, Layout, Database, Wrench } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'

interface SkillCategory {
  titleKey: string
  icon: React.ReactNode
  skills: string[]
}

export default function Skills() {
  const { t } = useLanguage()

  const categories: SkillCategory[] = [
    {
      titleKey: 'skills.c1',
      icon: <Smartphone className="w-5 h-5 text-purple-400" />,
      skills: ['React Native', 'Expo', 'TypeScript', 'Android & iOS', 'PWA']
    },
    {
      titleKey: 'skills.c2',
      icon: <Layout className="w-5 h-5 text-fuchsia-400" />,
      skills: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Three.js / R3F']
    },
    {
      titleKey: 'skills.c3',
      icon: <Database className="w-5 h-5 text-pink-400" />,
      skills: ['Node.js', 'Express', 'NestJS', 'Prisma', 'PostgreSQL', 'MongoDB', 'Python']
    },
    {
      titleKey: 'skills.c4',
      icon: <Wrench className="w-5 h-5 text-blue-400" />,
      skills: ['Docker', 'GitHub Actions (CI/CD)', 'Git', 'Jest', 'Cloud (Azure, GCP)']
    }
  ]

  return (
    <section id="habilidades" className="max-w-6xl w-full mx-auto px-6 py-24 relative z-10">
      
      {/* Cabeçalho da Seção */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
        <div>
          <h2 className="text-sm font-semibold tracking-wider text-purple-400 uppercase mb-2">
            {t('skills.subtitle')}
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold text-[var(--heading-color)] tracking-tight">
            {t('skills.title')}
          </h3>
        </div>
        <p className="text-zinc-400 max-w-md font-light text-sm md:text-base leading-relaxed">
          {t('skills.desc')}
        </p>
      </div>

      {/* Grid de Habilidades com Efeito Glass */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {categories.map((category, index) => (
          <motion.div
            key={category.titleKey}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="p-6 md:p-8 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-lg hover:bg-white/[0.04] hover:border-purple-500/20 transition-all duration-300 group"
          >
            {/* Cabeçalho do Card */}
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-white/[0.04] group-hover:bg-purple-500/10 transition-colors">
                {category.icon}
              </div>
              <h4 className="font-semibold text-[var(--heading-color)] group-hover:text-purple-400 transition-colors">
                {t(category.titleKey)}
              </h4>
            </div>

            {/* Lista de tags de tecnologias */}
            <ul className="flex flex-col gap-3">
              {category.skills.map((skill) => (
                <li
                  key={skill}
                  className="flex items-center gap-2 text-zinc-400 text-sm font-light hover:text-[var(--heading-color)] transition-colors py-0.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500/40 group-hover:bg-purple-500/80 transition-colors" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
