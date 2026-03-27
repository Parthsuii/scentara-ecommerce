const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Product = sequelize.define('Product', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(200), allowNull: false },
  slug: { type: DataTypes.STRING(220), unique: true, allowNull: false },
  description: { type: DataTypes.TEXT },
  price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  discount_price: { type: DataTypes.DECIMAL(10, 2) },
  stock: { type: DataTypes.INTEGER, defaultValue: 0 },
  sku: { type: DataTypes.STRING(100), unique: true },
  category_id: { type: DataTypes.INTEGER },
  brand_id: { type: DataTypes.INTEGER },
  gender: { type: DataTypes.STRING(20) },
  size_ml: { type: DataTypes.INTEGER },
  concentration: { type: DataTypes.STRING(50) },
  notes_top: { type: DataTypes.ARRAY(DataTypes.STRING) },
  notes_heart: { type: DataTypes.ARRAY(DataTypes.STRING) },
  notes_base: { type: DataTypes.ARRAY(DataTypes.STRING) },
  is_featured: { type: DataTypes.BOOLEAN, defaultValue: false },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
  image_url: { type: DataTypes.TEXT },
}, {
  tableName: 'products',
  timestamps: true,
  underscored: true,
});

module.exports = Product;
