/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect } from 'react'

export type Theme = 'dark' | 'light' | 'high-contrast'

interface ThemeContextProps {
  theme: Theme
  setTheme: (theme: Theme) => void
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined)

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>(() => {
    const saved = localStorage.getItem('portfolio-theme') as Theme
    return saved === 'light' || saved === 'dark' || saved === 'high-contrast' ? saved : 'dark'
  })

  useEffect(() => {
    // Persiste a escolha do usuário
    localStorage.setItem('portfolio-theme', theme)

    // Atualiza as classes no elemento raiz html
    const root = document.documentElement
    root.classList.remove('light', 'dark', 'high-contrast')
    root.classList.add(theme)

    // Ajusta o esquema de cores global do navegador
    if (theme === 'light') {
      root.style.colorScheme = 'light'
    } else {
      root.style.colorScheme = 'dark'
    }
  }, [theme])

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme)
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme deve ser usado dentro de um ThemeProvider')
  }
  return context
}
