export default function ScoreBreakdown({ breakdown }) {
  const metrics = [
    {
      name: 'Community Size',
      icon: '👥',
      score: breakdown.followers,
      description: 'Based on follower count',
      color: 'from-blue-500 to-blue-600',
    },
    {
      name: 'Recent Mentions',
      icon: '💬',
      score: breakdown.mentions,
      description: 'Social media activity',
      color: 'from-purple-500 to-purple-600',
    },
    {
      name: 'Sentiment',
      icon: '😊',
      score: breakdown.sentiment,
      description: 'Community sentiment',
      color: 'from-green-500 to-green-600',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {metrics.map((metric) => (
        <div
          key={metric.name}
          className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm font-semibold text-slate-600 uppercase tracking-wide">
                {metric.name}
              </p>
              <p className="text-xs text-slate-500 mt-1">{metric.description}</p>
            </div>
            <span className="text-2xl">{metric.icon}</span>
          </div>

          {/* Progress Bar */}
          <div className="mb-3">
            <div className="flex items-end gap-2 mb-2">
              <div className="text-3xl font-bold text-slate-900">{metric.score}</div>
              <span className="text-slate-500 text-sm">/ 100</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
              <div
                className={`h-full bg-gradient-to-r ${metric.color} rounded-full transition-all duration-500`}
                style={{ width: `${metric.score}%` }}
              />
            </div>
          </div>

          {/* Mini Badge */}
          <div className="flex justify-between items-center pt-3 border-t border-slate-100">
            <span className="text-xs font-medium text-slate-600">
              {metric.score >= 80 && '⭐ Excellent'}
              {metric.score >= 60 && metric.score < 80 && '✓ Good'}
              {metric.score >= 40 && metric.score < 60 && '→ Moderate'}
              {metric.score < 40 && '↗ Growing'}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}