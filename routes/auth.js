/**
 * routes/auth.js - Authentication Routes
 */
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { verifyToken } = require('../middlewares/auth');
const { authValidation, handleValidationErrors } = require('../middlewares/validators');

router.post('/register', authValidation.register, handleValidationErrors, authController.register);
router.post('/login', authValidation.login, handleValidationErrors, authController.login);
router.get('/me', verifyToken, authController.me);

module.exports = router;
