const express = require('express');
const cors = require('cors');
require('dotenv').config();

const sequelize = require('./config/db');
const User = require('./models/user');
const Turf = require('./models/turf');
const Booking = require('./models/booking');
const Review = require('./models/review');
const Transaction = require('./models/transaction');
const authRoutes = require('./routes/auth');
const turfRoutes = require('./routes/turf');
const bookingRoutes = require('./routes/booking');
const reviewRoutes = require('./routes/review');
const adminRoutes = require('./routes/admin');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRoutes);
app.use('/api/turfs', turfRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/admin', adminRoutes);

const PORT = process.env.PORT || 3000;

sequelize
  .sync()
  .then(() => {
    console.log('Database synced');
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to sync database:', err);
  });
