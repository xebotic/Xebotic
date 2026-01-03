# Xebotic - The Robotics Hub

> The definitive platform for the robotics industry - combining curated news, resources, commerce, and community.

## 🚀 Vision

Xebotic aims to become the central hub for the $38 billion humanoid robotics industry by 2035, serving robotics professionals, hobbyists, and students with a unified platform for:

- **News & Insights**: Curated robotics news and industry analysis
- **Resources**: Tutorials, documentation, and learning paths
- **Commerce**: Curated parts marketplace with compatibility data
- **Community**: Professional networking, project sharing, and career tools

## 🎯 Market Opportunity

- **$38B** market size projected by 2035 (Goldman Sachs)
- **1.4M** humanoid robot units expected by 2035
- **+81.5%** YoY funding growth in robotics sector
- **2026-2027** identified as industry inflection point

## 🛠️ Tech Stack

### Core Framework
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Geist Font** - Modern typography system

### Architecture Principles
- **MACH Architecture** (Microservices, API-First, Cloud-Native, Headless)
- **PWA-Enabled** - Progressive web app capabilities
- **Mobile-First** - Responsive design from the ground up
- **Dark Mode Primary** - Optimized for technical audiences

### Planned Integrations
- **Authentication**: Auth0 or Clerk
- **CMS**: Strapi or Sanity
- **Commerce**: Shopify Storefront API or Swell
- **Search**: Algolia or Meilisearch
- **Community**: Discourse integration

## 📁 Project Structure

```
xebotic/
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── layout.tsx    # Root layout with fonts & metadata
│   │   ├── page.tsx      # Homepage
│   │   └── globals.css   # Global styles & design tokens
│   ├── components/       # Reusable React components
│   └── lib/             # Utilities and helpers
├── public/              # Static assets
├── .env.example         # Environment variables template
└── [config files]       # TypeScript, Tailwind, ESLint, etc.
```

## 🚦 Getting Started

### Prerequisites

- **Node.js** 18.17.0 or later
- **npm** 9.0.0 or later

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Xebotic
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## 🎨 Design System

### Color Palette

**Primary (Cyan Accent)**
- Used for CTAs, links, and key UI elements
- Follows the business plan's "electric accent" specification

**Dark Mode (Primary)**
- Background: Deep black (`#030712`)
- Foreground: Light gray (`#f9fafb`)
- High contrast ratios for accessibility

### Typography

- **Sans Serif**: Geist Sans (UI and body text)
- **Monospace**: Geist Mono (code and technical data)
- Geometric, modern, clean aesthetic

### Accessibility

- WCAG AA compliant contrast ratios
- Keyboard navigation support
- Focus visible states on all interactive elements
- Respects `prefers-reduced-motion`
- Minimum touch targets: 44px mobile, 24px desktop

## 🗺️ Development Roadmap

### Phase 1: Community Foundation (Months 1-3)
- ✅ Project initialization
- ⏳ Newsletter and Discord setup
- ⏳ Brand identity finalization
- ⏳ User research and validation

### Phase 2: MVP Development (Months 3-6)
- ⏳ User registration and profiles
- ⏳ News feed and content submission
- ⏳ Basic community features
- ⏳ Mobile-responsive design

### Phase 3: Launch (Months 6-8)
- ⏳ Public beta
- ⏳ Product Hunt launch
- ⏳ First revenue activation (job board, affiliates)

### Phase 4: Growth (Months 8-14)
- ⏳ Advanced features
- ⏳ Commerce integration
- ⏳ Enterprise features
- ⏳ Scale to 10K+ users

## 💰 Revenue Model

### B2B Streams
- Job board postings ($199-499)
- Display advertising (tech CPM: $8-15+)
- Enterprise subscriptions ($6-15/user/month)
- Sponsored content and lead generation

### B2C Streams
- Affiliate commerce (3-15% commissions)
- Premium memberships ($5-25/month)
- Online courses ($49-199)
- Direct commerce (future)

**Year 3 Target**: $2.09M revenue across diversified streams

## 🤝 Contributing

This project is currently in initial development. Contribution guidelines will be added as the project matures.

## 📄 License

Copyright © 2026 Xebotic. All rights reserved.

## 📞 Contact

- Website: [Coming Soon]
- Email: [To Be Added]
- Twitter: [To Be Added]
- LinkedIn: [To Be Added]

---

**Built for the robotics revolution** 🤖
