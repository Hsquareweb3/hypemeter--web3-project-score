import React from 'react';
import { Share2, Copy, Check } from 'lucide-react';

export default function HypeScoreCard({ projectName, score, breakdown, category, isComparingToAverage, averageScore }) {
  const [copied, setCopied] = React.useState(false);

  const handleShare = async () => {
    const text = `🔥 ${projectName} has a Community Hype Score of ${score}/100 (${category.category})!\n\nBreakdown:\n📊 Followers: ${breakdown.followers}\n💬 Mentions: ${breakdown.mentions}\n😊 Sentiment: ${breakdown.sentiment}\n\nCheck it out at the Community Hype Score Calculator!`;
    
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Community Hype Score', text });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleCopy = async () => {
    const text = `${projectName}: ${score}/100 Hype Score (${category.category})`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const comparisonDiff = score - averageScore;
  const comparisonPercent = Math.round((comparisonDiff / averageScore) * 100);

  return (
    <div className="w-full max-w-md">
      <div className={`rounded-2xl shadow-lg overflow-hidden ${category.bg} border border-slate-200`}>
        {/* Header */}
        <div className="px-6 py-8 bg-gradient-to-br from-slate-900 to-slate-800">
          <div className="flex items-start justify-between mb-4">
            <h2 className="text-2xl font-bold text-white truncate">{projectName}</h2>
            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${category.badge} ${category.color}`}>
              {category.category}
            </span>
          </div>
          
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-bold text-white">{score}</span>
            <span className="text-lg text-slate-300">/100</span>
          </div>

          {isComparingToAverage && (
            <div className={`mt-3 text-sm font-medium flex items-center gap-2 ${comparisonDiff >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              <span>{comparisonDiff >= 0 ? '↑' : '↓'}</span>
              <span>{Math.abs(comparisonPercent)}% vs average ({averageScore}/100)</span>
            </div>
          )}
        </div>

        {/* Breakdown Section */}
        <div className="px-6 py-6 bg-white">
          <h3 className="text-sm font-semibold text-slate-900 mb-4">Score Breakdown</h3>
          
          <div className="space-y-4">
            {/* Followers */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-slate-700">📊 Followers Score</label>
                <span className="text-lg font-bold text-slate-900">{breakdown.followers}</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full" 
                  style={{ width: `${breakdown.followers}%` }}
                />
              </div>
            </div>

            {/* Mentions */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-slate-700">💬 Mentions Score</label>
                <span className="text-lg font-bold text-slate-900">{breakdown.mentions}</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div 
                  className="bg-purple-500 h-2 rounded-full" 
                  style={{ width: `${breakdown.mentions}%` }}
                />
              </div>
            </div>

            {/* Sentiment */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-slate-700">😊 Sentiment Score</label>
                <span className="text-lg font-bold text-slate-900">{breakdown.sentiment}</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full" 
                  style={{ width: `${breakdown.sentiment}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex gap-2">
          <button
            onClick={handleShare}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors"
          >
            <Share2 size={16} />
            Share
          </button>
          <button
            onClick={handleCopy}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-slate-200 text-slate-900 font-medium hover:bg-slate-300 transition-colors"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>
    </div>
  );
}