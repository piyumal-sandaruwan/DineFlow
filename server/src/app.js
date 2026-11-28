/**
 * Express application setup.
 * Configures middleware, routes, and error handling.
 * Does NOT start the server — that's done in server.js after DB connects.
 */
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const config = require('./config');
const routes = require('./routes');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// --------------- Global Middleware ---------------

// CORS — allow requests from the configured client URL
app.use(
  cors({
    origin: config.clientUrl,
    credentials: true,
  })
);

// Parse JSON request bodies
app.use(express.json({ limit: '10mb' }));

// Parse URL-encoded request bodies
app.use(express.urlencoded({ extended: true }));

// HTTP request logging (dev format in development)
if (config.nodeEnv === 'development') {
  app.use(morgan('dev'));
}

// --------------- API Routes ---------------

app.use('/api', routes);

// --------------- Error Handling ---------------

// Catch unmatched routes
app.use(notFound);

// Centralized error handler (must be last middleware)
app.use(errorHandler);

module.exports = app;
