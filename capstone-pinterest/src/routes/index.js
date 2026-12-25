const express = require('express');
const authRoutes = require('./authRoutes');
const imageRoutes = require('./imageRoutes');
const commentRoutes = require('./commentRoutes');
const userRoutes = require('./userRoutes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/images', imageRoutes);
router.use('/comments', commentRoutes);
router.use('/users', userRoutes);

module.exports = router;
