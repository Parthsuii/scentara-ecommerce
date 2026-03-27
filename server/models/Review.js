const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Review = sequelize.define('Review', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  product_id: { type: DataTypes.INTEGER, allowNull: false },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  rating: { type: DataTypes.INTEGER, validate: { min: 1, max: 5 } },
  title: { type: DataTypes.STRING(200) },
  body: { type: DataTypes.TEXT },
}, {
  tableName: 'reviews',
  timestamps: true,
  underscored: true,
  updatedAt: false,
  indexes: [{ unique: true, fields: ['product_id', 'user_id'] }],
});

module.exports = Review;
