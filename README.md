# Community Hype Score Calculator

A production-ready React tool that measures Web3 project momentum through community metrics. Input a project name or Twitter handle to get a 0-100 hype score with detailed breakdown, comparison to network average, and shareable results.

## Features

- **Instant Hype Score** – 0-100 score based on followers, mentions, and sentiment
- **Multi-Factor Analysis** – Weighted calculation: 35% Followers, 35% Mentions, 30% Sentiment
- **Score Categories** – Viral, Hot, Trending, Gaining Traction, or Emerging
- **Visual Breakdown** – Color-coded progress bars for each metric component
- **Community Comparison** – Compare scores to the 62-point Web3 average
- **Shareable Results** – Copy or share with one click via Web Share API
- **Search History** – Track and revisit recent project searches
- **Pre-loaded Data** – Real mock data for 8+ major projects (Bitcoin, Ethereum, Polygon, Solana, Cardano, Avalanche, Arbitrum, Optimism)
- **Responsive Design** – Works on mobile, tablet, and desktop

## How It Works

### Score Calculation

The hype score uses a three-factor weighted formula:

| Factor | Weight | Details |
|--------|--------|---------|
| Followers Score | 35% | Twitter follower count (normalized to 5M max) |
| Mentions Score | 35% | Recent social media mentions (normalized to 10K max) |
| Sentiment Score | 30% | Community sentiment polarity (0-100) |

### Categories

- **85-100 – Viral** – Maximum community buzz
- **70-84 – Hot** – Strong momentum and engagement
- **55-69 – Trending** – Healthy growth trajectory
- **40-54 – Gaining Traction** – Emerging momentum
- **0-39 – Emerging** – Early-stage visibility

## Project Structure

```
├── index.html                    # HTML entry point
├── package.json                  # Dependencies & scripts
├── vite.config.js                # Vite build config
├── README.md                     # This file
├── .gitignore                    # Git ignore rules
└── src/
    ├── main.jsx                  # React root
    ├── App.jsx                   # Main component & state
    ├── components/
    │   ├── SearchForm.jsx        # Project search input
    │   └── HypeScoreCard.jsx     # Score display & actions
    └── utils/
        └── hypeCalculator.js     # Score calculation logic
```

## Tech Stack

- **React 18** – UI framework
- **Vite** – Build tool & dev server
- **Tailwind CSS** – Styling (CDN)
- **Lucide React** – Icons
- **No backend** – Fully client-side with mock data

## Example Usage

1. Search for a project: "Bitcoin", "Ethereum", "Solana", etc.
2. View the hype score card with category badge
3. See detailed breakdown of followers, mentions, and sentiment
4. Compare to community average (62/100)
5. Share results or copy to clipboard

## Built-in Projects

Pre-populated with data for:
- Bitcoin, Ethereum, Polygon, Solana, Cardano, Avalanche, Arbitrum, Optimism

Other project names generate deterministic scores via hash-based randomization for consistent results.

## Customization

Add or modify mock data in `src/utils/hypeCalculator.js`:

```javascript
const mockProjectData = {
  'yourproject': {
    followers: 500000,
    recentMentions: 2000,
    sentiment: 80,
  },
}
```

Adjust scoring weights in the `calculateHypeScore` function `weights` object.