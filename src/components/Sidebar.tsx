import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { FiCpu, FiFileText, FiMenu, FiX } from 'react-icons/fi'

export const Sidebar: React.FC = () => {
  const { models, selectedModel, setSelectedModel, templates } = useApp()
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Mobile top-left hamburger */}
      <div className="md:hidden p-2 absolute left-2 top-2 z-50">
        <button onClick={() => setOpen(true)} className="p-2 rounded bg-white/5">
          <FiMenu />
        </button>
      </div>

      <aside className={`fixed z-40 inset-y-0 left-0 transform ${open ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static md:inset-auto transition-transform`} aria-hidden={!open}>
        <div className="w-64 p-4 border-r h-screen bg-white dark:bg-[#071827] text-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Models</h2>
            <div className="md:hidden"><button onClick={() => setOpen(false)} className="p-2"><FiX /></button></div>
          </div>
          <div className="mb-6">
            <label className="text-sm block mb-2">Model</label>
            <select aria-label="Select model" value={selectedModel} onChange={e => setSelectedModel(e.target.value)} className="mt-2 w-full p-2 border rounded bg-white dark:bg-gray-700">
              {models.map(m => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
          </div>

          <div>
            <h4 className="text-sm font-semibold flex items-center gap-2"><FiFileText /> Templates</h4>
            <ul className="mt-2 space-y-2">
              {templates.map(t => (
                <li key={t.id} className="text-sm p-2 rounded bg-gray-100 dark:bg-gray-800 flex justify-between items-center">
                  <span>{t.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>
    </>
  )
}
