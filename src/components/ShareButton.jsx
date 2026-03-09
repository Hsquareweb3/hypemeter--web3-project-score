import { useState } from 'react'

export default function ShareButton({ score, cardRef }) {
  const [copied, setCopied] = useState(false)

  const generateShareText = () => {
    return `I just checked the hype score for ${score.projectName} on the Community Hype Score Calculator: ${score.total}/100 (${score.category}) 🚀\n\nTry it yourself: [Your URL here]`
  }

  const handleCopyLink = () => {
    const shareUrl = `${window.location.origin}?project=${encodeURIComponent(score.projectName)}`
    navigator.clipboard.writeText(shareUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleShareTwitter = () => {
    const text = `Just calculated the hype score for ${score.projectName}: ${score.total}/100 (${score.category}) on the Community Hype Score Calculator! 🚀`
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`
    window.open(twitterUrl, '_blank', 'width=550,height=420')
  }

  const handleDownloadImage = () => {
    if (!cardRef.current) return
    
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    
    canvas.width = 800
    canvas.height = 400
    
    // Background
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    
    // Border
    ctx.strokeStyle = '#e2e8f0'
    ctx.lineWidth = 2
    ctx.strokeRect(0, 0, canvas.width, canvas.height)
    
    // Title
    ctx.fillStyle = '#1e293b'
    ctx.font = 'bold 48px sans-serif'
    ctx.textAlign = 'left'
    ctx.fillText('Hype Score', 30, 60)
    
    // Project name
    ctx.fillStyle = '#475569'
    ctx.font = 'bold 36px sans-serif'
    ctx.fillText(score.projectName, 30, 120)
    
    // Score
    ctx.fillStyle = '#2563eb'
    ctx.font = 'bold 72px sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(`${score.total}/100`, canvas.width / 2, 200)
    
    // Category
    ctx.fillStyle = '#0f766e'
    ctx.font = 'bold 28px sans-serif'
    ctx.fillText(score.category, canvas.width / 2, 260)
    
    // Metrics
    ctx.fillStyle = '#64748b'
    ctx.font = '16px sans-serif'
    ctx.textAlign = 'left'
    const metricsText = `Community: ${score.breakdown.followers} | Mentions: ${score.breakdown.mentions} | Sentiment: ${score.breakdown.sentiment}`
    ctx.fillText(metricsText, 30, 350)
    
    // Download
    const link = document.createElement('a')
    link.href = canvas.toDataURL('image/png')
    link.download = `${score.projectName}-hype-score.png`
    link.click()
  }

  return (
    <div className="bg-gradient-to-r from-blue-50 to-slate-50 rounded-xl p-6 border border-blue-100">
      <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wide mb-4 flex items-center gap-2">
        <span>📤</span> Share Your Results
      </h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Share on Twitter */}
        <button
          onClick={handleShareTwitter}
          className="flex items-center justify-center gap-2 px-4 py-3 bg-[#1DA1F2] hover:bg-[#1a8cd8] text-white rounded-lg font-medium transition-colors"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M23.953 4.57a10 10 0 002.856-9.29c-1.82.813-3.76 1.423-5.78 1.771 2.078-1.247 3.68-3.22 4.429-5.565-1.943 1.148-4.087 1.983-6.38 2.433C21.5 2.6 20.663 1 19.256 1c-1.838 0-3.33 1.491-3.33 3.331 0 .261.029.52.085.767-2.768-.14-5.23-1.463-6.875-3.475-.286.49-.453 1.06-.453 1.668 0 1.156.588 2.177 1.48 2.774-.546-.018-1.06-.167-1.51-.41v.041c0 1.616.911 2.963 2.122 3.276-.222.06-.456.092-.697.092-.17 0-.336-.016-.497-.046.334 1.038 1.305 1.794 2.45 1.817-1.014.79-2.29 1.26-3.678 1.26-.239 0-.473-.013-.7-.04 1.119.714 2.44 1.13 3.86 1.13 4.63 0 7.16-3.835 7.16-7.16 0-.109-.002-.218-.007-.327 1.492-.944 2.785-2.126 3.808-3.474" />
          </svg>
          Share on Twitter
        </button>

        {/* Copy Link */}
        <button
          onClick={handleCopyLink}
          className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium transition-colors ${
            copied
              ? 'bg-green-100 text-green-700'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          {copied ? (
            <>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Copied!
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Copy Link
            </>
          )}
        </button>

        {/* Download Image */}
        <button
          onClick={handleDownloadImage}
          className="flex items-center justify-center gap-2 px-4 py-3 bg-slate-800 hover:bg-slate-900 text-white rounded-lg font-medium transition-colors sm:col-span-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Download as Image
        </button>
      </div>
    </div>
  )
}