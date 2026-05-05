/**
 * AI Demo Generation Pipeline
 * 
 * Generates AI-powered demo variations of artist tracks
 */

require('dotenv').config();
const express = require('express');
const { v4: uuidv4 } = require('uuid');
const winston = require('winston');
const config = require('../config/app-config');

const app = express();
app.use(express.json());

const logger = winston.createLogger({
  level: config.logging.level,
  format: winston.format.combine(winston.format.timestamp(), winston.format.json()),
  transports: [new winston.transports.Console()]
});

class DemoGenerator {
  async generatePrompts(trackMetadata, trends = []) {
    const { genre, mood, bpm, lyrics_snippet } = trackMetadata;
    return [
      { id: 'v1', name: 'Mainstream Pop', prompt: `Create a ${bpm} BPM ${mood} ${genre} song with catchy hook` },
      { id: 'v2', name: 'Genre Fusion', prompt: `Create ${genre} with fusion elements` },
      { id: 'v3', name: 'Indie', prompt: `Raw ${mood} ${genre} with emotional focus` },
      { id: 'v4', name: 'Dance', prompt: `High-energy ${genre} for video` },
      { id: 'v5', name: 'Minimal', prompt: `Simplified ${genre} focusing on vocals` }
    ];
  }
  
  async generateAllDemos(trackMetadata, trends = []) {
    const prompts = await this.generatePrompts(trackMetadata, trends);
    const demos = prompts.map(p => ({
      demo_id: uuidv4(),
      version: p.id,
      name: p.name,
      provider: 'mock',
      status: 'completed',
      audio_url: `https://storage.googleapis.com/mock-demo-${p.id}.mp3`,
      created_at: new Date().toISOString()
    }));
    return demos;
  }
}

const demoGenerator = new DemoGenerator();

app.post('/api/demo/generate', async (req, res) => {
  try {
    const { campaign_id, track_metadata } = req.body;
    if (!track_metadata) return res.status(400).json({ error: 'track_metadata required' });
    
    const demos = await demoGenerator.generateAllDemos(track_metadata);
    res.json({ success: true, data: { campaign_id, demos, count: demos.length } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/demo/versions', async (req, res) => {
  res.json({ success: true, data: [] });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'demo-generation' });
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => {
  logger.info(`Demo Generation service running on port ${PORT}`);
});

module.exports = { demoGenerator };
