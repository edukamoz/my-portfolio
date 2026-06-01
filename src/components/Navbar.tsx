import { motion } from "framer-motion";
import {
  Accessibility,
  Languages,
  Mail,
  Moon,
  Sun,
  Terminal,
} from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { useTheme } from "../contexts/ThemeContext";
import type { Language } from "../locales/translations";

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const { theme, setTheme } = useTheme();

  const navItems = [
    { key: "sobre", label: t("nav.sobre") },
    { key: "projetos", label: t("nav.projetos") },
    { key: "habilidades", label: t("nav.habilidades") },
    { key: "contato", label: t("nav.contato") },
  ];

  // Alterna o tema de forma cíclica
  const cycleTheme = () => {
    if (theme === "dark") setTheme("light");
    else if (theme === "light") setTheme("high-contrast");
    else setTheme("dark");
  };

  // Ícone correspondente ao tema atual
  const getThemeIcon = () => {
    switch (theme) {
      case "light":
        return <Sun className="w-4 h-4 text-amber-500" />;
      case "high-contrast":
        return <Accessibility className="w-4 h-4 text-yellow-400" />;
      case "dark":
      default:
        return <Moon className="w-4 h-4 text-purple-400" />;
    }
  };

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-6 left-0 right-0 z-50 flex justify-between items-center max-w-6xl mx-auto px-4 md:px-6 py-3.5 rounded-full glass-panel border border-white/5 mx-4 md:mx-auto"
    >
      {/* Logo com estilo de terminal */}
      <a
        href="#"
        className="flex items-center gap-1.5 font-mono font-bold text-[var(--heading-color)] tracking-wide hover:text-purple-400 transition-colors"
      >
        <Terminal className="w-4.5 h-4.5 text-purple-500 animate-pulse" />
        <span>
          eduardo<span className="text-purple-500">.dev</span>
        </span>
      </a>

      {/* Links da Navbar - Desktop */}
      <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
        {navItems.map((item) => (
          <li key={item.key}>
            <a
              href={`#${item.key}`}
              className="hover:text-[var(--heading-color)] transition-colors relative group py-2"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-purple-500 transition-all duration-300 group-hover:w-full" />
            </a>
          </li>
        ))}
      </ul>

      {/* Controles de Idioma, Tema e Redes Sociais */}
      <div className="flex items-center gap-2.5 md:gap-3.5">
        {/* Seletor de Idioma Customizado e Acessível */}
        <div className="relative flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] transition-colors group">
          <Languages className="w-3.5 h-3.5 text-zinc-400" />
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as Language)}
            className="bg-transparent text-xs font-medium text-zinc-300 outline-none cursor-pointer pr-1"
            aria-label="Selecionar idioma / Select language"
          >
            <option value="pt" className="bg-zinc-950 text-white">
              PT
            </option>
            <option value="en" className="bg-zinc-950 text-white">
              EN
            </option>
            <option value="es" className="bg-zinc-950 text-white">
              ES
            </option>
            <option value="fr" className="bg-zinc-950 text-white">
              FR
            </option>
            <option value="it" className="bg-zinc-950 text-white">
              IT
            </option>
            <option value="ja" className="bg-zinc-950 text-white">
              JA
            </option>
            <option value="zh" className="bg-zinc-950 text-white">
              ZH
            </option>
          </select>
        </div>

        {/* Botão de Alteração de Tema */}
        <button
          onClick={cycleTheme}
          className="p-2 rounded-full bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] transition-all cursor-pointer flex items-center justify-center"
          title={`Tema atual: ${theme}. Clique para alterar.`}
          aria-label="Alternar tema de cores"
        >
          {getThemeIcon()}
        </button>

        {/* Separador vertical sutil */}
        <div className="w-[1px] h-5 bg-white/10 hidden sm:block" />

        {/* Links Sociais (Reduzidos no mobile para melhor encaixe) */}
        <div className="flex items-center gap-1 sm:gap-2">
          <a
            href="https://github.com/edukamoz"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-[var(--heading-color)] transition-colors p-1.5 rounded-full hover:bg-white/5"
            aria-label="GitHub"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/in/eduardo-kamo/?locale=en-US"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-[var(--heading-color)] transition-colors p-1.5 rounded-full hover:bg-white/5 hidden sm:inline-flex"
            aria-label="LinkedIn"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a
            href="mailto:eduardokamoz@gmail.com"
            className="text-zinc-400 hover:text-[var(--heading-color)] transition-colors p-1.5 rounded-full hover:bg-white/5"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
