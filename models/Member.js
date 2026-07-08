/**
 * models/Member.js - Member Model (MVC Pattern)
 * Handles all database operations for the Members table.
 */
const pool = require('../db');

class Member {
    /**
     * Get all members with optional search filter
     * @param {string} search - Optional search term
     * @returns {Promise<Array>} List of members
     */
    static async findAll(search = null) {
        let query = 'SELECT * FROM members';
        const params = [];

        if (search && search.trim() !== '') {
            query += ` WHERE full_name ILIKE $1 OR email ILIKE $1 OR member_type ILIKE $1`;
            params.push(`%${search}%`);
        }

        query += ' ORDER BY id ASC';

        const result = await pool.query(query, params);
        return result.rows;
    }

    /**
     * Get a single member by ID
     * @param {number} id - Member ID
     * @returns {Promise<Object|null>} Member object or null
     */
    static async findById(id) {
        const result = await pool.query('SELECT * FROM members WHERE id = $1', [id]);
        return result.rows[0] || null;
    }

    /**
     * Create a new member
     * @param {Object} member - Member data
     * @returns {Promise<Object>} Created member
     */
    static async create(member) {
        const { full_name, email, phone, member_type } = member;
        const result = await pool.query(
            'INSERT INTO members (full_name, email, phone, member_type) VALUES ($1, $2, $3, $4) RETURNING *',
            [full_name, email, phone, member_type]
        );
        return result.rows[0];
    }

    /**
     * Update a member by ID
     * @param {number} id - Member ID
     * @param {Object} member - Updated member data
     * @returns {Promise<Object>} Updated member
     */
    static async update(id, member) {
        const { full_name, email, phone, member_type } = member;
        const result = await pool.query(
            'UPDATE members SET full_name = $1, email = $2, phone = $3, member_type = $4 WHERE id = $5 RETURNING *',
            [full_name, email, phone, member_type, id]
        );
        return result.rows[0];
    }

    /**
     * Delete a member by ID
     * @param {number} id - Member ID
     * @returns {Promise<boolean>} True if deleted
     */
    static async delete(id) {
        const result = await pool.query('DELETE FROM members WHERE id = $1 RETURNING *', [id]);
        return result.rowCount > 0;
    }
}

module.exports = Member;
