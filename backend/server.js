require('dotenv').config();

const http = require('http');
const createApp = require('./src/app');
const attachSocket = require('./src/socket');
const { startAutoEscalation } = require('./src/jobs/autoEscalation.job');
const logger = require('./src/utils/logger');

const startServer = (port = process.env.PORT || 5000) => {
  const app = createApp();
  const server = http.createServer(app);
  const io = attachSocket(server);
  app.set('io', io);
  const stopAutoEscalation = startAutoEscalation();

  server.listen(port, () => {
    logger.info(`RoadWatch API running on http://localhost:${port}`);
    logger.info('Socket.IO ready');
    logger.info(`Environment: ${process.env.NODE_ENV || 'development'}`);
    logger.info('Auto-escalation scheduler: every 1 hour');
  });

  return { app, server, io, stopAutoEscalation };
};

if (require.main === module) {
  startServer();
}

module.exports = { startServer };
