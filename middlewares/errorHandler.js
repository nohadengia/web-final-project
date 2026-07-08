/**
 * middlewares/errorHandler.js - Global Error Handling Middleware
 * Catches all errors and returns standardized JSON responses.
 */
const logger = require('../utils/logger');

const errorHandler = (err, req, res, next) => {
    // Log the error for server-side debugging
    logger.error(err.message, { 
        stack: err.stack,
        method: req.method,
        url: req.originalUrl 
    });

    // Default to 500 if status code not set
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

    res.status(statusCode).json({
        success: false,
        message: err.message || 'Internal Server Error',
        // Only include stack in development
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
};

module.exports = errorHandler;
