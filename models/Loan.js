/**
 * models/Loan.js - Loan Model (MVC Pattern)
 * Handles all database operations for the Loans table.
 */
const pool = require('../db');
const { FINE_PER_DAY } = require('../config');

class Loan {
    /**
     * Get all loans with book and member details
     * Calculates fine for each overdue loan
     * @returns {Promise<Array>} List of loans with book/member info
     */
    static async findAll() {
        const result = await pool.query(`
            SELECT loans.*, books.title AS book_title, members.full_name AS member_name,
                   CASE WHEN loans.status = 'Borrowed' AND loans.due_date < CURRENT_DATE
                        THEN (CURRENT_DATE - loans.due_date)
                        ELSE 0 END AS days_late
            FROM loans
            JOIN books ON loans.book_id = books.id
            JOIN members ON loans.member_id = members.id
            ORDER BY loans.id DESC
        `);

        return result.rows.map(loan => {
            loan.fine = loan.days_late * FINE_PER_DAY;
            return loan;
        });
    }

    /**
     * Get all overdue loans with fine calculations
     * @returns {Promise<Object>} Object containing {overdue, summary}
     */
    static async findOverdue() {
        const result = await pool.query(`
            SELECT loans.id, books.title AS book_title,
                   members.id AS member_id, members.full_name AS member_name,
                   loans.due_date, (CURRENT_DATE - loans.due_date) AS days_late
            FROM loans
            JOIN books ON loans.book_id = books.id
            JOIN members ON loans.member_id = members.id
            WHERE loans.status = 'Borrowed' AND loans.due_date < CURRENT_DATE
            ORDER BY days_late DESC
        `);

        const overdue = result.rows.map(row => {
            row.fine = row.days_late * FINE_PER_DAY;
            return row;
        });

        // Calculate summary per student
        const studentTotals = {};
        overdue.forEach(item => {
            if (!studentTotals[item.member_id]) {
                studentTotals[item.member_id] = { name: item.member_name, books: 0, totalFine: 0 };
            }
            studentTotals[item.member_id].books += 1;
            studentTotals[item.member_id].totalFine += item.fine;
        });
        const summary = Object.values(studentTotals);

        return { overdue, summary };
    }

    /**
     * Get a single loan by ID
     * @param {number} id - Loan ID
     * @returns {Promise<Object|null>} Loan object or null
     */
    static async findById(id) {
        const result = await pool.query('SELECT * FROM loans WHERE id = $1', [id]);
        return result.rows[0] || null;
    }

    /**
     * Create a new loan (borrow a book)
     * @param {Object} loan - {book_id, member_id, due_date}
     * @returns {Promise<Object>} Created loan
     */
    static async create(loan) {
        const { book_id, member_id, due_date } = loan;
        const result = await pool.query(
            "INSERT INTO loans (book_id, member_id, due_date, status) VALUES ($1, $2, $3, 'Borrowed') RETURNING *",
            [book_id, member_id, due_date]
        );
        return result.rows[0];
    }

    /**
     * Mark a loan as returned
     * @param {number} id - Loan ID
     * @returns {Promise<Object>} Updated loan
     */
    static async returnBook(id) {
        const result = await pool.query(
            "UPDATE loans SET status = 'Returned', return_date = CURRENT_DATE WHERE id = $1 RETURNING *",
            [id]
        );
        return result.rows[0];
    }

    /**
     * Get statistics for the dashboard
     * @returns {Promise<Object>} {totalBooks, totalMembers, borrowedBooks, overdueBooks, totalFines}
     */
    static async getDashboardStats() {
        const books = await pool.query('SELECT COUNT(*) FROM books');
        const members = await pool.query('SELECT COUNT(*) FROM members');
        const borrowed = await pool.query("SELECT COUNT(*) FROM loans WHERE status = 'Borrowed'");
        const overdue = await pool.query(
            "SELECT COUNT(*) FROM loans WHERE status = 'Borrowed' AND due_date < CURRENT_DATE"
        );
        const fineDays = await pool.query(
            "SELECT COALESCE(SUM(CURRENT_DATE - due_date), 0) AS days FROM loans WHERE status = 'Borrowed' AND due_date < CURRENT_DATE"
        );
        const totalFines = Number(fineDays.rows[0].days) * FINE_PER_DAY;

        return {
            totalBooks: books.rows[0].count,
            totalMembers: members.rows[0].count,
            borrowedBooks: borrowed.rows[0].count,
            overdueBooks: overdue.rows[0].count,
            totalFines
        };
    }
}

module.exports = Loan;
