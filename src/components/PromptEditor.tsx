import React, { useEffect, useState } from 'react'
import { Button } from './Button'
import { useApp } from '../context/AppContext'
import { FiTrash2 } from 'react-icons/fi'

export const PromptEditor: React.FC<{ onSend: (prompt: string) => void }> = ({ onSend }) => {
  const { templates, addTemplate, deleteTemplate } = useApp()
  const [prompt, setPrompt] = useState('')
  const [name, setName] = useState('')

  useEffect(() => {
    // empty
  }, [])

  const saveTemplate = () => {
    const t = { id: Date.now().toString(), name: name || 'Untitled', prompt }
    addTemplate(t)
    setName('')
    alert('Template saved')
  }

  const loadTemplate = (t: any) => {
    setPrompt(t.prompt || '')
  }

  return (
    <div className="p-4">
      <div className="mb-3 flex gap-2">
        <div className="flex-1">
          <label className="block text-sm font-semibold mb-1">Prompt</label>
          <textarea value={prompt} onChange={e => setPrompt(e.target.value)} rows={6} className="w-full mt-2 p-2 border rounded bg-white dark:bg-gray-700" />
        </div>
      </div>

      <div className="flex gap-2 items-center mt-3">
        <input placeholder="Template name" value={name} onChange={e => setName(e.target.value)} className="p-2 border rounded flex-1 bg-white dark:bg-gray-700" />
        <Button onClick={() => onSend(prompt)}>Send</Button>
        <Button variant="ghost" onClick={saveTemplate}>Save template</Button>
      </div>

      <div className="mt-4">
        <h4 className="text-sm font-semibold mb-2">Saved templates</h4>
        <div className="grid grid-cols-1 gap-2">
          {templates.map(t => (
            <div key={t.id} className="p-2 bg-gray-100 dark:bg-gray-800 rounded flex justify-between items-center">
              <div className="flex-1" onClick={() => loadTemplate(t)}>{t.name}</div>
              <button title="Delete" onClick={() => deleteTemplate(t.id)} className="p-1"><FiTrash2 /></button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
