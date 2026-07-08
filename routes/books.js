/**
 * routes/books.js - Books API Routes
 */
const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const { verifyToken, requireRole } = require('../middlewares/auth');
const { bookValidation, handleValidationErrors } = require('../middlewares/validators');

// GET /api/books - List all books (public)
router.get('/', bookController.getAllBooks);

// GET /api/books/:id - Get a single book (public)
router.get('/:id', bookController.getBookById);

// POST /api/books - Create a new book (auth required)
router.post('/', verifyToken, requireRole('admin'), bookValidation.create, handleValidationErrors, bookController.createBook);

// PUT /api/books/:id - Update a book (auth required)
router.put('/:id', verifyToken, requireRole('admin'), bookValidation.update, handleValidationErrors, bookController.updateBook);

// DELETE /api/books/:id - Delete a book (auth required)
router.delete('/:id', verifyToken, requireRole('admin'), bookController.deleteBook);

module.exports = router;
