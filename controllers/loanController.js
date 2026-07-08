/**
 * controllers/loanController.js - Loan Controller
 */
const Loan = require('../models/Loan');
const Book = require('../models/Book');

exports.getAllLoans = async (req, res, next) => {
    try {
        const loans = await Loan.findAll();
        res.status(200).json({
            success: true,
            message: 'Loans retrieved successfully',
            data: loans
        });
    } catch (error) {
        next(error);
    }
};

exports.getOverdueLoans = async (req, res, next) => {
    try {
        const { overdue, summary } = await Loan.findOverdue();
        res.status(200).json({
            success: true,
            message: 'Overdue loans retrieved successfully',
            data: { overdue, summary }
        });
    } catch (error) {
        next(error);
    }
};

exports.createLoan = async (req, res, next) => {
    try {
        const { book_id, member_id, due_date } = req.body;

        const book = await Book.findById(book_id);
        if (!book) {
            return res.status(404).json({
                success: false,
                message: 'Book not found'
            });
        }
        if (book.available_copies <= 0) {
            return res.status(400).json({
                success: false,
                message: 'No available copies of this book'
            });
        }

        const loan = await Loan.create({ book_id, member_id, due_date });
        await Book.updateAvailableCopies(book_id, -1);

        res.status(201).json({
            success: true,
            message: 'Book borrowed successfully',
            data: loan
        });
    } catch (error) {
        next(error);
    }
};

exports.returnBook = async (req, res, next) => {
    try {
        const loan = await Loan.findById(req.params.id);
        if (!loan) {
            return res.status(404).json({
                success: false,
                message: 'Loan not found'
            });
        }
        if (loan.status === 'Returned') {
            return res.status(400).json({
                success: false,
                message: 'Book was already returned'
            });
        }

        await Loan.returnBook(req.params.id);
        await Book.updateAvailableCopies(loan.book_id, 1);

        res.status(200).json({
            success: true,
            message: 'Book returned successfully',
            data: null
        });
    } catch (error) {
        next(error);
    }
};

exports.getDashboardStats = async (req, res, next) => {
    try {
        const stats = await Loan.getDashboardStats();
        res.status(200).json({
            success: true,
            message: 'Dashboard stats retrieved successfully',
            data: stats
        });
    } catch (error) {
        next(error);
    }
};
