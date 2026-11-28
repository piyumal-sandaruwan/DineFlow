/**
 * Centralized configuration module.
 * Reads environment variables and exports a single config object.
 */
const dotenv = require('dotenv');
const path = require('path');

// Load .env from server root (one level above src/)
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

// Append default database name if the URI doesn't already specify one
const rawUri = process.env.MONGODB_URI || '';
const mongodbUri = rawUri && !rawUri.includes('.mongodb.net/')
  ? `${rawUri}/dineflow`
  : rawUri;

const config = {
  port: parseInt(process.env.PORT, 10) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongodbUri,
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  jwtSecret: process.env.JWT_SECRET || 'default_dev_secret',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
};

// Validate required configuration
if (!config.mongodbUri || !process.env.MONGODB_URI) {
  console.error('FATAL: MONGODB_URI is not defined in environment variables.');
  process.exit(1);
}

module.exports = config;
