const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Brand = sequelize.define('Brand', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(100), unique: true, allowNull: false },
  logo_url: { type: DataTypes.TEXT },
  origin: { type: DataTypes.STRING(100) },
}, {
  tableName: 'brands',
  timestamps: false,
  underscored: true,
});

module.exports = Brand;
