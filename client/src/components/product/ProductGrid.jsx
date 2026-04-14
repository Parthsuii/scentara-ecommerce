import ProductCard from './ProductCard';
import Loader from '../common/Loader';

const ProductGrid = ({ products, isLoading }) => {
  if (isLoading) return <Loader fullScreen={false} />;
  
  if (!products || products.length === 0) {
    return (
      <div className="w-full py-20 flex flex-col items-center justify-center text-gray-500">
        <p className="font-display text-xl tracking-widest uppercase border-b border-glacier/30 pb-2">No fragrances found.</p>
        <p className="text-[10px] mt-4 tracking-crazy uppercase">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16 pb-12">
      {products.map((product, i) => (
        <ProductCard key={product.id} product={product} index={i} />
      ))}
    </div>
  );
};

export default ProductGrid;
