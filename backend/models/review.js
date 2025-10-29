const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./user');
const Turf = require('./turf');

const Review = sequelize.define('Review', {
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
  rating: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1,
      max: 5,
    },
  },
  comment: {
    type: DataTypes.TEXT,
  },
});

Review.belongsTo(User, { foreignKey: 'user_id' });
Review.belongsTo(Turf, { foreignKey: 'turf_id' });

module.exports = Review;
