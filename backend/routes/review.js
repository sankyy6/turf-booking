const express = require('express');
const { createReview, getTurfReviews } = require('../controllers/reviewController');
const authMiddleware = require('../middlewares/auth');

const router = express.Router();

router.post('/', authMiddleware, createReview);
router.get('/:turf_id', getTurfReviews);

module.exports = router;
