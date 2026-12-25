const express = require('express');
const controller = require('../controllers/imageController');
const { authenticate } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

const router = express.Router();

router.get('/', controller.getAllImages);
router.get('/search', controller.searchImages);
router.get('/:hinhId', controller.getImageDetail);
router.get('/:hinhId/saved', authenticate, controller.checkImageSaved);
router.post('/:hinhId/save', authenticate, controller.toggleSaveImage);
router.post('/', authenticate, upload.single('file'), controller.createImage);
router.delete('/:hinhId', authenticate, controller.deleteImage);

module.exports = router;
