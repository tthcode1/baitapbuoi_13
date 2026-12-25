const express = require('express');
const controller = require('../controllers/userController');
const { authenticate } = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/me', authenticate, controller.getMe);
router.put('/me', authenticate, controller.updateMe);
router.get('/:nguoiDungId', controller.getUserById);
router.get('/:nguoiDungId/saved-images', controller.getSavedImages);
router.get('/:nguoiDungId/created-images', controller.getCreatedImages);

module.exports = router;
