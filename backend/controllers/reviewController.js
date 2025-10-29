const Review = require('../models/review');
const Booking = require('../models/booking');

exports.createReview = async (req, res) => {
  const { turf_id, rating, comment } = req.body;

  try {
    const completedBooking = await Booking.findOne({
      where: {
        user_id: req.userId,
        turf_id,
        booking_status: 'completed',
      },
    });

    if (!completedBooking) {
      return res.status(403).json({ message: 'You can only review turfs you have booked and played at.' });
    }

    const review = await Review.create({
      user_id: req.userId,
      turf_id,
      rating,
      comment,
    });
    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong' });
  }
};

exports.getTurfReviews = async (req, res) => {
  const { turf_id } = req.params;

  try {
    const reviews = await Review.findAll({ where: { turf_id } });
    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong' });
  }
};
