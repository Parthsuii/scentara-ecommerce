import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import api from '../services/api';
import ProductGrid from '../components/product/ProductGrid';
import ProductFilter from '../components/product/ProductFilter';
import Loader from '../components/common/Loader';

const Shop = () => {
  const { search } = useLocation();
  const queryParams = new URLSearchParams(search);
  const initialCat = queryParams.get('category') || '';

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, total: 0, pages: 1 });
  const [isLoading, setIsLoading] = useState(true);

  const [filters, setFilters] = useState({
    category: initialCat, brand: '', gender: '', concentration: '',
    sort: 'newest', page: 1, search: ''
  });

  useEffect(() => {
    const fetchLookups = async () => {
      try {
        const [catRes, brandRes] = await Promise.all([
          api.get('/categories'), api.get('/brands')
        ]);
        setCategories(catRes.data.data);
        setBrands(brandRes.data.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchLookups();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const params = new URLSearchParams();
        Object.entries(filters).forEach(([key, val]) => {
          if (val) params.append(key, val);
        });
        const { data } = await api.get(`/products?${params.toString()}`);
        setProducts(data.data);
        setPagination(data.pagination);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [filters]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.pages) {
      setFilters(prev => ({ ...prev, page: newPage }));
    }
  };

  return (
    <div className="min-h-screen bg-darker pt-28 pb-20 relative overflow-hidden">
      
      {/* Subtle BG orbs */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-glacier/5 rounded-full blur-[150px] pointer-events-none -translate-y-1/2 translate-x-1/3" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Header */}
        <div className="mb-16 brutalist-border-bottom pb-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row md:items-end justify-between"
          >
            <div>
              <div className="text-[10px] uppercase tracking-crazy text-glacier mb-4 border-l border-glacier pl-4">
                /// Full Archive.
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-medium text-white uppercase tracking-tight">
                The Collection
              </h1>
            </div>
            
            <div className="mt-6 md:mt-0 flex items-center space-x-6">
              <span className="text-xs text-gray-500 tracking-widest uppercase">{pagination.total} Results</span>
              <select 
                value={filters.sort}
                onChange={(e) => setFilters(prev => ({ ...prev, sort: e.target.value, page: 1 }))}
                className="bg-dark/50 border border-white/10 text-glacier py-2.5 px-5 text-[10px] uppercase tracking-crazy focus:outline-none focus:border-glacier transition-colors"
              >
                <option value="newest" className="bg-darker">Newest</option>
                <option value="price_asc" className="bg-darker">Price ↑</option>
                <option value="price_desc" className="bg-darker">Price ↓</option>
              </select>
            </div>
          </motion.div>
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
          {/* Sidebar */}
          <div className="w-full lg:w-1/5">
            <ProductFilter 
              filters={filters} setFilters={setFilters} 
              categories={categories} brands={brands} 
            />
          </div>

          {/* Product Grid */}
          <div className="w-full lg:w-4/5">
            {isLoading ? (
              <Loader fullScreen={false} />
            ) : (
              <>
                <ProductGrid products={products} isLoading={isLoading} />
                
                {/* Pagination */}
                {pagination.pages > 1 && (
                  <div className="mt-16 flex justify-center items-center space-x-6">
                    <button 
                      onClick={() => handlePageChange(pagination.page - 1)}
                      disabled={pagination.page === 1}
                      className="w-10 h-10 border border-white/10 flex items-center justify-center text-glacier hover:bg-glacier hover:text-darker disabled:opacity-20 transition-all duration-300"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <span className="text-white font-display tracking-widest text-sm">
                      {pagination.page} <span className="text-gray-500 mx-2">/</span> {pagination.pages}
                    </span>
                    <button 
                      onClick={() => handlePageChange(pagination.page + 1)}
                      disabled={pagination.page === pagination.pages}
                      className="w-10 h-10 border border-white/10 flex items-center justify-center text-glacier hover:bg-glacier hover:text-darker disabled:opacity-20 transition-all duration-300"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Shop;
