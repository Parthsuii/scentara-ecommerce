import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import Loader from '../common/Loader';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 50 } }
};

const ProductGrid = ({ products, isLoading }) => {
  if (isLoading) return <Loader fullScreen={false} />;
  
  if (!products || products.length === 0) {
    return (
      <div className="w-full py-20 flex flex-col items-center justify-center text-gray-500">
        <p className="font-serif text-xl border-b border-gold/30 pb-2">No fragrances found.</p>
        <p className="text-sm mt-4 tracking-widest uppercase">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12 pb-12"
    >
      {products.map(product => (
        <motion.div key={product.id} variants={item}>
          <ProductCard product={product} />
        </motion.div>
      ))}
    </motion.div>
  );
};

export default ProductGrid;
