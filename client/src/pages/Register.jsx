import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/common/Button';
import { useAuthStore } from '../context/useAuthStore';
import toast from 'react-hot-toast';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const { register } = useAuthStore();
  const navigate = useNavigate();

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      return toast.error('Passwords do not match');
    }
    try {
      const response = await register({ name: formData.name, email: formData.email, password: formData.password });
      toast.success(response.message || 'Account created successfully. Please check your email for the OTP.');
      navigate(`/verify-otp?email=${encodeURIComponent(formData.email)}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen bg-darker flex flex-row-reverse">
      {/* Visual Side */}
      <div className="hidden lg:flex w-1/2 relative items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-darker/40 z-10" />
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 15, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
          src="https://images.unsplash.com/photo-1595425970227-2c1a8436cd97?q=80&w=1200&auto=format&fit=crop"
          className="absolute inset-0 w-full h-full object-cover filter brightness-50"
        />
        <div className="relative z-20 text-center p-12">
          <h2 className="text-5xl font-serif text-white mb-6">Begin Your <br/> Journey.</h2>
          <p className="text-gray-300 max-w-sm mx-auto tracking-widest leading-relaxed uppercase text-sm">
            Join SCENTARA and unlock the world of luxury fragrances.
          </p>
        </div>
      </div>

      {/* Form Side */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-24 relative">
        {/* Glow effect */}
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-rose-gold/5 blur-[100px] rounded-full pointer-events-none -translate-y-1/2 -translate-x-1/2" />
        
        <motion.div 
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}
          className="w-full max-w-md glass p-10 relative z-10"
        >
          <div className="text-center mb-10">
            <h1 className="text-3xl font-serif text-white mb-2 tracking-widest">Register</h1>
            <div className="w-12 h-[1px] bg-rose-gold mx-auto" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {[
              { id: 'name', type: 'text', label: 'Full Name' },
              { id: 'email', type: 'email', label: 'Email Address' },
              { id: 'password', type: 'password', label: 'Password' },
              { id: 'confirmPassword', type: 'password', label: 'Confirm Password' }
            ].map((field) => (
              <div key={field.id} className="relative">
                <input 
                  type={field.type} required name={field.id}
                  value={formData[field.id]} onChange={handleChange}
                  className="w-full bg-transparent border-b border-gray-600 focus:border-rose-gold py-3 text-white focus:outline-none transition-colors peer placeholder-transparent"
                  placeholder={field.label} id={field.id}
                />
                <label htmlFor={field.id} className="absolute left-0 top-3 text-gray-500 text-sm uppercase tracking-widest transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-rose-gold peer-valid:-top-4 peer-valid:text-xs peer-valid:text-rose-gold pointer-events-none">
                  {field.label}
                </label>
              </div>
            ))}

            <Button type="submit" className="w-full h-14 mt-4 bg-gradient-to-r from-rose-gold to-gold text-darker uppercase tracking-widest font-medium rounded-none hover:shadow-[0_0_20px_rgba(183,110,121,0.4)] transition-shadow">
               Create Account
            </Button>
          </form>

          <div className="mt-10 text-center text-sm text-gray-500 uppercase tracking-widest">
            Already have an account? <Link to="/login" className="text-rose-gold hover:text-white transition-colors ml-2 border-b border-rose-gold/30 pb-1">Sign In</Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
