/**
 * Trend Intelligence Engine
 * 
 * Scrapes TikTok, YouTube, Instagram for trending content
 */

require('dotenv').config();
const express = require('express');
const axios = require('axios');
const { Pool } = require('pg');
const winston = require('winston');
const config = require('../config/app-config');

const app = express();
app.use(express.json());

const logger = winston.createLogger({
  level: config.logging.level,
  format: winston.format.combine(winston.format.timestamp(), winston.format.json()),
  transports: [new winston.transports.Console()]
});

let dbPool;
if (config.database.url) {
  dbPool = new Pool({ connectionString: config.database.url });
}

function calculateTrendScore(metrics, velocity, platforms) {
  const velocityScore = (velocity.views * 0.4) + (velocity.creators * 0.3) + (velocity.engagement * 0.3);
  const magnitudeScore = Math.log10(metrics.views + 1) * 0.5;
  const crossPlatformBonus = Object.values(platforms).filter(v => v > 0).length * 10;
  return Math.min(100, (velocityScore * 0.5) + (magnitudeScore * 0.3) + crossPlatformBonus);
}

async function scrapeTikTokTrends() {
  logger.info('Scraping TikTok trends...');
  // TODO: Implement actual TikTok API integration
  return {
    trending_sounds: [
      {
        sound_id: 'sample_001',
        sound_name: 'Trending Beat',
        video_count: 125000,
        view_count: 45000000,
        growth_rate: 0.42,
        platforms: { tiktok: 95, youtube: 30, instagram: 45 }
      }
    ]
  };
}

async function scrapeYouTubeTrends() {
  logger.info('Scraping YouTube trends...');
  return { trending_videos: [] };
}

async function scrapeInstagramTrends() {
  logger.info('Scraping Instagram trends...');
  return { trending_reels: [] };
}

async function saveTrendsToDB(trendsData) {
  if (!dbPool) return;
  
  const client = await dbPool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS trends (
        id SERIAL PRIMARY KEY,
        trend_id VARCHAR(255) UNIQUE,
        platform VARCHAR(50),
        name VARCHAR(500),
        current_data JSONB,
        trend_score DECIMAL(5,2),
        created_at TIMESTAMP DEFAULT NOW()
      )
    `);
    
    for (const sound of trendsData.trending_sounds) {
      const score = calculateTrendScore(sound, { views: sound.growth_rate, creators: sound.growth_rate, engagement: sound.growth_rate }, sound.platforms);
      await client.query(
        'INSERT INTO trends (trend_id, platform, name, current_data, trend_score) VALUES ($1, $2, $3, $4, $5) ON CONFLICT (trend_id) DO UPDATE SET current_data = EXCLUDED.current_data, trend_score = EXCLUDED.trend_score',
        [`tiktok_${sound.sound_id}`, 'tiktok', sound.sound_name, JSON.stringify(sound), score.toFixed(2)]
      );
    }
  } finally {
    client.release();
  }
}

async function getTopTrends(limit = 10, minScore = 70) {
  if (!dbPool) return [];
  const result = await dbPool.query(`
    SELECT * FROM trends WHERE trend_score >= $1 ORDER BY trend_score DESC LIMIT $2
  `, [minScore, limit]);
  return result.rows;
}

app.post('/api/scrape-trends', async (req, res) => {
  try {
    const [tiktok, youtube, instagram] = await Promise.all([
      scrapeTikTokTrends(),
      scrapeYouTubeTrends(),
      scrapeInstagramTrends()
    ]);
    
    await saveTrendsToDB(tiktok);
    const trends = await getTopTrends(10);
    res.json({ success: true, trends });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/trends/top', async (req, res) => {
  const trends = await getTopTrends(10, 70);
  res.json({ success: true, data: trends });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'trend-scraper' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, async () => {
  logger.info(`Trend Scraper running on port ${PORT}`);
  if (dbPool) {
    await initializeSchema();
  }
});

async function initializeSchema() {
  const client = await dbPool.connect();
  await client.query(`
    CREATE TABLE IF NOT EXISTS trends (
      id SERIAL PRIMARY KEY,
      trend_id VARCHAR(255) UNIQUE,
      platform VARCHAR(50),
      name VARCHAR(500),
      current_data JSONB,
      trend_score DECIMAL(5,2),
      created_at TIMESTAMP DEFAULT NOW()
    )
  `);
  client.release();
}

module.exports = { scrapeTikTokTrends, scrapeYouTubeTrends, scrapeInstagramTrends, getTopTrends };
