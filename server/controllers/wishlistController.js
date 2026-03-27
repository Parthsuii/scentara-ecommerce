const { Wishlist, Product, ProductImage } = require('../models');

exports.getWishlist = async (req, res, next) => {
  try {
    const list = await Wishlist.findAll({
      where: { user_id: req.user.id },
      include: [{ model: Product, as: 'product', include: [{ model: ProductImage, as: 'images' }] }]
    });
    res.json({ success: true, data: list });
  } catch (error) {
    next(error);
  }
};

exports.toggleWishlist = async (req, res, next) => {
  try {
    const user_id = req.user.id;
    const product_id = req.params.productId;

    const existing = await Wishlist.findOne({ where: { user_id, product_id } });
    if (existing) {
      await existing.destroy();
      return res.json({ success: true, message: 'Removed from wishlist' });
    } else {
      await Wishlist.create({ user_id, product_id });
      return res.status(201).json({ success: true, message: 'Added to wishlist' });
    }
  } catch (error) {
    next(error);
  }
};
