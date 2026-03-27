import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingBag, FiHeart } from 'react-icons/fi';
import { formatCurrency } from '../../utils/formatCurrency';
import { useCartStore } from '../../context/useCartStore';

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addItem } = useCartStore();
  const primaryImage = product.images?.find(i => i.is_primary)?.image_url || product.images?.[0]?.image_url || 'https://via.placeholder.com/400';

  // Calculate mouse position for 3D tilt
  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Max rotation 15deg
    const rotateX = ((y - centerY) / centerY) * -15;
    const rotateY = ((x - centerX) / centerX) * 15;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = (e) => {
    setIsHovered(false);
    const card = e.currentTarget;
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  };

  return (
    <div 
      className="relative group transition-all duration-300 ease-out preserve-3d h-full flex flex-col pt-8" // Add pt-8 to make room for shadow
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* 3D Drop Shadow that moves against the card */}
      <div 
        className="absolute inset-0 bg-gold/20 blur-2xl rounded-2xl transition-all duration-500 opacity-0 group-hover:opacity-100 tilt-card-bg mt-8"
      />

      <div className="glass-card rounded-xl overflow-hidden relative z-10 h-full flex flex-col border border-border-glass group-hover:border-gold/50 transition-colors">
        
        {/* Floating Action Buttons */}
        <div className="absolute top-4 right-4 z-20 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
          <button className="w-10 h-10 rounded-full bg-darker/80 backdrop-blur-md flex items-center justify-center text-white hover:text-gold border border-border-glass transition-colors">
            <FiHeart size={18} />
          </button>
        </div>

        {/* Product Image with Parallax */}
        <Link to={`/product/${product.slug}`} className="relative h-72 w-full overflow-hidden block">
          <motion.img 
            src={primaryImage} 
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out"
            style={{ transform: isHovered ? 'scale(1.1)' : 'scale(1)' }}
          />
          {product.discount_price && (
            <div className="absolute bottom-0 left-0 bg-rose-gold text-white text-xs px-3 py-1 font-bold uppercase tracking-widest translate-y-full group-hover:translate-y-0 transition-transform">
              Sale
            </div>
          )}
        </Link>

        {/* Product Details - Translates Z for 3D depth */}
        <div className="p-6 flex-grow flex flex-col preserve-3d group-hover:translate-z-50 transition-transform duration-300">
          <div className="text-xs text-gold tracking-widest uppercase mb-2">
            {product.brand?.name || 'Vibrant'}
          </div>
          <Link to={`/product/${product.slug}`}>
            <h3 className="text-xl font-serif text-white group-hover:text-gold transition-colors line-clamp-1 mb-1">
              {product.name}
            </h3>
          </Link>
          <div className="text-xs text-gray-400 mb-4">{product.size_ml}ml • {product.concentration?.toUpperCase()}</div>
          
          <div className="mt-auto flex items-center justify-between">
            <div className="flex flex-col">
              {product.discount_price ? (
                <>
                  <span className="text-sm text-gray-500 line-through">{formatCurrency(product.price)}</span>
                  <span className="text-lg text-white font-medium">{formatCurrency(product.discount_price)}</span>
                </>
              ) : (
                <span className="text-lg text-white font-medium">{formatCurrency(product.price)}</span>
              )}
            </div>
            
            <motion.button 
              whileTap={{ scale: 0.9 }}
              onClick={() => addItem(product)}
              className="w-10 h-10 rounded-none bg-gold text-darker flex items-center justify-center hover:bg-white transition-colors"
            >
              <FiShoppingBag size={18} />
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
