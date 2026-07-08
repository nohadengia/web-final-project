/**
 * middlewares/auth.js - Authentication & Authorization Middleware
 * JWT token verification and role-based access control.
 */
const jwt = require('jsonwebtoken');
const pool = require('../db');
const logger = require('../utils/logger');

/**
 * Middleware to verify JWT token from Authorization header
 * Adds decoded user info to req.user
 */
const verifyToken = async (req, res, next) => {
    try {
        // Get token from Authorization header: "Bearer <token>"
        const authHeader = req.headers.authorization;
        
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: 'Access denied. No token provided or invalid format.'
            });
        }

        const token = authHeader.split(' ')[1];

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Check if user still exists in database (security measure)
        const result = await pool.query('SELECT id, username, email, role FROM users WHERE id = $1', [decoded.userId]);
        
        if (result.rows.length === 0) {
            return res.status(401).json({
                success: false,
                message: 'User not found. Token may be invalid.'
            });
        }

        // Attach user info to request
        req.user = result.rows[0];
        
        next();
    } catch (error) {
        logger.error('JWT Verification Error:', error.message);
        return res.status(401).json({
            success: false,
            message: 'Invalid or expired token. Please log in again.'
        });
    }
};

/**
 * Middleware factory to require specific roles
 * @param  {...string} roles - Allowed roles (e.g., 'admin', 'user')
 * @returns {Function} Middleware function
 */
const requireRole = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: 'Forbidden: You do not have permission to perform this action.'
            });
        }
        next();
    };
};

module.exports = { verifyToken, requireRole };
