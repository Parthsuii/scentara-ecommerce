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
        <div className="absolute inset-0 bg-glacier/5 z-10" />
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&auto=format&fit=crop"
          className="absolute inset-0 w-full h-full object-cover filter brightness-30 grayscale-[50%]"
        />
        <div className="relative z-20 text-center p-12">
          <h2 className="text-6xl font-display font-bold text-white mb-6 uppercase tracking-tight leading-none">Return to<br/> Elevation.</h2>
          <p className="text-gray-400 max-w-sm mx-auto tracking-crazy leading-relaxed uppercase text-[10px]">
            Access your curated collection and exclusive benefits.
          </p>
        </div>
      </div>

      {/* Form Side */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-24 relative">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-glacier/5 blur-[120px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/2" />
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-md glass p-12 relative z-10"
        >
          <div className="mb-12">
            <div className="text-[10px] uppercase tracking-crazy text-glacier mb-4 border-l border-glacier pl-4">
              /// Identity.
            </div>
            <h1 className="text-4xl font-display text-white mb-3 tracking-tight uppercase">Sign In</h1>
            <div className="w-12 h-[1px] bg-glacier" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="relative">
              <input 
                type="email" required
                value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border-b border-white/10 focus:border-glacier py-3 text-white focus:outline-none transition-colors peer placeholder-transparent"
                placeholder="Email Address" id="login-email"
              />
              <label htmlFor="login-email" className="absolute left-0 top-3 text-gray-500 text-[10px] uppercase tracking-crazy transition-all peer-focus:-top-4 peer-focus:text-[9px] peer-focus:text-glacier peer-valid:-top-4 peer-valid:text-[9px] peer-valid:text-glacier pointer-events-none">
                Email Address
              </label>
            </div>

            <div className="relative">
              <input 
                type="password" required
                value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent border-b border-white/10 focus:border-glacier py-3 text-white focus:outline-none transition-colors peer placeholder-transparent"
                placeholder="Password" id="login-password"
              />
              <label htmlFor="login-password" className="absolute left-0 top-3 text-gray-500 text-[10px] uppercase tracking-crazy transition-all peer-focus:-top-4 peer-focus:text-[9px] peer-focus:text-glacier peer-valid:-top-4 peer-valid:text-[9px] peer-valid:text-glacier pointer-events-none">
                Password
              </label>
            </div>

            <div className="flex justify-between items-center text-[9px] uppercase tracking-crazy">
               <label className="flex items-center space-x-2 text-gray-500 cursor-pointer hover:text-white transition-colors">
                 <input type="checkbox" className="accent-glacier" />
                 <span>Remember Me</span>
               </label>
               <a href="#" className="text-glacier hover:text-white transition-colors">Forgot?</a>
            </div>

            <Button type="submit" variant="primary" className="w-full h-14 mt-4">Sign In</Button>
          </form>

          <div className="mt-12 text-center text-[10px] text-gray-500 uppercase tracking-crazy">
            No account? <Link to="/register" className="text-glacier hover:text-white transition-colors ml-2 border-b border-glacier/30 pb-1">Create One</Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
