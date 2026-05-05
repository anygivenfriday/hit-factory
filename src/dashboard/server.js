/**
 * Hit Factory Dashboard Server
 * 
 * Serves the dashboard and routes API requests to backend services
 */

require('dotenv').config();
const express = require('express');
const { spawn } = require('child_process');
const path = require('path');
const http = require('http');

const app = express();
const server = http.createServer(app);

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const SERVICES = {
  scraper: process.env.PORT_SCRAPER || 3001,
  demo: process.env.PORT_DEMO || 3002,
  database: process.env.PORT_DB || 5432
};

// Start internal services
function startServices() {
  const services = [];
  
  services.push({
    name: 'scraper',
    port: SERVICES.scraper,
    proc: spawn('node', [path.join(__dirname, '../scraper/index.js')], {
      stdio: 'inherit'
    })
  });
  
  services.push({
    name: 'demo',
    port: SERVICES.demo,
    proc: spawn('node', [path.join(__dirname, '../ai-engine/demo-generation.js')], {
      stdio: 'inherit'
    })
  });
  
  console.log(`Started ${services.length} internal services`);
  return services;
}

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'hit-factory-dashboard',
    timestamp: new Date().toISOString()
  });
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

const PORT = process.env.PORT || 3000;
const internalServices = startServices();

server.listen(PORT, () => {
  console.log(`Hit Factory Dashboard running on port ${PORT}`);
  console.log(`Dashboard accessible at: http://localhost:${PORT}`);
});

process.on('SIGTERM', () => {
  console.log('SIGTERM received');
  internalServices.forEach(s => s.proc.kill());
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT received');
  internalServices.forEach(s => s.proc.kill());
  process.exit(0);
});

module.exports = app;
