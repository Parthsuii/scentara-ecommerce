import { motion } from 'framer-motion';
import { X, Minus, Plus } from 'lucide-react';
import { useCartStore } from '../../context/useCartStore';
import { formatCurrency } from '../../utils/formatCurrency';

const CartItem = ({ item }) => {
  const { updateQuantity, removeItem } = useCartStore();
  const { product, quantity, id: cartItemId } = item;
  
  const price = product.discount_price || product.price;

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}
      className="glass p-5 flex flex-col sm:flex-row items-center gap-6 group hover:border-glacier/20 transition-all duration-500 relative"
    >
      <button 
        onClick={() => removeItem(product.id, cartItemId)}
        className="absolute top-4 right-4 text-gray-600 hover:text-red-400 transition-colors z-10"
      >
         <X size={16} />
      </button>

      <div className="w-24 h-24 sm:w-28 sm:h-28 bg-dark border border-white/5 overflow-hidden shrink-0 relative flex items-center justify-center">
         <img 
           src={product.images?.[0]?.image_url || '/images/scentara_hero.png'} 
           alt={product.name}
           className="w-full h-full object-contain p-2 group-hover:scale-110 transition-transform duration-700 filter grayscale-[20%]"
           onError={(e) => { e.target.onerror = null; e.target.src = '/images/scentara_hero.png'; }}
         />
      </div>

      <div className="flex-grow flex flex-col justify-between w-full h-full py-1">
         <div>
            <div className="text-[9px] text-glacier uppercase tracking-crazy mb-1">{product.brand?.name || 'SCENTARA'}</div>
            <h4 className="text-sm font-bold text-white uppercase tracking-widest">{product.name}</h4>
            <div className="text-[10px] text-gray-500 mt-1 tracking-wider">
              {product.size_ml && `${product.size_ml}ML`} {product.concentration && `• ${product.concentration.toUpperCase()}`}
            </div>
         </div>

         <div className="flex items-center justify-between mt-auto pt-4">
            <div className="flex items-center space-x-1 border border-white/10 bg-darker">
              <button 
                onClick={() => updateQuantity(product.id, quantity - 1)}
                disabled={quantity <= 1}
                className="px-3 py-2 text-gray-400 hover:text-white disabled:opacity-20 transition-colors"
              ><Minus size={12} /></button>
              <span className="text-white text-xs w-6 text-center font-bold">{quantity}</span>
              <button 
                onClick={() => updateQuantity(product.id, quantity + 1)}
                className="px-3 py-2 text-gray-400 hover:text-white transition-colors"
              ><Plus size={12} /></button>
            </div>

            <div className="text-lg font-display text-white">{formatCurrency(price * quantity)}</div>
         </div>
      </div>
    </motion.div>
  );
};

export default CartItem;
