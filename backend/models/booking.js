const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./user');
const Turf = require('./turf');

const Booking = sequelize.define('Booking', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  user_id: {
    type: DataTypes.INTEGER,
    references: {
      model: User,
      key: 'id',
    },
  },
  turf_id: {
    type: DataTypes.INTEGER,
    references: {
      model: Turf,
      key: 'id',
    },
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  time_slot: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  payment_status: {
    type: DataTypes.ENUM('pending', 'paid', 'failed'),
    defaultValue: 'pending',
  },
  booking_status: {
    type: DataTypes.ENUM('confirmed', 'canceled', 'completed'),
    defaultValue: 'confirmed',
  },
});

Booking.belongsTo(User, { foreignKey: 'user_id' });
Booking.belongsTo(Turf, { foreignKey: 'turf_id' });

module.exports = Booking;
