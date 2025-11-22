const User = require('../models/user');
const Turf = require('../models/turf');
const Booking = require('../models/booking');

// User Management
exports.getUsers = async (req, res) => {
  try {
    const users = await User.findAll({ attributes: { exclude: ['password'] } });
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong' });
  }
};

exports.deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    await user.destroy();
    res.status(200).json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong' });
  }
};

// Turf Management
exports.getAllTurfs = async (req, res) => {
    try {
      const turfs = await Turf.findAll();
      res.status(200).json(turfs);
    } catch (error) {
      res.status(500).json({ message: 'Something went wrong' });
    }
  };

  exports.deleteTurf = async (req, res) => {
    const { id } = req.params;
    try {
      const turf = await Turf.findByPk(id);
      if (!turf) {
        return res.status(404).json({ message: 'Turf not found' });
      }
      await turf.destroy();
      res.status(200).json({ message: 'Turf deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Something went wrong' });
    }
  };

// Booking Management
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.findAll();
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong' });
  }
};

exports.cancelBooking = async (req, res) => {
    const { id } = req.params;
    try {
      const booking = await Booking.findByPk(id);
      if (!booking) {
        return res.status(404).json({ message: 'Booking not found' });
      }
      booking.booking_status = 'canceled';
      await booking.save();
      res.status(200).json({ message: 'Booking canceled successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Something went wrong' });
    }
  };
