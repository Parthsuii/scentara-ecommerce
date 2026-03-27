const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(100), allowNull: false },
  email: { type: DataTypes.STRING(150), allowNull: false, unique: true },
  password: { type: DataTypes.TEXT, allowNull: false },
  role: { type: DataTypes.STRING(20), defaultValue: 'customer' },
  avatar: { type: DataTypes.TEXT },
  phone: { type: DataTypes.STRING(20) },
  is_verified: { type: DataTypes.BOOLEAN, defaultValue: false },
  verification_token: { type: DataTypes.STRING(255) },
  verification_token_expires: { type: DataTypes.DATE },
}, {
  tableName: 'users',
  timestamps: true,
  underscored: true,
});

module.exports = User;
