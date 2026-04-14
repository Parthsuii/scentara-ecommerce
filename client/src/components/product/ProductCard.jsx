import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, Heart } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';
import { useCartStore } from '../../context/useCartStore';

const ProductCard = ({ product, index = 0 }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addItem } = useCartStore();
  const primaryImage = product.images?.find(i => i.is_primary)?.image_url || product.images?.[0]?.image_url || '/images/scentara_hero.png';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group cursor-pointer relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <Link to={`/product/${product.slug}`}>
        <div className="relative h-[420px] bg-dark/60 border border-white/5 overflow-hidden mb-5 flex items-center justify-center p-6 transition-all duration-700 group-hover:border-glacier/20">
          
          {/* Hover reveal gradient */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-t from-darker via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10"
          />

          {/* Product Image */}
          <img 
            src={primaryImage} 
            alt={product.name}
            className="w-full h-full object-contain transition-all duration-[900ms] ease-out filter grayscale-[30%] group-hover:grayscale-0 group-hover:scale-110"
            onError={(e) => { e.target.onerror = null; e.target.src = '/images/scentara_hero.png'; }}
          />

          {/* Floating action buttons */}
          <div className="absolute top-4 right-4 z-20 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
            <motion.button 
              whileTap={{ scale: 0.9 }}
              onClick={(e) => { e.preventDefault(); addItem(product); }}
              className="w-9 h-9 bg-glacier text-darker flex items-center justify-center hover:bg-white transition-colors"
            >
              <ShoppingBag size={15} />
            </motion.button>
            <button className="w-9 h-9 bg-dark/80 backdrop-blur-sm text-gray-300 flex items-center justify-center border border-white/10 hover:text-white hover:border-glacier transition-all">
              <Heart size={15} />
            </button>
          </div>

          {/* Sale badge */}
          {product.discount_price && (
            <div className="absolute bottom-4 left-4 z-20">
              <span className="text-[9px] bg-white text-darker font-bold px-3 py-1.5 tracking-crazy uppercase">Sale</span>
            </div>
          )}
        </div>
      </Link>

      {/* Product Details */}
      <div className="flex justify-between items-start">
        <div>
          <div className="text-[9px] text-glacier uppercase tracking-crazy mb-1.5">
            {product.brand?.name || product.category?.name || 'Scentara'}
          </div>
          <Link to={`/product/${product.slug}`}>
            <h3 className="text-sm font-bold text-white uppercase tracking-widest group-hover:text-glacier transition-colors duration-500 line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <div className="text-[10px] text-gray-500 mt-1 tracking-wider">
            {product.size_ml && `${product.size_ml}ML`} {product.concentration && `• ${product.concentration.toUpperCase()}`}
          </div>
        </div>
        <div className="text-right">
          {product.discount_price ? (
            <>
              <span className="text-[10px] text-gray-500 line-through block">{formatCurrency(product.price)}</span>
              <span className="text-sm text-white font-display">{formatCurrency(product.discount_price)}</span>
            </>
          ) : (
            <span className="text-sm text-white font-display">{formatCurrency(product.price)}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
