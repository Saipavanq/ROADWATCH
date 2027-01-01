const getAllowedOrigins = (env = process.env) => [
  'http://localhost',
  'http://localhost:5173',
  'http://localhost:5174',
  ...(env.CLIENT_URL || '').split(','),
  ...(env.CLIENT_URLS || '').split(','),
]
  .map((origin) => origin.trim())
  .filter(Boolean);

module.exports = { getAllowedOrigins };
