const { Coupon } = require('../models');
const { Op } = require('sequelize');

exports.validateCoupon = async (req, res, next) => {
  try {
    const { code, cartTotal } = req.body;
    const coupon = await Coupon.findOne({ where: { code, is_active: true } });

    if (!coupon) return res.status(404).json({ success: false, message: 'Invalid or inactive coupon' });
    if (coupon.expires_at && new Date() > new Date(coupon.expires_at)) {
      return res.status(400).json({ success: false, message: 'Coupon expired' });
    }
    if (coupon.max_uses && coupon.used_count >= coupon.max_uses) {
      return res.status(400).json({ success: false, message: 'Coupon usage limit reached' });
    }
    if (parseFloat(cartTotal) < parseFloat(coupon.min_order_value)) {
      return res.status(400).json({ success: false, message: `Minimum order value for this coupon is $${coupon.min_order_value}` });
    }

    res.json({ success: true, data: coupon });
  } catch (error) {
    next(error);
  }
};
