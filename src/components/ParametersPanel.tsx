import React from 'react'

export const ParametersPanel: React.FC<{ params: any; setParams: (p: any) => void }> = ({ params, setParams }) => {
  return (
    <div className="p-4 border rounded bg-white dark:bg-gray-800">
      <div className="mb-4">
        <label className="text-sm">Temperature: <span className="font-medium">{params.temperature.toFixed(2)}</span></label>
        <input type="range" min={0} max={1} step={0.01} value={params.temperature} onChange={e => setParams({ ...params, temperature: Number(e.target.value) })} className="w-full accent-red-500" />
      </div>
      <div>
        <label className="text-sm">Max tokens: <span className="font-medium">{params.max_tokens}</span></label>
        <input type="range" min={50} max={2000} step={50} value={params.max_tokens} onChange={e => setParams({ ...params, max_tokens: Number(e.target.value) })} className="w-full accent-red-500" />
      </div>
    </div>
  )
}
