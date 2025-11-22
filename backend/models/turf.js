const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./user');

const Turf = sequelize.define('Turf', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  owner_id: {
    type: DataTypes.INTEGER,
    references: {
      model: User,
      key: 'id',
    },
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  location: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  },
  price_per_hour: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  amenities: {
    type: DataTypes.JSON,
  },
  images: {
    type: DataTypes.JSON,
  },
});

Turf.belongsTo(User, { foreignKey: 'owner_id' });

module.exports = Turf;
