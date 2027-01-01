const express = require('express');
const configureAppMiddleware = require('./middleware/app.middleware');
const registerErrorHandlers = require('./middleware/errorHandlers');
const registerRoutes = require('./routes');

const createApp = () => {
  const app = express();

  configureAppMiddleware(app);
  registerRoutes(app);

  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      service: 'RoadWatch API',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
    });
  });

  registerErrorHandlers(app);
  return app;
};

module.exports = createApp;
