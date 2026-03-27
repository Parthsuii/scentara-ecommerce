import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiInstagram, FiTwitter, FiFacebook } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-darker text-gray-400 py-16 border-t border-border-glass relative overflow-hidden">
      {/* Decorative gradient orb */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold opacity-5 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <Link to="/" className="inline-block">
              <h2 className="text-3xl font-serif text-white tracking-[0.2em]">SCENTARA</h2>
            </Link>
            <p className="max-w-md text-sm leading-relaxed">
              Curating the world's finest fragrances. Experience luxury, passion, and elegance in every bottle. Our collection features rare notes and masterful compositions from world-renowned perfumers.
            </p>
            <div className="flex space-x-4 pt-4">
              {[FiInstagram, FiTwitter, FiFacebook].map((Icon, idx) => (
                <motion.a 
                  key={idx} href="#" 
                  whileHover={{ y: -3, color: '#D4AF37' }}
                  className="w-10 h-10 rounded-full border border-border-glass flex items-center justify-center hover:border-gold transition-colors"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-serif tracking-widest uppercase mb-6 text-sm">Explore</h4>
            <ul className="space-y-3 text-sm">
              {['Shop All', 'Bestsellers', 'New Arrivals', 'Our Story'].map(link => (
                <li key={link}>
                  <Link to="/shop" className="hover:text-gold transition-colors relative overflow-hidden inline-block group">
                    <span className="relative z-10">{link}</span>
                    <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gold transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif tracking-widest uppercase mb-6 text-sm">Support</h4>
            <ul className="space-y-3 text-sm">
              {['FAQ', 'Shipping & Returns', 'Contact Us', 'Track Order'].map(link => (
                <li key={link}><a href="#" className="hover:text-gold transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border-glass mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>&copy; {new Date().getFullYear()} SCENTARA. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
