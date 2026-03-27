const { Order, OrderItem, Cart, CartItem, Product, Address } = require('../models');
const { sequelize } = require('../config/db');

exports.placeOrder = async (req, res, next) => {
  const transaction = await sequelize.transaction();
  try {
    const user_id = req.user.id;
    const { address_id, payment_method, discount = 0, shipping_fee = 0, notes } = req.body;

    // Get Cart
    const cart = await Cart.findOne({
      where: { user_id },
      include: [{ model: CartItem, as: 'items', include: [{ model: Product, as: 'product' }] }]
    });

    if (!cart || cart.items.length === 0) {
      await transaction.rollback();
      return res.status(400).json({ success: false, message: 'Cart is empty' });
    }

    // Calculate totals
    let subtotal = 0;
    cart.items.forEach(item => {
      subtotal += item.quantity * parseFloat(item.product.discount_price || item.product.price);
    });
    const total = subtotal - discount + shipping_fee;

    // Create Order
    const order = await Order.create({
      user_id, address_id, payment_method, subtotal, discount, shipping_fee, total, notes
    }, { transaction });

    // Create Order Items
    const orderItemsData = cart.items.map(item => ({
      order_id: order.id,
      product_id: item.product_id,
      quantity: item.quantity,
      unit_price: parseFloat(item.product.discount_price || item.product.price),
      total_price: item.quantity * parseFloat(item.product.discount_price || item.product.price)
    }));
    await OrderItem.bulkCreate(orderItemsData, { transaction });

    // Clear Cart
    await CartItem.destroy({ where: { cart_id: cart.id }, transaction });

    await transaction.commit();
    res.status(201).json({ success: true, message: 'Order placed successfully', data: order });
  } catch (error) {
    await transaction.rollback();
    next(error);
  }
};

exports.getOrderHistory = async (req, res, next) => {
  try {
    const user_id = req.user.id;
    const orders = await Order.findAll({
      where: { user_id },
      include: [{ model: OrderItem, as: 'items', include: [{ model: Product, as: 'product' }] }],
      order: [['created_at', 'DESC']]
    });
    res.json({ success: true, data: orders });
  } catch (error) {
    next(error);
  }
};

exports.getOrderDetail = async (req, res, next) => {
  try {
    const order = await Order.findOne({
      where: { id: req.params.id, user_id: req.user.id },
      include: [
        { model: OrderItem, as: 'items', include: [{ model: Product, as: 'product' }] },
        { model: Address, as: 'address' }
      ]
    });
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    res.json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};
