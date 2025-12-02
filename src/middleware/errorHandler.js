const logger = require('../utils/logger');

/**
 * Central error handling middleware.
 * Returns 400 for validation errors without leaking internal details.
 */
function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
  const status = err.status || 500;
  const message = status === 400 ? err.message : 'Internal Server Error';

  logger.error(`Error ${status}: ${err.message}`);

  res.status(status).json({ error: message });
}

module.exports = errorHandler;
