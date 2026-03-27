import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../services/api';
import Loader from '../components/common/Loader';

const categoryImages = {
  men: 'https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?q=80&w=800&auto=format&fit=crop',
  women: 'https://images.unsplash.com/photo-1595425970227-2c1a8436cd97?q=80&w=800&auto=format&fit=crop',
  unisex: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=800&auto=format&fit=crop',
  niche: 'https://images.unsplash.com/photo-1586495777744-4e6232bf2f86?q=80&w=800&auto=format&fit=crop',
  fresh: 'https://images.unsplash.com/photo-1541643600914-78b084683702?q=80&w=800&auto=format&fit=crop',
  oriental: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=800&auto=format&fit=crop',
};

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api.get('/categories')
      .then(res => setCategories(res.data.data))
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) return <Loader />;

  return (
    <div className="min-h-screen bg-dark pt-28 pb-24 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[120px] pointer-events-none -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-rose-gold/5 rounded-full blur-[100px] pointer-events-none translate-x-1/3 translate-y-1/3" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-gold tracking-widest text-sm uppercase mb-4"
          >
            Browse By Category
          </motion.h4>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-serif text-white tracking-wider"
          >
            The Collections
          </motion.h1>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-8" />
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i, duration: 0.6 }}
            >
              <Link
                to={`/shop?category=${cat.slug}`}
                className="group relative block h-80 overflow-hidden rounded-xl border border-border-glass"
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={categoryImages[cat.slug] || 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop'}
                    alt={cat.name}
                    className="w-full h-full object-cover opacity-50 group-hover:opacity-30 group-hover:scale-110 transition-all duration-700"
                  />
                </div>
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-darker via-darker/40 to-transparent" />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                  <h3 className="text-3xl font-serif text-white mb-3 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-gray-400 tracking-wide max-w-xs opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                    {cat.description}
                  </p>
                  <div className="w-0 group-hover:w-12 h-[1px] bg-gold transition-all duration-500 mt-4 mb-3" />
                  <span className="text-xs uppercase tracking-widest text-gold opacity-0 group-hover:opacity-100 transform translate-y-3 group-hover:translate-y-0 transition-all duration-500 delay-200">
                    Explore →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;
