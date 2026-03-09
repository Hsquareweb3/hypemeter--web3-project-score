export default function Comparison({ score, average }) {
  const diff = score - average
  const percentDiff = ((diff / average) * 100).toFixed(1)
  const isAboveAverage = diff > 0

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-slate-600 uppercase tracking-wide">
          vs. Web3 Average
        </h3>
        <span className="text-2xl">📊</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Your Score */}
        <div className="text-center p-4 bg-blue-50 rounded-lg">
          <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">
            Your Score
          </p>
          <p className="text-4xl font-bold text-blue-600">{score}</p>
        </div>

        {/* Average Score */}
        <div className="text-center p-4 bg-slate-50 rounded-lg">
          <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">
            Network Average
          </p>
          <p className="text-4xl font-bold text-slate-600">{average}</p>
        </div>

        {/* Difference */}
        <div className={`text-center p-4 rounded-lg ${isAboveAverage ? 'bg-green-50' : 'bg-orange-50'}`}>
          <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">
            Difference
          </p>
          <div className="flex items-center justify-center gap-1">
            <span className={`text-4xl font-bold ${isAboveAverage ? 'text-green-600' : 'text-orange-600'}`}>
              {isAboveAverage ? '+' : ''}{diff}
            </span>
            <span className={`text-lg font-semibold ${isAboveAverage ? 'text-green-600' : 'text-orange-600'}`}>
              {isAboveAverage ? '↑' : '↓'} {percentDiff}%
            </span>
          </div>
        </div>
      </div>

      {/* Comparison Bar */}
      <div className="mt-6 pt-6 border-t border-slate-100">
        <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-3">
          Score Positioning
        </p>
        <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden relative">
          {/* Average marker */}
          <div
            className="absolute top-0 h-full w-0.5 bg-slate-400"
            style={{ left: `${(average / 100) * 100}%` }}
            title="Average"
          />
          {/* Your score */}
          <div
            className={`h-full bg-gradient-to-r ${isAboveAverage ? 'from-blue-400 to-blue-600' : 'from-purple-400 to-purple-600'} rounded-full transition-all duration-500`}
            style={{ width: `${(score / 100) * 100}%` }}
          />
        </div>
        <div className="flex justify-between items-center mt-2 text-xs text-slate-600">
          <span>0</span>
          <span className="font-medium">Your Position</span>
          <span>100</span>
        </div>
      </div>

      {/* Insight */}
      <div className={`mt-4 p-3 rounded-lg text-sm font-medium ${isAboveAverage ? 'bg-green-50 text-green-700' : 'bg-orange-50 text-orange-700'}`}>
        {isAboveAverage ? (
          <>✨ This project is performing {percentDiff}% better than the network average</>
        ) : (
          <>📈 This project is {Math.abs(percentDiff)}% below the network average</>
        )}
      </div>
    </div>
  )
}