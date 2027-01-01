const { autoEscalateStalledComplaints } = require('../controllers/authority.controller');
const logger = require('../utils/logger');

const DEFAULT_INTERVAL_MS = 60 * 60 * 1000;

const startAutoEscalation = (intervalMs = DEFAULT_INTERVAL_MS) => {
  const timer = setInterval(async () => {
    try {
      const count = await autoEscalateStalledComplaints();
      if (count) logger.info(`Auto-escalated ${count} complaint(s)`);
    } catch (error) {
      logger.error('Auto-escalation job failed:', error);
    }
  }, intervalMs);

  return () => clearInterval(timer);
};

module.exports = { startAutoEscalation, DEFAULT_INTERVAL_MS };
