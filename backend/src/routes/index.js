const authRoutes = require('./auth.routes');
const complaintsRoutes = require('./complaints.routes');
const issuesRoutes = require('./issues.routes');
const mapRoutes = require('./map.routes');
const authorityRoutes = require('./authority.routes');
const roadsRoutes = require('./roads.routes');
const budgetRoutes = require('./budget.routes');
const contractorsRoutes = require('./contractors.routes');

const registerRoutes = (app) => {
  app.use('/api/auth', authRoutes);
  app.use('/api/complaints', complaintsRoutes);
  app.use('/api/issues', issuesRoutes);
  app.use('/api/map', mapRoutes);
  app.use('/api/authority', authorityRoutes);
  app.use('/api/roads', roadsRoutes);
  app.use('/api/budget', budgetRoutes);
  app.use('/api/contractors', contractorsRoutes);
};

module.exports = registerRoutes;
