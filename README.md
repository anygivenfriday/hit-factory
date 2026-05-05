# AGF Closed-Loop Hit Factory 🎵

> Every campaign feeds the next one.

A self-improving, AI-augmented music promotion system that gets smarter with every campaign. Built for Any Given Friday by Nousey.

---

## 🎯 Vision

Turn 5 years of AGF's campaign performance data (500+ campaigns) into a self-improving machine. Every client benefits from every campaign before theirs.

---

## 🚀 Quick Start

```bash
# Install dependencies
cd hit-factory
npm install

# Environment setup
cp .env.example .env
# Edit with your API keys
```

### API Keys Required:
- TikTok/YouTube/Instagram scraper API (Apify, Phantombuster, or custom)
- Suno AI API (coming soon) or Udio API
- Google Sheets API (for campaign data export)
- PostgreSQL/Supabase (for campaign database)

---

## 📁 Project Structure

```
hit-factory/
├── src/
│   ├── scraper/           # Trend intelligence engine
│   │   └── index.js
│   ├── ai-engine/         # Demo generation pipeline
│   │   ├── suno.js
│   │   └── udio.js
│   ├── database/          # Campaign data & ML
│   │   └── campaign-database.js
│   ├── matching/          # Smart seeding engine
│   └── dashboard/         # Client-facing UI
├── docs/
│   ├── specs/            # Technical specifications
│   └── architecture/     # System design docs
└── config/
    └── app-config.js
```

---

## 📊 Success Metrics (6-Month Horizon)

| Metric | Target |
|--------|--------|
| Active Hit Factory campaigns | 3-5 simultaneous |
| Performance lift vs. non-optimized | +30% CPE, viral coefficient, stream lift |
| Client retention | 80% renewal rate |
| Average contract value | $65K+ |
| System prediction accuracy | 5% error reduction per campaign |
| Revenue contribution | 20-30% of AGF total revenue |

---

## 🛠️ Roadmap

### Sprint 1 (Current):
- ✅ Project setup & repository structure
- ✅ Trend intelligence engine (TikTok/YouTube/Instagram)
- ✅ Campaign database schema & API
- ✅ AI demo generation pipeline
- ✅ Dashboard MVP

### Sprint 2 (Next):
- Live dashboard with real-time updates
- Smart seeding/matching engine
- Onboard 2-3 pilot clients

---

## 👥 Roles

### AGF (Any Given Friday)
- Business Development: Client relationships, pilot recruitment
- Operations: Campaign execution, creator management
- Data: Historical campaign data, creator network profiles

### Nousey
- Technology Development: Scraper build, API integrations, ML models
- Data Science: Predictive algorithms, ML model training

---

**Status:** Phase 1 Foundation - In Progress  
**Last Updated:** May 2026
