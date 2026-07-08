/**
 * ACT College Library Management System - REST API
 * Entry point. Sets up Express server, middleware, and routes.
 */
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const logger = require('./utils/logger');
const errorHandler = require('./middlewares/errorHandler');

// Import route modules (these now return JSON, not HTML)
const authRoutes = require('./routes/auth');
const bookRoutes = require('./routes/books');
const memberRoutes = require('./routes/members');
const loanRoutes = require('./routes/loans');

const app = express();
const PORT = process.env.PORT || 3002;

// ====== Middleware ======
// Serve static files from frontend directory
app.use(express.static('frontend'));

// Enable CORS for all origins (separate frontend)
app.use(cors());

// Parse JSON request bodies (required for REST API)
app.use(express.json());

// HTTP request logging (using morgan)
app.use(morgan('combined', { stream: { write: message => logger.info(message.trim()) } }));

// ====== API Routes ======
const API_PREFIX = '/api';

// Health check / root
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'ACT College Library Management System API',
        version: '2.0.0',
        endpoints: {
            auth: `${API_PREFIX}/auth`,
            books: `${API_PREFIX}/books`,
            members: `${API_PREFIX}/members`,
            loans: `${API_PREFIX}/loans`
        }
    });
});

// Mount route modules
app.use(`${API_PREFIX}/auth`, authRoutes);
app.use(`${API_PREFIX}/books`, bookRoutes);
app.use(`${API_PREFIX}/members`, memberRoutes);
app.use(`${API_PREFIX}/loans`, loanRoutes);

// ====== Error Handling ======
// Global error handler (MUST be last middleware)
app.use(errorHandler);

// Start the server
app.listen(PORT, () => {
    logger.info(`Server running on http://localhost:${PORT}`);
    logger.info(`API is available at http://localhost:${PORT}${API_PREFIX}`);
});

module.exports = app;
