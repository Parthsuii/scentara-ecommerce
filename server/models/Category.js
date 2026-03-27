const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Category = sequelize.define('Category', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(100), allowNull: false },
  slug: { type: DataTypes.STRING(120), unique: true, allowNull: false },
  image_url: { type: DataTypes.TEXT },
  description: { type: DataTypes.TEXT },
}, {
  tableName: 'categories',
  timestamps: false,
  underscored: true,
});

module.exports = Category;
