const { Product, Category, Brand, ProductImage, Review } = require('../models');
const { Op } = require('sequelize');

exports.getProducts = async (req, res, next) => {
  try {
    const { category, brand, gender, min_price, max_price, concentration, sort, search, page = 1, limit = 12 } = req.query;
    const where = { is_active: true };

    if (gender) where.gender = gender;
    if (concentration) where.concentration = concentration;
    if (min_price && max_price) where.price = { [Op.between]: [min_price, max_price] };
    if (search) where.name = { [Op.iLike]: `%${search}%` };

    const include = [
      { model: ProductImage, as: 'images', attributes: ['image_url', 'is_primary'] },
      { model: Category, as: 'category', attributes: ['name', 'slug'] },
      { model: Brand, as: 'brand', attributes: ['name'] }
    ];

    if (category) {
      include[1].where = { slug: category };
    }
    if (brand) {
      include[2].where = { name: brand };
    }

    let order = [['created_at', 'DESC']];
    if (sort === 'price_asc') order = [['price', 'ASC']];
    if (sort === 'price_desc') order = [['price', 'DESC']];

    const offset = (page - 1) * limit;

    const { count, rows } = await Product.findAndCountAll({
      where, include, order, limit: parseInt(limit), offset: parseInt(offset), distinct: true
    });

    res.json({
      success: true,
      message: 'Products fetched successfully',
      data: rows,
      pagination: { page: parseInt(page), limit: parseInt(limit), total: count, pages: Math.ceil(count / limit) }
    });
  } catch (error) {
    next(error);
  }
};

exports.getProductBySlug = async (req, res, next) => {
  try {
    const product = await Product.findOne({
      where: { slug: req.params.slug, is_active: true },
      include: [
        { model: ProductImage, as: 'images' },
        { model: Category, as: 'category' },
        { model: Brand, as: 'brand' },
        { model: Review, as: 'reviews' }
      ]
    });
    if (!product) return res.status(404).json({ success: false, message: 'Product not found', error: 'NOT_FOUND' });
    res.json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

exports.getFeaturedProducts = async (req, res, next) => {
  try {
    const products = await Product.findAll({
      where: { is_featured: true, is_active: true },
      limit: 8,
      include: [{ model: ProductImage, as: 'images' }]
    });
    res.json({ success: true, data: products });
  } catch (error) {
    next(error);
  }
};
