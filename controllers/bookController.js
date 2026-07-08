/**
 * controllers/bookController.js - Book Controller
 * Handles HTTP requests and responses for Books resource.
 */
const Book = require('../models/Book');

// GET /api/books - List all books
exports.getAllBooks = async (req, res, next) => {
    try {
        const search = req.query.search;
        const books = await Book.findAll(search);
        res.status(200).json({
            success: true,
            message: 'Books retrieved successfully',
            data: books
        });
    } catch (error) {
        next(error);
    }
};

// GET /api/books/:id - Get a single book
exports.getBookById = async (req, res, next) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) {
            return res.status(404).json({
                success: false,
                message: 'Book not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'Book retrieved successfully',
            data: book
        });
    } catch (error) {
        next(error);
    }
};

// POST /api/books - Create a new book
exports.createBook = async (req, res, next) => {
    try {
        const book = await Book.create(req.body);
        res.status(201).json({
            success: true,
            message: 'Book created successfully',
            data: book
        });
    } catch (error) {
        next(error);
    }
};

// PUT /api/books/:id - Update a book
exports.updateBook = async (req, res, next) => {
    try {
        const book = await Book.update(req.params.id, req.body);
        if (!book) {
            return res.status(404).json({
                success: false,
                message: 'Book not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'Book updated successfully',
            data: book
        });
    } catch (error) {
        next(error);
    }
};

// DELETE /api/books/:id - Delete a book
exports.deleteBook = async (req, res, next) => {
    try {
        const deleted = await Book.delete(req.params.id);
        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: 'Book not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'Book deleted successfully',
            data: null
        });
    } catch (error) {
        next(error);
    }
};
