const express = require('express');
const {
  getUsers,
  deleteUser,
  getAllTurfs,
  deleteTurf,
  getAllBookings,
  cancelBooking,
} = require('../controllers/adminController');
const authMiddleware = require('../middlewares/auth');
const isAdminMiddleware = require('../middlewares/isAdmin');

const router = express.Router();

router.use(authMiddleware);
router.use(isAdminMiddleware);

// User Management
router.get('/users', getUsers);
router.delete('/users/:id', deleteUser);

// Turf Management
router.get('/turfs', getAllTurfs);
router.delete('/turfs/:id', deleteTurf);

// Booking Management
router.get('/bookings', getAllBookings);
router.put('/bookings/:id/cancel', cancelBooking);


module.exports = router;
