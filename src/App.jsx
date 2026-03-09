import React from 'react'
import { Flame } from 'lucide-react'
import SearchForm from './components/SearchForm'
import HypeScoreCard from './components/HypeScoreCard'
import { fetchProjectData, calculateHypeScore, getScoreCategory, getAverageScore } from './utils/hypeCalculator'

export default function App() {
  const [result, setResult] = React.useState(null)
  const [isLoading, setIsLoading] = React.useState(false)
  const [history, setHistory] = React.useState([])

  const handleSearch = (projectName) => {
    setIsLoading(true)
    
    setTimeout(() => {
      const data = fetchProjectData(projectName)
      const { total, breakdown } = calculateHypeScore(
        data.followers,
        data.recentMentions,
        data.sentiment
      )
      const category = getScoreCategory(total)
      const averageScore = getAverageScore()

      const newResult = {
        projectName,
        score: total,
        breakdown,
        category,
        averageScore,
        timestamp: new Date(),
      }

      setResult(newResult)
      setHistory([newResult, ...history.slice(0, 9)])
      setIsLoading(false)
    }, 800)
  }

  const averageScore = getAverageScore()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center gap-2 mb-2">
            <Flame className="text-orange-500" size={32} />
            <h1 className="text-3xl font-bold text-slate-900">Hype Score</h1>
          </div>
          <p className="text-slate-600">Measure community momentum for Web3 projects</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        {/* Search Section */}
        <div className="flex justify-center mb-12">
          <SearchForm onSearch={handleSearch} isLoading={isLoading} />
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Current Result */}
          {result && (
            <div className="flex justify-center lg:col-span-1">
              <HypeScoreCard
                projectName={result.projectName}
                score={result.score}
                breakdown={result.breakdown}
                category={result.category}
                isComparingToAverage={true}
                averageScore={averageScore}
              />
            </div>
          )}

          {/* Stats Section */}
          <div className="flex flex-col gap-6">
            {/* Average Score */}
            <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200">
              <h3 className="text-sm font-semibold text-slate-900 mb-4">Community Average</h3>
              <div className="flex items-end gap-4">
                <div>
                  <span className="text-4xl font-bold text-blue-600">{averageScore}</span>
                  <span className="text-slate-500 ml-2">/100</span>
                </div>
                <p className="text-sm text-slate-600">Baseline hype score across tracked projects</p>
              </div>
            </div>

            {/* How It Works */}
            <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200">
              <h3 className="text-sm font-semibold text-slate-900 mb-3">How It Works</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex gap-2">
                  <span className="font-semibold text-blue-600">35%</span>
                  <span>Followers Score</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-semibold text-purple-600">35%</span>
                  <span>Mentions Score</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-semibold text-green-600">30%</span>
                  <span>Sentiment Score</span>
                </li>
              </ul>
            </div>

            {/* Categories */}
            <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200">
              <h3 className="text-sm font-semibold text-slate-900 mb-3">Score Categories</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-red-600 font-medium">Viral</span>
                  <span className="text-slate-700">85–100</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-orange-600 font-medium">Hot</span>
                  <span className="text-slate-700">70–84</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-600 font-medium">Trending</span>
                  <span className="text-slate-700">55–69</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 font-medium">Gaining Traction</span>
                  <span className="text-slate-700">40–54</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Emerging</span>
                  <span className="text-slate-700">0–39</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* History Section */}
        {history.length > 0 && (
          <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900 mb-4">Recent Scores</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {history.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-slate-50 border border-slate-200 cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
                  onClick={() => {
                    const fullResult = {
                      ...item,
                      averageScore,
                    }
                    setResult(fullResult)
                  }}
                >
                  <p className="font-semibold text-slate-900 text-sm truncate">{item.projectName}</p>
                  <p className={`text-xl font-bold ${item.category.color}`}>{item.score}</p>
                  <p className="text-xs text-slate-600">{item.category.category}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!result && history.length === 0 && (
          <div className="text-center py-12">
            <Flame className="mx-auto text-slate-300 mb-4" size={48} />
            <p className="text-slate-600 mb-2">Start by searching for a project</p>
            <p className="text-sm text-slate-500">Enter a project name to calculate its community hype score</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-4xl mx-auto px-4 py-6 text-center text-sm text-slate-600">
          <p>Community Hype Score Calculator • Experimental metrics for Web3 community engagement</p>
        </div>
      </footer>
    </div>
  )
}