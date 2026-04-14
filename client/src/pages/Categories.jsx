import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../services/api';
import Loader from '../components/common/Loader';

const categoryImages = {
  men: 'https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?q=80&w=800&auto=format&fit=crop',
  women: 'https://images.unsplash.com/photo-1563170351-be82bc888aa4?q=80&w=800&auto=format&fit=crop',
  unisex: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=800&auto=format&fit=crop',
  niche: '/images/coco_noir.png',
  fresh: '/images/scentara_hero.png',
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
    <div className="min-h-screen bg-darker pt-28 pb-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-glacier/5 rounded-full blur-[150px] pointer-events-none -translate-x-1/2 -translate-y-1/2" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <div className="mb-20 brutalist-border-bottom pb-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="text-[10px] uppercase tracking-crazy text-glacier mb-4 border-l border-glacier pl-4">
              /// Browse.
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-medium text-white uppercase tracking-tight">
              The Collections
            </h1>
          </motion.div>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 * i, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                to={`/shop?category=${cat.slug}`}
                className="group relative block h-80 overflow-hidden bg-darker"
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={categoryImages[cat.slug] || 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop'}
                    alt={cat.name}
                    className="w-full h-full object-cover opacity-30 group-hover:opacity-50 group-hover:scale-110 transition-all duration-[1200ms] filter grayscale-[40%] group-hover:grayscale-0"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-darker via-darker/60 to-transparent" />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-8 z-10">
                  <div className="text-[9px] text-glacier uppercase tracking-crazy mb-2 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                    [ {categories.length} Fragrances ]
                  </div>
                  <h3 className="text-3xl font-display font-bold text-white uppercase tracking-widest transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-gray-400 tracking-wider max-w-xs opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100 mt-2 leading-loose">
                    {cat.description || 'Explore this collection →'}
                  </p>
                  <div className="w-0 group-hover:w-16 h-[1px] bg-glacier transition-all duration-700 mt-4" />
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
