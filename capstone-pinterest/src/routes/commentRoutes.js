const express = require('express');
const controller = require('../controllers/commentController');
const { authenticate } = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/:hinhId', controller.getCommentsByImageId);
router.post('/', authenticate, controller.createComment);

module.exports = router;
