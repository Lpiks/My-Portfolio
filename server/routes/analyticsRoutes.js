const express = require('express');
const router = express.Router();
const { trackVisit, updateDuration, getAnalyticsSummary, clearAnalytics, getGA4Summary } = require('../controllers/analyticsController');
const { protect } = require('../middleware/authMiddleware');

router.post('/track', trackVisit);
router.post('/duration', updateDuration);
router.get('/summary', protect, getAnalyticsSummary);
router.get('/ga4', protect, getGA4Summary);
router.delete('/clear', protect, clearAnalytics);

module.exports = router;
