/**
 * controllers/authController.js - Authentication Controller
 * Handles registration and login.
 */
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../db');
const logger = require('../utils/logger');

// Register a new user
exports.register = async (req, res, next) => {
    try {
        const { username, email, password, role = 'user' } = req.body;

        // Hash the password
        const saltRounds = 10;
        const password_hash = await bcrypt.hash(password, saltRounds);

        // Insert user into database
        const result = await pool.query(
            'INSERT INTO users (username, email, password_hash, role) VALUES ($1, $2, $3, $4) RETURNING id, username, email, role',
            [username, email, password_hash, role]
        );

        const user = result.rows[0];

        logger.info(`New user registered: ${username}`);

        res.status(201).json({
            success: true,
            message: 'Registration successful',
            data: user
        });
    } catch (error) {
        // Handle unique constraint violations
        if (error.code === '23505') {
            return res.status(400).json({
                success: false,
                message: 'Username or email already exists'
            });
        }
        next(error);
    }
};

// Login user and return JWT
exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Find user by email
        const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        const user = result.rows[0];

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        // Compare passwords
        const isMatch = await bcrypt.compare(password, user.password_hash);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        // Generate JWT
        const token = jwt.sign(
            { userId: user.id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        logger.info(`User logged in: ${user.username}`);

        res.status(200).json({
            success: true,
            message: 'Login successful',
            data: {
                token,
                user: {
                    id: user.id,
                    username: user.username,
                    email: user.email,
                    role: user.role
                }
            }
        });
    } catch (error) {
        next(error);
    }
};

// Get current user (for token verification)
exports.me = async (req, res, next) => {
    try {
        // req.user is set by verifyToken middleware
        res.status(200).json({
            success: true,
            message: 'User profile retrieved',
            data: req.user
        });
    } catch (error) {
        next(error);
    }
};
