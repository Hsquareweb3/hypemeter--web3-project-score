const mockProjectData = {
  'bitcoin': {
    followers: 4200000,
    recentMentions: 8500,
    sentiment: 78,
  },
  'ethereum': {
    followers: 2800000,
    recentMentions: 6200,
    sentiment: 82,
  },
  'polygon': {
    followers: 580000,
    recentMentions: 1200,
    sentiment: 75,
  },
  'solana': {
    followers: 920000,
    recentMentions: 3400,
    sentiment: 68,
  },
  'cardano': {
    followers: 1200000,
    recentMentions: 2100,
    sentiment: 72,
  },
  'avalanche': {
    followers: 420000,
    recentMentions: 890,
    sentiment: 71,
  },
  'arbitrum': {
    followers: 350000,
    recentMentions: 756,
    sentiment: 73,
  },
  'optimism': {
    followers: 280000,
    recentMentions: 612,
    sentiment: 74,
  },
};

const generateRandomData = (projectName) => {
  const hash = projectName.toLowerCase().split('').reduce((h, c) => ((h << 5) - h) + c.charCodeAt(0), 0);
  const seed = Math.abs(hash) % 10000;
  
  const followers = 100000 + (seed * 1234) % 5000000;
  const mentions = 500 + (seed * 5678) % 10000;
  const sentiment = 50 + (seed % 50);
  
  return { followers, recentMentions: mentions, sentiment };
};

export const fetchProjectData = (projectName) => {
  const normalized = projectName.toLowerCase().trim().replace(/^@/, '');
  
  if (mockProjectData[normalized]) {
    return mockProjectData[normalized];
  }
  
  return generateRandomData(projectName);
};

export const calculateHypeScore = (followers, mentions, sentiment) => {
  const followerScore = Math.min((followers / 5000000) * 100, 100);
  const mentionScore = Math.min((mentions / 10000) * 100, 100);
  const sentimentScore = Math.min(sentiment, 100);
  
  const weights = {
    followers: 0.35,
    mentions: 0.35,
    sentiment: 0.30,
  };
  
  const totalScore = Math.round(
    (followerScore * weights.followers) +
    (mentionScore * weights.mentions) +
    (sentimentScore * weights.sentiment)
  );
  
  return {
    total: totalScore,
    breakdown: {
      followers: Math.round(followerScore),
      mentions: Math.round(mentionScore),
      sentiment: Math.round(sentimentScore),
    },
  };
};

export const getScoreCategory = (score) => {
  if (score >= 85) return { category: 'Viral', color: 'text-red-600', bg: 'bg-red-50', badge: 'bg-red-100' };
  if (score >= 70) return { category: 'Hot', color: 'text-orange-600', bg: 'bg-orange-50', badge: 'bg-orange-100' };
  if (score >= 55) return { category: 'Trending', color: 'text-blue-600', bg: 'bg-blue-50', badge: 'bg-blue-100' };
  if (score >= 40) return { category: 'Gaining Traction', color: 'text-slate-600', bg: 'bg-slate-50', badge: 'bg-slate-100' };
  return { category: 'Emerging', color: 'text-slate-500', bg: 'bg-slate-50', badge: 'bg-slate-100' };
};

export const getAverageScore = () => {
  return 62;
};