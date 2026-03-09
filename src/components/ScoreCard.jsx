export default function ScoreCard({ score }) {
  const circumference = 2 * Math.PI * 45
  const offset = circumference - (score.total / 100) * circumference

  return (
    <div className={`rounded-2xl p-8 shadow-lg border border-slate-100 ${score.bg}`}>
      <div className="flex flex-col sm:flex-row items-center gap-8">
        {/* Circular Progress */}
        <div className="flex-shrink-0">
          <div className="relative w-48 h-48">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
              {/* Background circle */}
              <circle
                cx="60"
                cy="60"
                r="45"
                fill="none"
                stroke="rgba(0,0,0,0.05)"
                strokeWidth="8"
              />
              {/* Progress circle */}
              <circle
                cx="60"
                cy="60"
                r="45"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                className={score.color}
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
                style={{
                  transition: 'stroke-dashoffset 1s ease-out',
                }}
              />
            </svg>
            {/* Center text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className={`text-5xl font-bold ${score.color}`}>
                {score.total}
              </div>
              <div className="text-sm text-slate-600 font-medium">/ 100</div>
            </div>
          </div>
        </div>

        {/* Project Info */}
        <div className="flex-1 text-center sm:text-left">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            {score.projectName}
          </h2>
          
          <div className="flex items-center gap-3 mb-6 justify-center sm:justify-start">
            <span className={`px-4 py-2 rounded-full font-semibold text-sm ${score.badge} ${score.color}`}>
              {score.category}
            </span>
            {score.total >= 85 && <span className="text-3xl">🔥</span>}
            {score.total >= 70 && score.total < 85 && <span className="text-3xl">⚡</span>}
            {score.total >= 55 && score.total < 70 && <span className="text-3xl">📈</span>}
            {score.total >= 40 && score.total < 55 && <span className="text-3xl">👀</span>}
            {score.total < 40 && <span className="text-3xl">🌱</span>}
          </div>

          <p className="text-slate-600 text-sm">
            {score.total >= 85 && "This project is dominating the community conversation with exceptional momentum!"}
            {score.total >= 70 && score.total < 85 && "Strong community engagement with significant buzz and momentum."}
            {score.total >= 55 && score.total < 70 && "Building positive momentum with growing community interest."}
            {score.total >= 40 && score.total < 55 && "Gaining traction with steady community interest."}
            {score.total < 40 && "Early-stage project with emerging community support."}
          </p>
        </div>
      </div>
    </div>
  )
}