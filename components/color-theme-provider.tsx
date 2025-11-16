'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'

type ColorTheme = 'green' | 'blue' | 'purple' | 'orange'

const ColorThemeContext = createContext<{
  colorTheme: ColorTheme
  setColorTheme: (t: ColorTheme) => void
} | null>(null)

export function ColorThemeProvider({ children }: { children: React.ReactNode }) {
  const [colorTheme, setColorThemeState] = useState<ColorTheme>('green')

  useEffect(() => {
    try {
      const stored = localStorage.getItem('color-theme') as ColorTheme | null
      if (stored) setColorThemeState(stored)
    } catch (e) {
      // ignore
    }
  }, [])

  // Apply CSS variable overrides when theme changes
  useEffect(() => {
    const root = document.documentElement

    const themes: Record<ColorTheme, Record<string, string>> = {
      green: {
        '--primary': '#16a34a',
        '--primary-foreground': '#ffffff',
        '--accent': '#16a34a',
        '--accent-foreground': '#ffffff',
        '--secondary': '#bbf7d0',
        '--secondary-foreground': '#065f46',
        '--muted': '#ecfccb',
        '--muted-foreground': '#4b5563',
        '--border': '#d1fae5',
        '--sidebar-primary': '#16a34a',
        '--sidebar-primary-foreground': '#ffffff',
      },
      blue: {
        '--primary': '#0ea5e9',
        '--primary-foreground': '#ffffff',
        '--accent': '#0ea5e9',
        '--accent-foreground': '#ffffff',
        '--secondary': '#bfdbfe',
        '--secondary-foreground': '#0f172a',
        '--muted': '#e0f2fe',
        '--muted-foreground': '#0f172a',
        '--border': '#bae6fd',
        '--sidebar-primary': '#0ea5e9',
        '--sidebar-primary-foreground': '#ffffff',
      },
      purple: {
        '--primary': '#7c3aed',
        '--primary-foreground': '#ffffff',
        '--accent': '#7c3aed',
        '--accent-foreground': '#ffffff',
        '--secondary': '#e9d5ff',
        '--secondary-foreground': '#4c1d95',
        '--muted': '#f3e8ff',
        '--muted-foreground': '#4c1d95',
        '--border': '#e9d5ff',
        '--sidebar-primary': '#7c3aed',
        '--sidebar-primary-foreground': '#ffffff',
      },
      orange: {
        '--primary': '#f97316',
        '--primary-foreground': '#000000',
        '--accent': '#f97316',
        '--accent-foreground': '#000000',
        '--secondary': '#ffedd5',
        '--secondary-foreground': '#7c2d12',
        '--muted': '#fff7ed',
        '--muted-foreground': '#7c2d12',
        '--border': '#fed7aa',
        '--sidebar-primary': '#f97316',
        '--sidebar-primary-foreground': '#000000',
      },
    }

    const map = themes[colorTheme] || themes.green
    Object.entries(map).forEach(([k, v]) => root.style.setProperty(k, v))

    try {
      localStorage.setItem('color-theme', colorTheme)
    } catch (e) {
      // ignore
    }
  }, [colorTheme])

  const setColorTheme = (t: ColorTheme) => setColorThemeState(t)

  return (
    <ColorThemeContext.Provider value={{ colorTheme, setColorTheme }}>
      {children}
    </ColorThemeContext.Provider>
  )
}

export function useColorTheme() {
  const ctx = useContext(ColorThemeContext)
  if (!ctx) throw new Error('useColorTheme must be used inside ColorThemeProvider')
  return ctx
}

export type { ColorTheme }
