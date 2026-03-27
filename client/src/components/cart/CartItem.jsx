import { motion } from 'framer-motion';
import { FiX, FiMinus, FiPlus } from 'react-icons/fi';
import { useCartStore } from '../../context/useCartStore';
import { formatCurrency } from '../../utils/formatCurrency';

const CartItem = ({ item }) => {
  const { updateQuantity, removeItem } = useCartStore();
  const { product, quantity, id: cartItemId } = item;
  
  const price = product.discount_price || product.price;

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, scale: 0.8 }}
      className="glass-card p-4 flex flex-col sm:flex-row items-center gap-6 group hover:border-gold/50 transition-colors relative"
    >
      <button 
        onClick={() => removeItem(product.id, cartItemId)}
        className="absolute top-4 right-4 text-gray-500 hover:text-rose-gold transition-colors z-10"
      >
         <FiX size={20} />
      </button>

      <div className="w-24 h-24 sm:w-32 sm:h-32 rounded bg-darker overflow-hidden border border-border-glass shrink-0 relative flex items-center justify-center">
         <img 
           src={product.images?.[0]?.image_url || 'https://via.placeholder.com/150'} 
           alt={product.name}
           className="w-full h-full object-contain p-2 group-hover:scale-110 transition-transform duration-500"
         />
      </div>

      <div className="flex-grow flex flex-col justify-between w-full h-full py-2">
         <div>
            <div className="text-xs text-gold uppercase tracking-widest mb-1">{product.brand?.name || 'SCENTARA'}</div>
            <h4 className="text-xl font-serif text-white">{product.name}</h4>
            <div className="text-sm text-gray-400 mt-1">{product.size_ml}ml • {product.concentration}</div>
         </div>

         <div className="flex items-center justify-between mt-auto pt-4">
            <div className="flex items-center space-x-4 border border-border-glass px-3 py-1 bg-darker rounded">
              <button 
                onClick={() => updateQuantity(product.id, quantity - 1)}
                disabled={quantity <= 1}
                className="text-gray-400 hover:text-white disabled:opacity-30"
              ><FiMinus size={14} /></button>
              <span className="text-white w-6 text-center">{quantity}</span>
              <button 
                onClick={() => updateQuantity(product.id, quantity + 1)}
                className="text-gray-400 hover:text-white"
              ><FiPlus size={14} /></button>
            </div>

            <div className="text-xl font-serif text-white">{formatCurrency(price * quantity)}</div>
         </div>
      </div>
    </motion.div>
  );
};

export default CartItem;
