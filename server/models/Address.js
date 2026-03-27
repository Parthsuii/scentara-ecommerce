const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Address = sequelize.define('Address', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  label: { type: DataTypes.STRING(50) },
  address_line1: { type: DataTypes.TEXT, allowNull: false },
  address_line2: { type: DataTypes.TEXT },
  city: { type: DataTypes.STRING(100), allowNull: false },
  state: { type: DataTypes.STRING(100) },
  postal_code: { type: DataTypes.STRING(20), allowNull: false },
  country: { type: DataTypes.STRING(100), allowNull: false },
  is_default: { type: DataTypes.BOOLEAN, defaultValue: false },
}, {
  tableName: 'addresses',
  timestamps: false,
  underscored: true,
});

module.exports = Address;
