import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import ProductGrid from '../components/product/ProductGrid';
import Loader from '../components/common/Loader';
import Button from '../components/common/Button';
import { useAuthStore } from '../context/useAuthStore';

const Wishlist = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuthStore();

  useEffect(() => {
    if (user) {
      api.get('/wishlist').then(res => {
        // Map wishlist schema to products array for the ProductGrid
        const processed = res.data.data.map(item => item.product);
        setProducts(processed);
      }).catch(console.error).finally(() => setIsLoading(false));
    } else {
      setIsLoading(false);
    }
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-screen bg-dark pt-32 pb-24 text-center px-6">
        <h2 className="text-3xl font-serif text-white mb-6">Your Wishlist</h2>
        <p className="text-gray-400 mb-8 tracking-widest uppercase text-sm">Please sign in to view your saved fragrances.</p>
        <Link to="/login"><Button>Sign In</Button></Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark pt-32 pb-24 relative">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex justify-between items-end border-b border-border-glass pb-6 mb-12">
          <div>
            <h1 className="text-4xl font-serif text-white mb-2">Wishlist</h1>
            <p className="text-gray-400 tracking-widest uppercase text-sm">{products.length} Saved Items</p>
          </div>
        </div>

        {isLoading ? (
          <Loader fullScreen={false} />
        ) : products.length > 0 ? (
          <ProductGrid products={products} isLoading={false} />
        ) : (
          <div className="text-center py-20 flex flex-col items-center border border-border-glass glass-card">
            <h3 className="font-serif text-2xl text-white mb-4">No saved items</h3>
            <p className="text-gray-400 mb-8 uppercase tracking-widest text-sm">Your wishlist is currently empty.</p>
            <Link to="/shop"><Button variant="outline">Explore Collection</Button></Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
