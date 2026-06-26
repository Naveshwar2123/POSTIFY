const express = require('express');
const router = express.Router();
const { generatePlan, getPlan, markDone } = require('../controllers/planController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/generate', authMiddleware, generatePlan);
router.get('/:userId', authMiddleware, getPlan);
router.put('/markdone', authMiddleware, markDone);

module.exports = router;
