/**
 * Health check controller.
 * Returns API status and MongoDB connection state.
 */
const mongoose = require('mongoose');

/**
 * GET /api/health
 * Returns the health status of the API and database connection.
 */
const getHealth = (req, res) => {
  const dbStates = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };

  const dbState = mongoose.connection.readyState;

  res.status(200).json({
    success: true,
    message: 'DineFlow API is running',
    data: {
      status: 'ok',
      environment: process.env.NODE_ENV || 'development',
      database: dbStates[dbState] || 'unknown',
      timestamp: new Date().toISOString(),
    },
  });
};

module.exports = { getHealth };
