
// Central configuration
const path = require('path');

require('dotenv').config({
  path: path.resolve(__dirname, '../.env')
});

const env = process.env.NODE_ENV || 'development';
const isProd = env === 'production';
const isTest = env === 'test';

if (isProd && !process.env.JWT_ACCESS_SECRET) {
  throw new Error('JWT_ACCESS_SECRET must be set in production');
}

if (isProd && !process.env.MONGO_URI) {
  throw new Error('MONGO_URI must be set in production');
}

module.exports = {
  env,
  isProd,
  isTest,
  port: Number(process.env.PORT) || 3000,
  mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/studio_booking',
  jwtAccessSecret: process.env.JWT_ACCESS_SECRET || 'dev-only-secret-change-me',
  accessTtl: '15m',
  refreshTtlMs: 7 * 24 * 60 * 60 * 1000,
  clientOrigins: (process.env.CLIENT_ORIGINS || 'http://localhost:5173')
    .split(',')
    .map(s => s.trim()),
  rateLimit: {
    global: isTest ? 100000 : 300,
    auth: isTest ? 100000 : 20
  },
  hours: { first: 9, last: 20 },
  seedOnStart: process.env.SEED_ON_START !== 'false'
};
