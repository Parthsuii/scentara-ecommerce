import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-darker text-gray-500 relative overflow-hidden border-t border-white/5">
      
      {/* Giant Background Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="text-[15vw] font-display font-bold text-white/[0.02] tracking-tighter whitespace-nowrap">SCENTARA™</span>
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 py-20 brutalist-border-bottom">
          
          {/* Brand */}
          <div className="md:col-span-2 space-y-6">
            <Link to="/" className="inline-block">
              <h2 className="text-3xl font-display font-bold text-white tracking-crazy uppercase">Scentara</h2>
            </Link>
            <p className="text-sm leading-relaxed tracking-wider max-w-md text-gray-400">
              Extracting the purest glacial essences. Born in the mountains, forged for those who climb — not for the crowd.
            </p>
            <div className="flex space-x-4 pt-4">
              {['IG', 'TW', 'FB'].map((label, idx) => (
                <motion.a 
                  key={idx} href="#" 
                  whileHover={{ y: -3, borderColor: '#8ba3b5' }}
                  className="w-10 h-10 border border-white/10 flex items-center justify-center text-xs text-gray-400 hover:text-white tracking-widest uppercase transition-all duration-300"
                >
                  {label}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-display tracking-widest uppercase mb-8 text-xs">Navigate</h4>
            <ul className="space-y-4 text-sm">
              {[
                { name: 'Shop All', path: '/shop' },
                { name: 'Categories', path: '/categories' },
                { name: 'About', path: '/about' },
                { name: 'Profile', path: '/profile' }
              ].map(link => (
                <li key={link.name}>
                  <Link to={link.path} className="hover:text-glacier transition-colors relative overflow-hidden inline-block group tracking-wider uppercase text-xs">
                    <span className="relative z-10">{link.name}</span>
                    <span className="absolute bottom-0 left-0 w-full h-[1px] bg-glacier transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-display tracking-widest uppercase mb-8 text-xs">Support</h4>
            <ul className="space-y-4 text-sm">
              {['FAQ', 'Shipping', 'Contact', 'Track Order'].map(link => (
                <li key={link}>
                  <a href="#" className="hover:text-glacier transition-colors tracking-wider uppercase text-xs">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-crazy text-gray-500">
          <p>&copy; {new Date().getFullYear()} SCENTARA. All rights reserved.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
