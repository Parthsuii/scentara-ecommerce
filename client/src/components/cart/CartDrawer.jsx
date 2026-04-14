import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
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
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[60]"
            onClick={closeCart}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-darker border-l border-white/5 z-[70] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-6 border-b border-white/5">
              <div className="flex items-center space-x-4">
                <ShoppingBag className="text-glacier" size={18} />
                <h2 className="text-sm font-display text-white tracking-crazy uppercase">Your Bag</h2>
                <span className="text-[10px] text-gray-500 tracking-widest uppercase">
                  ({items.length})
                </span>
              </div>
              <button
                onClick={closeCart}
                className="w-10 h-10 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-glacier transition-all duration-300"
              >
                <X size={16} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-grow overflow-y-auto px-6 py-6 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-20">
                  <div className="w-20 h-20 border border-white/10 flex items-center justify-center mb-8 text-gray-600">
                    <ShoppingBag size={28} />
                  </div>
                  <h3 className="font-display text-xl text-white mb-3 uppercase tracking-widest">Empty</h3>
                  <p className="text-gray-500 text-[10px] uppercase tracking-crazy mb-10">Discover your next signature.</p>
                  <Link
                    to="/shop"
                    onClick={closeCart}
                    className="px-10 py-4 bg-glacier text-darker text-[10px] uppercase tracking-crazy font-bold hover:bg-white transition-colors duration-300"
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
                      exit={{ opacity: 0, x: 50 }}
                      className="flex gap-4 p-4 border border-white/5 bg-dark/30 group hover:border-glacier/20 transition-all duration-500 relative"
                    >
                      <button
                        onClick={() => removeItem(product.id, cartItemId)}
                        className="absolute top-3 right-3 text-gray-600 hover:text-red-400 transition-colors z-10"
                      >
                        <X size={12} />
                      </button>

                      <div className="w-16 h-16 bg-dark border border-white/5 overflow-hidden shrink-0 flex items-center justify-center">
                        <img src={imgUrl} alt={product.name} className="w-full h-full object-contain p-1 filter grayscale-[20%]" />
                      </div>

                      <div className="flex flex-col flex-grow min-w-0 pr-4">
                        <span className="text-[9px] text-glacier uppercase tracking-crazy">{product.brand?.name || 'Scentara'}</span>
                        <span className="text-xs font-bold text-white uppercase tracking-widest truncate">{product.name}</span>
                        <span className="text-[9px] text-gray-500 mt-0.5 tracking-wider">
                          {product.size_ml && `${product.size_ml}ML`} {product.concentration && `• ${product.concentration.toUpperCase()}`}
                        </span>

                        <div className="flex items-center justify-between mt-auto pt-3">
                          <div className="flex items-center space-x-1 border border-white/10 bg-darker">
                            <button
                              onClick={() => updateQuantity(product.id, quantity - 1)}
                              disabled={quantity <= 1}
                              className="px-2.5 py-1.5 text-gray-400 hover:text-white disabled:opacity-20 transition-colors"
                            >
                              <Minus size={10} />
                            </button>
                            <span className="text-white text-[10px] w-4 text-center font-bold">{quantity}</span>
                            <button
                              onClick={() => updateQuantity(product.id, quantity + 1)}
                              className="px-2.5 py-1.5 text-gray-400 hover:text-white transition-colors"
                            >
                              <Plus size={10} />
                            </button>
                          </div>
                          <span className="text-sm text-white font-display">{formatCurrency(price * quantity)}</span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-white/5 px-6 py-6 space-y-5 bg-darker">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 uppercase tracking-crazy text-[10px]">Subtotal</span>
                  <span className="text-xl font-display text-white">{formatCurrency(total)}</span>
                </div>
                <p className="text-[9px] text-gray-500 tracking-crazy uppercase">Shipping calculated at checkout</p>
                <div className="flex gap-3">
                  <Link
                    to="/cart"
                    onClick={closeCart}
                    className="flex-1 py-4 text-center border border-glacier/30 text-glacier text-[10px] uppercase tracking-crazy font-bold hover:bg-glacier hover:text-darker transition-all duration-300"
                  >
                    View Bag
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={closeCart}
                    className="flex-1 py-4 text-center bg-glacier text-darker text-[10px] uppercase tracking-crazy font-bold hover:bg-white transition-all duration-300"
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
