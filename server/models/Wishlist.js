const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Wishlist = sequelize.define('Wishlist', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  product_id: { type: DataTypes.INTEGER, allowNull: false },
  added_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
}, {
  tableName: 'wishlists',
  timestamps: false,
  underscored: true,
  indexes: [{ unique: true, fields: ['user_id', 'product_id'] }],
});

module.exports = Wishlist;
