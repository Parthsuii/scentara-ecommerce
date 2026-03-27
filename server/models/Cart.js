const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Cart = sequelize.define('Cart', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, unique: true, allowNull: false },
}, {
  tableName: 'carts',
  timestamps: true,
  underscored: true,
  updatedAt: false,
});

module.exports = Cart;
