const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/products/:id/reviews', reviewController.getReviews);
router.post('/products/:id/reviews', authMiddleware, reviewController.addReview);

module.exports = router;
