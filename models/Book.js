/**
 * models/Book.js - Book Model (MVC Pattern)
 * Handles all database operations for the Books table.
 */
const pool = require('../db');

class Book {
    /**
     * Get all books with optional search filter
     * @param {string} search - Optional search term for title/author/category
     * @returns {Promise<Array>} List of books
     */
    static async findAll(search = null) {
        let query = 'SELECT * FROM books';
        const params = [];

        if (search && search.trim() !== '') {
            query += ` WHERE title ILIKE $1 OR author ILIKE $1 OR category ILIKE $1`;
            params.push(`%${search}%`);
        }

        query += ' ORDER BY id ASC';

        const result = await pool.query(query, params);
        return result.rows;
    }

    /**
     * Get a single book by its ID
     * @param {number} id - Book ID
     * @returns {Promise<Object|null>} Book object or null
     */
    static async findById(id) {
        const result = await pool.query('SELECT * FROM books WHERE id = $1', [id]);
        return result.rows[0] || null;
    }

    /**
     * Create a new book
     * @param {Object} book - Book data {title, author, isbn, category, total_copies}
     * @returns {Promise<Object>} Created book
     */
    static async create(book) {
        const { title, author, isbn, category, total_copies } = book;
        const result = await pool.query(
            `INSERT INTO books (title, author, isbn, category, total_copies, available_copies)
             VALUES ($1, $2, $3, $4, $5, $5)
             RETURNING *`,
            [title, author, isbn, category, total_copies]
        );
        return result.rows[0];
    }

    /**
     * Update a book by ID
     * @param {number} id - Book ID
     * @param {Object} book - Updated book data
     * @returns {Promise<Object>} Updated book
     */
    static async update(id, book) {
        const { title, author, isbn, category, total_copies, available_copies } = book;
        const result = await pool.query(
            `UPDATE books
             SET title = $1, author = $2, isbn = $3, category = $4, total_copies = $5, available_copies = $6
             WHERE id = $7
             RETURNING *`,
            [title, author, isbn, category, total_copies, available_copies, id]
        );
        return result.rows[0];
    }

    /**
     * Delete a book by ID
     * @param {number} id - Book ID
     * @returns {Promise<boolean>} True if deleted, false if not found
     */
    static async delete(id) {
        const result = await pool.query('DELETE FROM books WHERE id = $1 RETURNING *', [id]);
        return result.rowCount > 0;
    }

    /**
     * Update available copies by a delta (+1 or -1)
     * @param {number} id - Book ID
     * @param {number} delta - Amount to change (+1 or -1)
     * @returns {Promise<Object>} Updated book
     */
    static async updateAvailableCopies(id, delta) {
        const result = await pool.query(
            'UPDATE books SET available_copies = available_copies + $1 WHERE id = $2 RETURNING *',
            [delta, id]
        );
        return result.rows[0];
    }
}

module.exports = Book;
