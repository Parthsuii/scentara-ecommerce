const { Cart, CartItem, Product, ProductImage } = require('../models');

exports.getCart = async (req, res, next) => {
  try {
    const user_id = req.user.id;
    let cart = await Cart.findOne({
      where: { user_id },
      include: [{
        model: CartItem, as: 'items',
        include: [{ model: Product, as: 'product', include: [{ model: ProductImage, as: 'images' }] }]
      }]
    });

    if (!cart) {
      cart = await Cart.create({ user_id });
      cart = await Cart.findOne({ where: { user_id }, include: [{ model: CartItem, as: 'items' }]});
    }

    res.json({ success: true, data: cart });
  } catch (error) {
    next(error);
  }
};

exports.addToCart = async (req, res, next) => {
  try {
    const user_id = req.user.id;
    const { product_id, quantity = 1 } = req.body;

    let cart = await Cart.findOne({ where: { user_id } });
    if (!cart) cart = await Cart.create({ user_id });

    let cartItem = await CartItem.findOne({ where: { cart_id: cart.id, product_id } });
    if (cartItem) {
      cartItem.quantity += quantity;
      await cartItem.save();
    } else {
      cartItem = await CartItem.create({ cart_id: cart.id, product_id, quantity });
    }

    res.status(201).json({ success: true, message: 'Item added to cart', data: cartItem });
  } catch (error) {
    next(error);
  }
};

exports.updateCartItem = async (req, res, next) => {
  try {
    const { itemId } = req.params;
    const { quantity } = req.body;
    
    const cartItem = await CartItem.findByPk(itemId);
    if (!cartItem) return res.status(404).json({ success: false, message: 'Item not found' });
    
    cartItem.quantity = quantity;
    await cartItem.save();
    
    res.json({ success: true, message: 'Cart updated', data: cartItem });
  } catch (error) {
    next(error);
  }
};

exports.removeFromCart = async (req, res, next) => {
  try {
    const { itemId } = req.params;
    const deleted = await CartItem.destroy({ where: { id: itemId } });
    if (!deleted) return res.status(404).json({ success: false, message: 'Item not found' });
    res.json({ success: true, message: 'Item removed from cart' });
  } catch (error) {
    next(error);
  }
};

exports.clearCart = async (req, res, next) => {
  try {
    const user_id = req.user.id;
    const cart = await Cart.findOne({ where: { user_id } });
    if (cart) {
      await CartItem.destroy({ where: { cart_id: cart.id } });
    }
    res.json({ success: true, message: 'Cart cleared' });
  } catch (error) {
    next(error);
  }
};
