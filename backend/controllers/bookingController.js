const Razorpay = require('razorpay');
const crypto = require('crypto');
const Booking = require('../models/booking');
const Transaction = require('../models/transaction');
const Turf = require('../models/turf');

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

exports.createBooking = async (req, res) => {
  const { turf_id, date, time_slot } = req.body;

  try {
    const turf = await Turf.findByPk(turf_id);
    if (!turf) {
      return res.status(404).json({ message: 'Turf not found' });
    }

    const amount = turf.price_per_hour * 100; // Razorpay expects amount in paise

    const options = {
      amount,
      currency: 'INR',
      receipt: `receipt_booking_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);

    const booking = await Booking.create({
      user_id: req.userId,
      turf_id,
      date,
      time_slot,
      amount: turf.price_per_hour,
      payment_status: 'pending',
      booking_status: 'confirmed',
    });

    await Transaction.create({
      booking_id: booking.id,
      razorpay_order_id: order.id,
      status: 'created',
    });

    res.status(201).json({ order, booking });
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong' });
  }
};

exports.verifyPayment = async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  const shasum = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET);
  shasum.update(`${razorpay_order_id}|${razorpay_payment_id}`);
  const digest = shasum.digest('hex');

  if (digest !== razorpay_signature) {
    return res.status(400).json({ message: 'Invalid signature' });
  }

  try {
    const transaction = await Transaction.findOne({ where: { razorpay_order_id } });
    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    transaction.razorpay_payment_id = razorpay_payment_id;
    transaction.status = 'success';
    await transaction.save();

    const booking = await Booking.findByPk(transaction.booking_id);
    booking.payment_status = 'paid';
    await booking.save();

    res.status(200).json({ message: 'Payment successful' });
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong' });
  }
};

exports.getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.findAll({ where: { user_id: req.userId } });
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong' });
  }
};
