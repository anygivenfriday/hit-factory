/**
 * Campaign Database Service
 * 
 * Manages AGF historical campaign data storage and retrieval
 */

require('dotenv').config();
const { Pool } = require('pg');
const winston = require('winston');
const config = require('../../config/app-config');

const logger = winston.createLogger({
  level: config.logging.level,
  format: winston.format.combine(winston.format.timestamp(), winston.format.json()),
  transports: [new winston.transports.Console()]
});

let dbPool;
if (config.database.url) {
  dbPool = new Pool({ connectionString: config.database.url });
}

const SCHEMA = {
  campaigns: `
    CREATE TABLE IF NOT EXISTS campaigns (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      client_name VARCHAR(255),
      artist_name VARCHAR(255),
      song_title VARCHAR(255),
      campaign_start DATE NOT NULL,
      campaign_end DATE,
      budget DECIMAL(12,2),
      platform TEXT[],
      creator_count INTEGER DEFAULT 0,
      total_views DECIMAL(18,2),
      total_shares DECIMAL(16,2),
      total_saves DECIMAL(16,2),
      vcr DECIMAL(8,4),
      cpe DECIMAL(10,6),
      status VARCHAR(50) DEFAULT 'draft',
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    )
  `,
  
  creators: `
    CREATE TABLE IF NOT EXISTS creators (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      handle VARCHAR(255) NOT NULL,
      platform VARCHAR(20) NOT NULL,
      followers INTEGER DEFAULT 0,
      avg_engagement_rate DECIMAL(6,4),
      tier VARCHAR(20),
      genre_tags TEXT[],
      rate_range JSONB,
      created_at TIMESTAMP DEFAULT NOW()
    )
  `,
  
  client_dna: `
    CREATE TABLE IF NOT EXISTS client_dna (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      client_id VARCHAR(255) NOT NULL,
      client_name VARCHAR(255),
      dna_version VARCHAR(20) DEFAULT '1.0.0',
      profile JSONB NOT NULL,
      predictive_insights JSONB NOT NULL,
      playbook JSONB NOT NULL,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW(),
      UNIQUE(client_id, dna_version)
    )
  `
};

async function initializeSchema() {
  if (!dbPool) return;
  
  const client = await dbPool.connect();
  try {
    for (const [, schema] of Object.entries(SCHEMA)) {
      await client.query(schema);
    }
    logger.info('Database schema initialized');
  } finally {
    client.release();
  }
}

async function createCampaign(campaignData) {
  const query = `
    INSERT INTO campaigns (client_name, artist_name, song_title, campaign_start, campaign_end, budget, platform, creator_count)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    RETURNING id
  `;
  
  const values = [
    campaignData.client_name,
    campaignData.artist_name,
    campaignData.song_title,
    campaignData.campaign_start,
    campaignData.campaign_end,
    campaignData.budget,
    campaignData.platform || ['tiktok'],
    campaignData.creator_count || 0
  ];
  
  const client = await dbPool.connect();
  try {
    const result = await client.query(query, values);
    return result.rows[0].id;
  } finally {
    client.release();
  }
}

async function getCampaigns() {
  if (!dbPool) return [];
  const result = await dbPool.query('SELECT * FROM campaigns ORDER BY created_at DESC');
  return result.rows;
}

async function getCampaignDNA(clientId) {
  if (!dbPool) return null;
  const result = await dbPool.query('SELECT * FROM client_dna WHERE client_id = $1', [clientId]);
  if (result.rows[0]) {
    return {
      ...result.rows[0],
      profile: JSON.parse(result.rows[0].profile),
      predictive_insights: JSON.parse(result.rows[0].predictive_insights),
      playbook: JSON.parse(result.rows[0].playbook)
    };
  }
  return null;
}

async function saveClientDNA(clientId, dnaData) {
  const query = `
    INSERT INTO client_dna (client_id, client_name, dna_version, profile, predictive_insights, playbook)
    VALUES ($1, $2, $3, $4, $5, $6)
    ON CONFLICT (client_id, dna_version) DO UPDATE SET
      profile = EXCLUDED.profile,
      playbook = EXCLUDED.playbook,
      updated_at = NOW()
    RETURNING id
  `;
  
  const values = [
    clientId,
    dnaData.client_name,
    dnaData.dna_version || '1.0.0',
    JSON.stringify(dnaData.profile),
    JSON.stringify(dnaData.predictive_insights),
    JSON.stringify(dnaData.playbook)
  ];
  
  const client = await dbPool.connect();
  try {
    const result = await client.query(query, values);
    return result.rows[0].id;
  } finally {
    client.release();
  }
}

module.exports = {
  initializeSchema,
  createCampaign,
  getCampaigns,
  getCampaignDNA,
  saveClientDNA
};
