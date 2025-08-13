const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

const {
  register, login, getMe, updateProfile,
  changePassword, deleteUser, sendResetCode, uploadAvatar
} = require('../controllers/userController');

const { authenticateToken, isAdmin } = require('../middlewares/auth');

router.post('/register', register);
router.post('/login', login);
router.get('/me', authenticateToken, getMe);
router.put('/update', authenticateToken, updateProfile);
router.put('/change-password', authenticateToken, changePassword);
router.delete('/:id', authenticateToken, isAdmin, deleteUser);
router.post('/reset-password', sendResetCode);
router.post('/upload-avatar', authenticateToken, upload.single('avatar'), uploadAvatar);

module.exports = router;
