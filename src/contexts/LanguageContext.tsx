/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect } from 'react'
import { translations } from '../locales/translations'
import type { Language } from '../locales/translations'

interface LanguageContextProps {
  language: Language
  setLanguage: (lang: Language) => void
  t: (keyPath: string) => string
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined)

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Inicializa o idioma a partir do localStorage ou padrão pt-BR ('pt')
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('portfolio-language') as Language
    return saved && translations[saved] ? saved : 'pt'
  })

  // Salva no localStorage quando muda
  useEffect(() => {
    localStorage.setItem('portfolio-language', language)
  }, [language])

  const setLanguage = (lang: Language) => {
    if (translations[lang]) {
      setLanguageState(lang)
    }
  }

  // Função de tradução que resolve chaves baseadas em caminhos pontuados (ex: 'hero.titleLine1')
  const t = (keyPath: string): string => {
    const keys = keyPath.split('.')
    let current: unknown = translations[language]

    for (const key of keys) {
      if (current && typeof current === 'object' && key in current) {
        current = (current as Record<string, unknown>)[key]
      } else {
        // Fallback para inglês se a chave não existir no idioma atual
        let fallback: unknown = translations['en']
        for (const fKey of keys) {
          if (fallback && typeof fallback === 'object' && fKey in fallback) {
            fallback = (fallback as Record<string, unknown>)[fKey]
          } else {
            return keyPath // Retorna o próprio caminho como fallback final
          }
        }
        return typeof fallback === 'string' ? fallback : keyPath
      }
    }

    return typeof current === 'string' ? current : keyPath
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage deve ser usado dentro de um LanguageProvider')
  }
  return context
}
