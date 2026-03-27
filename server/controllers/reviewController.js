const { Review, Product, User } = require('../models');

exports.getReviews = async (req, res, next) => {
  try {
    const reviews = await Review.findAll({
      where: { product_id: req.params.id },
      include: [{ model: User, as: 'user', attributes: ['name', 'avatar'] }],
      order: [['created_at', 'DESC']]
    });
    res.json({ success: true, data: reviews });
  } catch (error) {
    next(error);
  }
};

exports.addReview = async (req, res, next) => {
  try {
    const product_id = req.params.id;
    const user_id = req.user.id;
    const { rating, title, body } = req.body;

    const existingReview = await Review.findOne({ where: { product_id, user_id } });
    if (existingReview) {
      return res.status(400).json({ success: false, message: 'You already reviewed this product' });
    }

    const review = await Review.create({ product_id, user_id, rating, title, body });
    res.status(201).json({ success: true, message: 'Review added', data: review });
  } catch (error) {
    next(error);
  }
};
