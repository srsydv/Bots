/**
 * health-check.js
 * Simple health check endpoint for Railway monitoring
 */

import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'shrish-finance-manager-bot'
  });
});

// Start the health check server
app.listen(PORT, () => {
  console.log(`Health check server running on port ${PORT}`);
});

export default app;
