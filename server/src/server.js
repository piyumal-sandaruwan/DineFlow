/**
 * Server entry point.
 * Connects to MongoDB first, then starts the Express server.
 * The server starts ONLY after a successful database connection.
 */
const app = require('./app');
const config = require('./config');
const connectDB = require('./config/db');

const startServer = async () => {
  // Connect to MongoDB — exits process on failure
  await connectDB();

  // Start Express server only after successful DB connection
  app.listen(config.port, () => {
    console.log(`\nDineFlow API Server`);
    console.log(`  Environment: ${config.nodeEnv}`);
    console.log(`  Port:        ${config.port}`);
    console.log(`  Health:      http://localhost:${config.port}/api/health`);
    console.log(`  Client URL:  ${config.clientUrl}\n`);
  });
};

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection:', err.message);
  process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err.message);
  process.exit(1);
});

startServer();
