const express = require('express');
const router = express.Router();
const { getCaption, regenerateCaption } = require('../controllers/captionController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/:dayId', authMiddleware, getCaption);
router.post('/regenerate', authMiddleware, regenerateCaption);

module.exports = router;
