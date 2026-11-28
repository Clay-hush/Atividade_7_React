import { createContext, useEffect, useMemo, useState } from 'react'

export const ThemeContext = createContext(null)

function readSavedTheme() {
  try {
    const savedTheme = window.localStorage.getItem('nexo-theme')
    return savedTheme === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(readSavedTheme)

  useEffect(() => {
    try {
      window.localStorage.setItem('nexo-theme', theme)
    } catch {
      // O app continua utilizável mesmo quando o navegador bloqueia o armazenamento local.
    }
  }, [theme])

  const value = useMemo(() => ({
    theme,
    toggleTheme: () => setTheme(current => current === 'light' ? 'dark' : 'light'),
  }), [theme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
