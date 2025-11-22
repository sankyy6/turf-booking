const express = require('express');
const {
  createBooking,
  verifyPayment,
  getUserBookings,
} = require('../controllers/bookingController');
const authMiddleware = require('../middlewares/auth');

const router = express.Router();

router.post('/', authMiddleware, createBooking);
router.post('/verify', authMiddleware, verifyPayment);
router.get('/', authMiddleware, getUserBookings);

module.exports = router;
