import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiShoppingBag, FiUser, FiMenu, FiX, FiHeart } from 'react-icons/fi';
import { useCartStore } from '../../context/useCartStore';
import { useAuthStore } from '../../context/useAuthStore';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const cartCount = useCartStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));
  const openCart = useCartStore((state) => state.openCart);
  const { isAuthenticated, user, logout } = useAuthStore();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'glass py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="relative group perspective-1000">
          <motion.h1 
            whileHover={{ rotateX: 20, rotateY: -10, scale: 1.05 }}
            className="text-3xl font-serif text-white tracking-[0.2em] transform transition-transform"
          >
            SCENTARA
          </motion.h1>
          <div className="absolute -bottom-2 left-0 w-0 h-[1px] bg-gold group-hover:w-full transition-all duration-500" />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-10">
          {['Home', 'Shop', 'Categories', 'About'].map((item) => (
            <Link 
              key={item} 
              to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
              className="text-sm uppercase tracking-widest hover:text-gold transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold opacity-0 group-hover:w-full group-hover:opacity-100 transition-all duration-300" />
            </Link>
          ))}
        </div>

        {/* Icons */}
        <div className="hidden md:flex items-center space-x-6">
          <Link to="/wishlist" className="hover:text-gold transition-colors">
            <FiHeart size={20} />
          </Link>
          
          <div className="relative group">
            <Link to={isAuthenticated ? "/profile" : "/login"} className="hover:text-gold transition-colors">
              <FiUser size={20} />
            </Link>
            {isAuthenticated && (
              <div className="absolute right-0 mt-2 w-48 glass rounded-md py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-right scale-95 group-hover:scale-100">
                <div className="px-4 py-2 border-b border-border-glass text-sm text-gold">Hello, {user?.name?.split(' ')[0]}</div>
                <Link to="/profile/orders" className="block px-4 py-2 text-sm hover:bg-white/10">Orders</Link>
                {user?.role === 'admin' && <Link to="/admin" className="block px-4 py-2 text-sm hover:bg-white/10 text-rose-gold">Admin Panel</Link>}
                <button onClick={logout} className="block w-full text-left px-4 py-2 text-sm hover:bg-white/10">Logout</button>
              </div>
            )}
          </div>

          <button onClick={openCart} className="relative hover:text-gold transition-colors group">
            <motion.div whileTap={{ scale: 0.9 }}>
              <FiShoppingBag size={20} />
            </motion.div>
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span 
                  initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                  className="absolute -top-2 -right-2 bg-gold text-darker text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white hover:text-gold" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="md:hidden glass absolute top-full left-0 w-full border-t border-border-glass flex flex-col p-6 space-y-4"
          >
            {['Home', 'Shop', 'Categories', 'About'].map((item) => (
              <Link key={item} to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} className="text-lg uppercase tracking-wide border-b border-border-glass pb-2">{item}</Link>
            ))}
            <div className="flex space-x-6 pt-4">
              <Link to="/wishlist"><FiHeart size={24} /></Link>
              <Link to={isAuthenticated ? "/profile" : "/login"}><FiUser size={24} /></Link>
              <button onClick={openCart} className="relative">
                <FiShoppingBag size={24} />
                {cartCount > 0 && <span className="absolute -top-2 -right-2 bg-gold text-darker text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">{cartCount}</span>}
              </button>
            </div>
            {isAuthenticated && <button onClick={logout} className="text-left text-rose-gold uppercase tracking-wide pt-4">Logout</button>}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
