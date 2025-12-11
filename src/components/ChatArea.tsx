    import React, { useEffect, useRef } from 'react'
import { FiCopy } from 'react-icons/fi'

export const ChatArea: React.FC<{ history: { id:string; prompt: string; response: string; ts:string }[] }> = ({ history }) => {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    // scroll to top (latest at top) but ensure container visible
    if (containerRef.current) {
      containerRef.current.scrollTop = 0
    }
  }, [history])

  const copyText = async (text: string) => {
    try { await navigator.clipboard.writeText(text); alert('Copied') } catch { alert('Copy failed') }
  }

  const downloadJSON = () => {
    const blob = new Blob([JSON.stringify(history, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'conversation.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="p-4 scrollbar" style={{ maxHeight: '60vh', overflow: 'auto' }} ref={containerRef}>
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-semibold">Conversation</h3>
        <button onClick={downloadJSON} className="px-3 py-1 border rounded">Download JSON</button>
      </div>
      <div className="space-y-4">
        {history.length === 0 && <div className="text-sm text-gray-400">No conversations yet. Send a prompt to see a response.</div>}
        {history.map((h) => (
          <div key={h.id} className="space-y-2">
            <div className="text-xs text-gray-400">{new Date(h.ts).toLocaleString()}</div>
            <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded">{h.prompt}</div>
            <div className="relative">
              <div className="bg-white dark:bg-[#041622] border p-3 rounded mt-2 whitespace-pre-wrap">{h.response}</div>
              <button title="Copy response" onClick={() => copyText(h.response)} className="absolute right-2 top-2 p-1 rounded text-sm"><FiCopy /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
