const path = require('path');
const cors = require('cors');
const express = require('express');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const { getAllowedOrigins } = require('../config/cors');

const configureAppMiddleware = (app) => {
  const allowedOrigins = getAllowedOrigins();

  app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
  app.use(cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  }));
  app.use(express.json({ limit: '20mb' }));
  app.use(express.urlencoded({ extended: true }));
  app.use(morgan('dev'));
  app.use('/uploads', express.static(path.resolve(__dirname, '../../uploads')));
  app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, max: 200 }));
};

module.exports = configureAppMiddleware;
