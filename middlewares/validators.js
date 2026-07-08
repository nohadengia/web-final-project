/**
 * middlewares/validators.js - Input Validation Rules
 * Central place for all express-validator rules for the API.
 */
const { body, param, validationResult } = require('express-validator');

// ====== BOOKS ======
const bookValidation = {
    create: [
        body('title').notEmpty().withMessage('Title is required').trim(),
        body('author').notEmpty().withMessage('Author is required').trim(),
        body('isbn').optional().trim(),
        body('category').optional().trim(),
        body('total_copies').isInt({ min: 1 }).withMessage('Total copies must be a positive integer')
    ],
    update: [
        param('id').isInt().withMessage('Invalid book ID'),
        body('title').optional().notEmpty().withMessage('Title cannot be empty').trim(),
        body('author').optional().notEmpty().withMessage('Author cannot be empty').trim(),
        body('total_copies').optional().isInt({ min: 1 }).withMessage('Total copies must be a positive integer'),
        body('available_copies').optional().isInt({ min: 0 }).withMessage('Available copies cannot be negative')
    ]
};

// ====== MEMBERS ======
const memberValidation = {
    create: [
        body('full_name').notEmpty().withMessage('Full name is required').trim(),
        body('email').optional().isEmail().withMessage('Invalid email format').trim(),
        body('phone').optional().trim(),
        body('member_type').optional().trim().isIn(['Student', 'Teacher', 'Staff']).withMessage('Member type must be Student, Teacher, or Staff')
    ],
    update: [
        param('id').isInt().withMessage('Invalid member ID'),
        body('full_name').optional().notEmpty().withMessage('Full name cannot be empty').trim(),
        body('email').optional().isEmail().withMessage('Invalid email format').trim(),
        body('member_type').optional().isIn(['Student', 'Teacher', 'Staff']).withMessage('Member type must be Student, Teacher, or Staff')
    ]
};

// ====== LOANS ======
const loanValidation = {
    create: [
        body('book_id').isInt().withMessage('Book ID is required and must be an integer'),
        body('member_id').isInt().withMessage('Member ID is required and must be an integer'),
        body('due_date').isDate().withMessage('Due date must be a valid date (YYYY-MM-DD)')
    ],
    returnBook: [
        param('id').isInt().withMessage('Invalid loan ID')
    ]
};

// ====== AUTH ======
const authValidation = {
    register: [
        body('username').notEmpty().withMessage('Username is required').trim().isLength({ min: 3 }).withMessage('Username must be at least 3 characters'),
        body('email').notEmpty().withMessage('Email is required').isEmail().withMessage('Invalid email format').trim(),
        body('password').notEmpty().withMessage('Password is required').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
        body('role').optional().isIn(['admin', 'user']).withMessage('Role must be admin or user')
    ],
    login: [
        body('email').notEmpty().withMessage('Email is required').isEmail().withMessage('Invalid email format'),
        body('password').notEmpty().withMessage('Password is required')
    ]
};

/**
 * Middleware to handle validation errors
 * Must be placed after the validation rules in route definitions
 */
const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: errors.array().map(err => ({
                field: err.path,
                message: err.msg
            }))
        });
    }
    next();
};

module.exports = {
    bookValidation,
    memberValidation,
    loanValidation,
    authValidation,
    handleValidationErrors
};
