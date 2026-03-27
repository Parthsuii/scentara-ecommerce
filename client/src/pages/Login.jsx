import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/common/Button';
import { useAuthStore } from '../context/useAuthStore';
import toast from 'react-hot-toast';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      toast.success('Welcome back to SCENTARA');
      navigate('/profile');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen bg-darker flex">
      {/* Visual Side */}
      <div className="hidden lg:flex w-1/2 relative items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gold/10 z-10" />
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
          src="https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1200&auto=format&fit=crop"
          className="absolute inset-0 w-full h-full object-cover filter brightness-50"
        />
        <div className="relative z-20 text-center p-12">
          <h2 className="text-5xl font-serif text-white mb-6">Return to <br/> Elegance.</h2>
          <p className="text-gray-300 max-w-sm mx-auto tracking-widest leading-relaxed uppercase text-sm">
            Access your curated collection, order history, and exclusive benefits.
          </p>
        </div>
      </div>

      {/* Form Side */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-24 relative">
        {/* Glow effect */}
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-gold/5 blur-[100px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/2" />
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}
          className="w-full max-w-md glass p-10 relative z-10"
        >
          <div className="text-center mb-10">
            <h1 className="text-3xl font-serif text-white mb-2 tracking-widest">Sign In</h1>
            <div className="w-12 h-[1px] bg-gold mx-auto" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="relative">
              <input 
                type="email" required
                value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border-b border-gray-600 focus:border-gold py-3 text-white focus:outline-none transition-colors peer placeholder-transparent"
                placeholder="Email Address" id="email"
              />
              <label htmlFor="email" className="absolute left-0 top-3 text-gray-500 text-sm uppercase tracking-widest transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-gold peer-valid:-top-4 peer-valid:text-xs peer-valid:text-gold pointer-events-none">
                Email Address
              </label>
            </div>

            <div className="relative">
              <input 
                type="password" required
                value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent border-b border-gray-600 focus:border-gold py-3 text-white focus:outline-none transition-colors peer placeholder-transparent"
                placeholder="Password" id="password"
              />
              <label htmlFor="password" className="absolute left-0 top-3 text-gray-500 text-sm uppercase tracking-widest transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-gold peer-valid:-top-4 peer-valid:text-xs peer-valid:text-gold pointer-events-none">
                Password
              </label>
            </div>

            <div className="flex justify-between items-center text-xs uppercase tracking-widest">
               <label className="flex items-center space-x-2 text-gray-400 cursor-pointer hover:text-white transition-colors">
                  <input type="checkbox" className="form-checkbox text-gold focus:ring-gold bg-transparent border-gray-600 rounded-sm" />
                  <span>Remember Me</span>
               </label>
               <a href="#" className="text-gold hover:text-white transition-colors">Forgot Password?</a>
            </div>

            <Button type="submit" variant="primary" className="w-full h-14 mt-4">Sign In</Button>
          </form>

          <div className="mt-10 text-center text-sm text-gray-500 uppercase tracking-widest">
            Don't have an account? <Link to="/register" className="text-gold hover:text-white transition-colors ml-2 border-b border-gold/30 pb-1">Create Account</Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
