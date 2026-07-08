/**
 * routes/members.js - Members API Routes
 */
const express = require('express');
const router = express.Router();
const memberController = require('../controllers/memberController');
const { verifyToken, requireRole } = require('../middlewares/auth');
const { memberValidation, handleValidationErrors } = require('../middlewares/validators');

router.get('/', memberController.getAllMembers);
router.get('/:id', memberController.getMemberById);
router.post('/', verifyToken, requireRole('admin'), memberValidation.create, handleValidationErrors, memberController.createMember);
router.put('/:id', verifyToken, requireRole('admin'), memberValidation.update, handleValidationErrors, memberController.updateMember);
router.delete('/:id', verifyToken, requireRole('admin'), memberController.deleteMember);

module.exports = router;
