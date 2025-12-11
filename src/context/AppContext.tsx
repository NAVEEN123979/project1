import React, { createContext, useContext, useEffect, useState } from 'react'

type Model = { id: string; name: string }
type Template = { id: string; name: string; prompt: string }

type AppState = {
  models: Model[]
  templates: Template[]
  selectedModel: string
  setSelectedModel: (m: string) => void
  theme: 'light' | 'dark'
  toggleTheme: () => void
  addTemplate: (t: Template) => void
  deleteTemplate: (id: string) => void
}

const AppContext = createContext<AppState | undefined>(undefined)

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [models, setModels] = useState<Model[]>([])
  const [templates, setTemplates] = useState<Template[]>([])
  const [selectedModel, setSelectedModel] = useState('gpt-3.5')
  const [theme, setTheme] = useState<'light' | 'dark'>(() => (typeof window !== 'undefined' && localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'))

  useEffect(() => {
    fetch('/api/models')
      .then(r => r.json())
      .then(data => {
        setModels(data.models || [])
        setTemplates(prev => {
          const saved = typeof window !== 'undefined' ? localStorage.getItem('templates') : null
          return saved ? JSON.parse(saved) : data.templates || []
        })
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    if (theme === 'dark') document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
    if (typeof window !== 'undefined') localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    if (typeof window !== 'undefined') localStorage.setItem('templates', JSON.stringify(templates))
  }, [templates])

  const addTemplate = (t: Template) => setTemplates(ts => [t, ...ts])
  const deleteTemplate = (id: string) => setTemplates(ts => ts.filter(x => x.id !== id))

  return (
    <AppContext.Provider value={{ models, templates, selectedModel, setSelectedModel, theme, toggleTheme: () => setTheme(t => (t === 'light' ? 'dark' : 'light')), addTemplate, deleteTemplate }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp used outside provider')
  return ctx
}
