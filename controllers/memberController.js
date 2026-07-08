/**
 * controllers/memberController.js - Member Controller
 */
const Member = require('../models/Member');

exports.getAllMembers = async (req, res, next) => {
    try {
        const search = req.query.search;
        const members = await Member.findAll(search);
        res.status(200).json({
            success: true,
            message: 'Members retrieved successfully',
            data: members
        });
    } catch (error) {
        next(error);
    }
};

exports.getMemberById = async (req, res, next) => {
    try {
        const member = await Member.findById(req.params.id);
        if (!member) {
            return res.status(404).json({
                success: false,
                message: 'Member not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'Member retrieved successfully',
            data: member
        });
    } catch (error) {
        next(error);
    }
};

exports.createMember = async (req, res, next) => {
    try {
        const member = await Member.create(req.body);
        res.status(201).json({
            success: true,
            message: 'Member created successfully',
            data: member
        });
    } catch (error) {
        next(error);
    }
};

exports.updateMember = async (req, res, next) => {
    try {
        const member = await Member.update(req.params.id, req.body);
        if (!member) {
            return res.status(404).json({
                success: false,
                message: 'Member not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'Member updated successfully',
            data: member
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteMember = async (req, res, next) => {
    try {
        const deleted = await Member.delete(req.params.id);
        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: 'Member not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'Member deleted successfully',
            data: null
        });
    } catch (error) {
        next(error);
    }
};
