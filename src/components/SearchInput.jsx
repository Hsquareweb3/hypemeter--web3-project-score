import { useState } from 'react'

export default function SearchInput({ onSearch, loading, placeholder }) {
  const [input, setInput] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch(input)
  }

  const handleExampleClick = (projectName) => {
    setInput(projectName)
    onSearch(projectName)
  }

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={placeholder}
            className="w-full px-5 py-4 pr-14 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-base"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading}
            className="absolute right-2 p-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white rounded-lg transition-colors font-medium text-sm"
          >
            {loading ? (
              <div className="animate-spin w-5 h-5">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
                </svg>
              </div>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            )}
          </button>
        </div>
      </form>

      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Try these:</p>
        <div className="flex flex-wrap gap-2">
          {['Bitcoin', 'Ethereum', 'Solana', 'Polygon'].map((name) => (
            <button
              key={name}
              onClick={() => handleExampleClick(name)}
              disabled={loading}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-slate-700 text-sm font-medium rounded-lg transition-colors"
            >
              {name}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}