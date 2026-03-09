import React from 'react';
import { Search } from 'lucide-react';

export default function SearchForm({ onSearch, isLoading }) {
  const [input, setInput] = React.useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
      setInput('');
    }
  };

  const handleExample = (projectName) => {
    onSearch(projectName);
  };

  return (
    <div className="w-full max-w-md">
      <form onSubmit={handleSubmit} className="mb-6">
        <div className="relative flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3.5 text-slate-400" size={20} />
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter project name or Twitter handle..."
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={isLoading}
            />
          </div>
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:bg-slate-400 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Calculating...' : 'Calculate'}
          </button>
        </div>
      </form>

      <div className="text-center">
        <p className="text-xs font-medium text-slate-500 mb-3">Try these examples:</p>
        <div className="flex flex-wrap gap-2 justify-center">
          {['Bitcoin', 'Ethereum', 'Polygon', 'Solana'].map((name) => (
            <button
              key={name}
              onClick={() => handleExample(name)}
              disabled={isLoading}
              className="px-3 py-1.5 text-sm bg-white border border-slate-300 text-slate-700 rounded-full hover:bg-slate-50 transition-colors disabled:opacity-50"
            >
              {name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}