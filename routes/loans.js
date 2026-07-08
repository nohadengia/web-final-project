/**
 * routes/loans.js - Loans API Routes
 */
const express = require('express');
const router = express.Router();
const loanController = require('../controllers/loanController');
const { verifyToken, requireRole } = require('../middlewares/auth');
const { loanValidation, handleValidationErrors } = require('../middlewares/validators');

router.get('/', loanController.getAllLoans);
router.get('/overdue', loanController.getOverdueLoans);
router.get('/stats', loanController.getDashboardStats);
router.post('/', verifyToken, requireRole('admin'), loanValidation.create, handleValidationErrors, loanController.createLoan);
router.put('/:id/return', verifyToken, requireRole('admin'), loanValidation.returnBook, handleValidationErrors, loanController.returnBook);

module.exports = router;
