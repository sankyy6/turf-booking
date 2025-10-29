const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Booking = require('./booking');

const Transaction = sequelize.define('Transaction', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  booking_id: {
    type: DataTypes.INTEGER,
    references: {
      model: Booking,
      key: 'id',
    },
  },
  razorpay_payment_id: {
    type: DataTypes.STRING,
  },
  status: {
    type: DataTypes.ENUM('created', 'success', 'failed'),
  },
});

Transaction.belongsTo(Booking, { foreignKey: 'booking_id' });

module.exports = Transaction;
