import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import ProductGrid from '../components/product/ProductGrid';
import Button from '../components/common/Button';
import api from '../services/api';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 300]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -200]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await api.get('/products/featured');
        setFeaturedProducts(data.data);
      } catch (error) {
        console.error("Failed to fetch featured", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="w-full overflow-hidden bg-darker">
      
      {/* 1. Stunning Hero Section with Parallax & 3D floating bottles */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background gradient effects */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gold/10 via-darker to-darker pointer-events-none" />
        
        {/* Floating Particles/Notes */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-gold rounded-full blur-[2px] opacity-30"
              style={{
                width: Math.random() * 8 + 2 + 'px',
                height: Math.random() * 8 + 2 + 'px',
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
              }}
              animate={{
                y: [0, -100, 0],
                x: [0, (Math.random() - 0.5) * 50, 0],
                opacity: [0.1, 0.5, 0.1]
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center">
          <motion.div 
            className="w-full md:w-1/2 flex flex-col gap-6"
            style={{ y: y1, opacity }}
          >
            <motion.div 
              initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease: 'easeOut' }}
            >
              <h4 className="text-gold tracking-widest uppercase text-sm mb-2">The Art of Scent</h4>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-tight">
                Discover <br/>
                <span className="shimmer-text inline-block">Your Signature</span><br/>
                Aura.
              </h1>
              <p className="mt-6 text-gray-400 max-w-lg text-lg leading-relaxed">
                Elevate your presence with masterfully crafted fragrances. A symphony of rare notes designed for the modern connoisseur.
              </p>
              <div className="mt-10 flex gap-4">
                <Link to="/shop">
                  <Button variant="primary">Explore Collection</Button>
                </Link>
                <Link to="/about">
                  <Button variant="outline">Our Story</Button>
                </Link>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            className="w-full md:w-1/2 mt-16 md:mt-0 relative h-[60vh] flex justify-center items-center"
            style={{ y: y2 }}
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.5, delay: 0.2 }}
              className="relative w-full max-w-sm"
            >
              {/* Background Glow */}
              <div className="absolute inset-0 bg-gold/20 blur-[100px] rounded-full" />
              {/* Main Image - Replace with stunning perfume image */}
              <motion.img 
                src="https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop" 
                alt="Luxury Perfume" 
                className="relative z-10 w-full object-contain animate-float"
                style={{ filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.5))' }}
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. Featured Products Section */}
      <section className="py-32 relative bg-dark">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col items-center mb-20 text-center">
            <motion.h4 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-gold tracking-widest text-sm uppercase mb-4"
            >
              Curated Selection
            </motion.h4>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-serif text-white"
            >
              Featured Fragrances
            </motion.h2>
            <div className="w-16 h-[1px] bg-gold mt-8" />
          </div>

          <ProductGrid products={featuredProducts} isLoading={isLoading} />
          
          <div className="mt-16 text-center">
            <Link to="/shop">
               <Button variant="outline">View All Products</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Scent Categories Section with Parallax Hover */}
      <section className="py-32 bg-darker relative border-t border-border-glass">
         <div className="container mx-auto px-6 max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 h-[60vh]">
              {[
                { name: 'Oud & Woods', img: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=800&auto=format&fit=crop' },
                { name: 'Floral Oasis', img: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800&auto=format&fit=crop' },
                { name: 'Fresh Citrus', img: 'https://images.unsplash.com/photo-1595425970227-2c1a8436cd97?q=80&w=800&auto=format&fit=crop' }
              ].map((cat, i) => (
                <Link to={`/shop?category=${cat.name.toLowerCase().split(' ')[0]}`} key={i} className="group relative overflow-hidden rounded-2xl block h-full preserve-3d">
                  <div className="absolute inset-0 bg-darker">
                     <motion.img 
                        src={cat.img} 
                        className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500 scale-105 group-hover:scale-110"
                        transition={{ duration: 5, ease: "linear" }}
                     />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-darker via-transparent to-transparent opacity-80" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10 translate-z-50">
                     <h3 className="text-3xl font-serif text-white mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{cat.name}</h3>
                     <div className="w-0 group-hover:w-16 h-[1px] bg-gold transition-all duration-500 mb-4" />
                     <span className="text-sm uppercase tracking-widest text-gold opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                        Explore
                     </span>
                  </div>
                </Link>
              ))}
            </div>
         </div>
      </section>
      
    </div>
  );
};

export default Home;
