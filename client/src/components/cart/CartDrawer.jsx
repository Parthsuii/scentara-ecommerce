import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiMinus, FiPlus, FiShoppingBag } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useCartStore } from '../../context/useCartStore';
import { formatCurrency } from '../../utils/formatCurrency';

const CartDrawer = () => {
  const { items, isOpen, closeCart, updateQuantity, removeItem, getTotal } = useCartStore();
  const total = getTotal();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            onClick={closeCart}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-darker border-l border-border-glass z-[70] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-border-glass">
              <div className="flex items-center space-x-3">
                <FiShoppingBag className="text-gold" size={20} />
                <h2 className="text-xl font-serif text-white tracking-widest">Your Bag</h2>
                <span className="text-xs text-gray-400 tracking-widest uppercase">
                  ({items.length} {items.length === 1 ? 'item' : 'items'})
                </span>
              </div>
              <button
                onClick={closeCart}
                className="w-10 h-10 rounded-full border border-border-glass flex items-center justify-center text-gray-400 hover:text-white hover:border-gold transition-colors"
              >
                <FiX size={18} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-grow overflow-y-auto px-6 py-4 space-y-4 custom-scrollbar">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-20">
                  <div className="w-20 h-20 rounded-full border border-border-glass flex items-center justify-center mb-6 text-gray-600">
                    <FiShoppingBag size={32} />
                  </div>
                  <h3 className="font-serif text-xl text-white mb-2">Your bag is empty</h3>
                  <p className="text-gray-500 text-sm uppercase tracking-widest mb-8">Discover your next signature scent.</p>
                  <Link
                    to="/shop"
                    onClick={closeCart}
                    className="px-8 py-3 bg-gold text-darker text-sm uppercase tracking-widest font-medium hover:bg-white transition-colors"
                  >
                    Shop Now
                  </Link>
                </div>
              ) : (
                items.map((item) => {
                  const { product, quantity, id: cartItemId } = item;
                  const price = parseFloat(product.discount_price || product.price);
                  const imgUrl = product.images?.[0]?.image_url || product.image_url || 'https://via.placeholder.com/100';

                  return (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="flex gap-4 p-3 border border-border-glass rounded bg-dark/50 group hover:border-gold/30 transition-colors relative"
                    >
                      {/* Remove */}
                      <button
                        onClick={() => removeItem(product.id, cartItemId)}
                        className="absolute top-2 right-2 text-gray-600 hover:text-rose-500 transition-colors z-10"
                      >
                        <FiX size={14} />
                      </button>

                      {/* Image */}
                      <div className="w-20 h-20 rounded bg-darker border border-border-glass overflow-hidden shrink-0 flex items-center justify-center">
                        <img src={imgUrl} alt={product.name} className="w-full h-full object-contain p-1" />
                      </div>

                      {/* Info */}
                      <div className="flex flex-col flex-grow min-w-0 pr-4">
                        <span className="text-[10px] text-gold uppercase tracking-widest">{product.brand?.name || 'Scentara'}</span>
                        <span className="text-sm font-serif text-white truncate">{product.name}</span>
                        <span className="text-[10px] text-gray-500 mt-0.5">{product.size_ml}ml • {product.concentration?.toUpperCase()}</span>

                        <div className="flex items-center justify-between mt-auto pt-2">
                          <div className="flex items-center space-x-2 border border-border-glass rounded bg-darker">
                            <button
                              onClick={() => updateQuantity(product.id, quantity - 1)}
                              disabled={quantity <= 1}
                              className="px-2 py-1 text-gray-400 hover:text-white disabled:opacity-30"
                            >
                              <FiMinus size={12} />
                            </button>
                            <span className="text-white text-xs w-4 text-center">{quantity}</span>
                            <button
                              onClick={() => updateQuantity(product.id, quantity + 1)}
                              className="px-2 py-1 text-gray-400 hover:text-white"
                            >
                              <FiPlus size={12} />
                            </button>
                          </div>
                          <span className="text-sm text-white font-medium">{formatCurrency(price * quantity)}</span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>

            {/* Footer Summary */}
            {items.length > 0 && (
              <div className="border-t border-border-glass px-6 py-5 space-y-4 bg-darker/90 backdrop-blur-sm">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 uppercase tracking-widest text-xs">Subtotal</span>
                  <span className="text-xl font-serif text-white">{formatCurrency(total)}</span>
                </div>
                <p className="text-[10px] text-gray-500 tracking-widest uppercase">Shipping & taxes calculated at checkout</p>
                <div className="flex gap-3">
                  <Link
                    to="/cart"
                    onClick={closeCart}
                    className="flex-1 py-3 text-center border border-gold text-gold text-sm uppercase tracking-widest hover:bg-gold hover:text-darker transition-colors"
                  >
                    View Bag
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={closeCart}
                    className="flex-1 py-3 text-center bg-gold text-darker text-sm uppercase tracking-widest font-medium hover:bg-white transition-colors"
                  >
                    Checkout
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
