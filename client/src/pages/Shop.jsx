import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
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

  // Fetch initial lookups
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

  // Fetch products when filters change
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
    <div className="min-h-screen bg-dark pt-24 pb-20 relative overflow-hidden">
      {/* Decorative background Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-rose-gold/5 rounded-full blur-[120px] pointer-events-none -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[100px] pointer-events-none translate-y-1/3 -translate-x-1/3" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Header */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between border-b border-border-glass pb-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-serif text-white tracking-wider mb-2">The Collection</h1>
            <p className="text-gray-400 tracking-widest uppercase text-sm">Discover our masterfully crafted fragrances</p>
          </div>
          
          <div className="mt-6 md:mt-0 flex items-center space-x-4">
            <span className="text-sm text-gray-500">{pagination.total} Results</span>
            <select 
              value={filters.sort}
              onChange={(e) => setFilters(prev => ({ ...prev, sort: e.target.value, page: 1 }))}
              className="bg-transparent border border-border-glass text-gold py-2 px-4 rounded-none text-sm uppercase tracking-widest focus:outline-none"
            >
              <option value="newest" className="bg-darker">Newest</option>
              <option value="price_asc" className="bg-darker">Price: Low to High</option>
              <option value="price_desc" className="bg-darker">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Sidebar */}
          <div className="w-full lg:w-1/4">
            <ProductFilter 
              filters={filters} setFilters={setFilters} 
              categories={categories} brands={brands} 
            />
          </div>

          {/* Product Grid */}
          <div className="w-full lg:w-3/4">
            {isLoading ? (
              <Loader fullScreen={false} />
            ) : (
              <>
                <ProductGrid products={products} isLoading={isLoading} />
                
                {/* Pagination */}
                {pagination.pages > 1 && (
                  <div className="mt-12 flex justify-center items-center space-x-4">
                    <button 
                      onClick={() => handlePageChange(pagination.page - 1)}
                      disabled={pagination.page === 1}
                      className="w-10 h-10 rounded-full border border-border-glass flex items-center justify-center text-gold hover:bg-gold hover:text-darker disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-gold transition-colors"
                    >
                      <FiChevronLeft />
                    </button>
                    <span className="text-white font-serif tracking-widest">
                      {pagination.page} / {pagination.pages}
                    </span>
                    <button 
                      onClick={() => handlePageChange(pagination.page + 1)}
                      disabled={pagination.page === pagination.pages}
                      className="w-10 h-10 rounded-full border border-border-glass flex items-center justify-center text-gold hover:bg-gold hover:text-darker disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-gold transition-colors"
                    >
                      <FiChevronRight />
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
