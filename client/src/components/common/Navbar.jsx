import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ShoppingBag, User, Heart, Menu, X } from 'lucide-react';
import { useCartStore } from '../../context/useCartStore';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cart } = useCartStore();

  const cartItemCount = cart?.length || 0;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled ? 'bg-darker/80 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-8'
        }`}
      >
        <div className="container mx-auto px-6 lg:px-12 flex justify-between items-center">
          
          {/* Logo */}
          <Link to="/" className="relative z-50 text-2xl tracking-crazy font-display uppercase font-bold text-white hover:text-glacier transition-colors">
            Scentara
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex space-x-12 absolute left-1/2 -translate-x-1/2">
            {[
              { name: 'Home', path: '/' },
              { name: 'Shop', path: '/shop' },
              { name: 'Categories', path: '/categories' },
              { name: 'About', path: '/about' }
            ].map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className="text-xs uppercase tracking-widest text-gray-400 hover:text-white transition-all duration-300 relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-glacier transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </div>

          {/* Icons Context */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/wishlist" className="text-gray-400 hover:text-white transition-colors hover:scale-110 transform duration-300">
              <Heart size={20} strokeWidth={1.5} />
            </Link>
            <Link to="/profile" className="text-gray-400 hover:text-white transition-colors hover:scale-110 transform duration-300">
              <User size={20} strokeWidth={1.5} />
            </Link>
            <button 
              onClick={() => useCartStore.getState().openCart()}
              className="text-gray-400 hover:text-white transition-colors relative group hover:scale-110 transform duration-300"
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-glacier text-darker text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden relative z-50 text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Extreme Full Screen Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(0% at 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 100% 0)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 100% 0)' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 bg-darker z-40 flex items-center justify-center"
          >
            <div className="flex flex-col items-center space-y-8">
              {[
                { name: 'Home', path: '/' },
                { name: 'Shop', path: '/shop' },
                { name: 'Categories', path: '/categories' },
                { name: 'About', path: '/about' },
                { name: 'Profile', path: '/profile' }
              ].map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 + 0.3 }}
                >
                  <Link 
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-4xl font-display font-medium uppercase tracking-widest text-white hover:text-glacier transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
