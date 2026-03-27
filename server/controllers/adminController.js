const { Order, User, Product } = require('../models');

exports.getDashboardStats = async (req, res, next) => {
  try {
    const totalOrders = await Order.count();
    const totalUsers = await User.count({ where: { role: 'customer' } });
    const totalProducts = await Product.count();
    const totalRevenue = await Order.sum('total', { where: { status: 'delivered' } });

    res.json({
      success: true,
      data: { orders: totalOrders, users: totalUsers, products: totalProducts, revenue: totalRevenue || 0 }
    });
  } catch (error) {
    next(error);
  }
};

exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const order = await Order.findByPk(id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    
    order.status = status;
    await order.save();
    
    // Future: send email notification based on status
    res.json({ success: true, message: 'Order status updated', data: order });
  } catch (error) {
    next(error);
  }
};
