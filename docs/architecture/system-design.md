# Hit Factory Architecture

**System Design Document**

## Overview

The Hit Factory is a multi-component system that combines trend intelligence, AI-generated content, campaign optimization, and client-facing dashboards.

## Core Components

### 1. Trend Intelligence Engine

**Purpose:** Identify emerging sounds, artists, and trends 7-14 days before they peak.

**Tech Stack:**
- TikTok API / Phantombuster scraper
- YouTube Data API
- Instagram Graph API
- PostgreSQL for storage
- Custom trend scoring algorithm

**Key Features:**
- Multi-platform trend aggregation
- Velocity-based scoring (engagement acceleration)
- Cross-platform momentum detection
- Duplicate detection and deduplication

**API Endpoints:**
- `POST /api/scrape-trends` - Trigger trend collection
- `GET /api/trends/top` - Get top trending sounds (70+ score)
- `GET /api/health` - Service health check

### 2. AI Demo Generation Pipeline

**Purpose:** Generate AI-powered demo variations of artist tracks for pre-release testing.

**Tech Stack:**
- Suno AI API (primary)
- Udio API (alternative)
- PostgreSQL for storage
- Async queue processing

**Workflow:**
1. Ingest track metadata (genre, BPM, mood, lyrics)
2. Analyze trending patterns by genre
3. Generate 5 AI demo variations
4. Store in database for tracking
5. Output for creator seeding

**API Endpoints:**
- `POST /api/demo/generate` - Generate demos for a track
- `GET /api/demo/versions` - Get all demo variations
- `GET /api/demo/campaign/:id` - Get demos for a campaign

### 3. Campaign Database & ML Layer

**Purpose:** Central repository for all campaign data with machine learning training sets.

**Database Schema:**

**Campaigns Table:**
- ID, client info, artist, song
- Release date, campaign dates
- Budget, platforms, creator count
- Performance metrics (views, shares, saves, vcr, cpe)
- Genre, mood, tempo tags

**Creators Table:**
- Handle, platform, followers
- Engagement rate, avg views
- Genre tags, tier (micro/macro/mega)
- Rate range, past performance

**Campaign-Creators Junction:**
- Assignment tracking
- Post URLs, spend
- Individual post performance

**ML Models:**
1. Viral Score Predictor (binary classification)
2. CPE Optimizer (regression)
3. Creator Match Maker (collaborative filtering)

### 4. Dashboard Layer

**Purpose:** Client-facing real-time monitoring and campaign management.

**Tech Stack:**
- Express API server
- Next.js frontend (planned)
- HTML/Tailwind/Chart.js MVP (current)
- WebSocket for real-time updates (planned)

**Features:**
- Campaign performance charts
- Trend tracking
- Demo generation interface
- Real-time alerts
- Client-specific views

## Data Flow

```
Platform APIs (TikTok, YouTube, IG)
         ↓
   Trend Scraper
         ↓
  PostgreSQL Trends Table
         ↓
+------+-------+--------+
↓      ↓       ↓        ↓
Demo   Matching   Campaign   Dashboard
Engine  Engine    DB      (Real-time)
         ↓      ↓       ↓
         +------+--------+
                ↓
         Execution
```

## Scalability

- **Database:** Connection pooling, read replicas
- **APIs:** Rate limiting, exponential backoff
- **Queue:** Bull/Redis for async processing
- **Caching:** Redis for trend data

---

*Version: 0.1 - May 2026*
