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
        <div className="absolute inset-0 bg-glacier/5 z-10" />
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
          src="https://images.unsplash.com/photo-1595425970227-2c1a8436cd97?q=80&w=1200&auto=format&fit=crop"
          className="absolute inset-0 w-full h-full object-cover filter brightness-30 grayscale-[50%]"
        />
        <div className="relative z-20 text-center p-12">
          <h2 className="text-6xl font-display font-bold text-white mb-6 uppercase tracking-tight leading-none">Begin Your<br/> Ascent.</h2>
          <p className="text-gray-400 max-w-sm mx-auto tracking-crazy leading-relaxed uppercase text-[10px]">
            Join SCENTARA and unlock the world of glacial fragrances.
          </p>
        </div>
      </div>

      {/* Form Side */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-24 relative">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-glacier/5 blur-[120px] rounded-full pointer-events-none -translate-y-1/2 -translate-x-1/2" />
        
        <motion.div 
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-md glass p-12 relative z-10"
        >
          <div className="mb-12">
            <div className="text-[10px] uppercase tracking-crazy text-glacier mb-4 border-l border-glacier pl-4">
              /// New Identity.
            </div>
            <h1 className="text-4xl font-display text-white mb-3 tracking-tight uppercase">Register</h1>
            <div className="w-12 h-[1px] bg-glacier" />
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
                  className="w-full bg-transparent border-b border-white/10 focus:border-glacier py-3 text-white focus:outline-none transition-colors peer placeholder-transparent"
                  placeholder={field.label} id={field.id}
                />
                <label htmlFor={field.id} className="absolute left-0 top-3 text-gray-500 text-[10px] uppercase tracking-crazy transition-all peer-focus:-top-4 peer-focus:text-[9px] peer-focus:text-glacier peer-valid:-top-4 peer-valid:text-[9px] peer-valid:text-glacier pointer-events-none">
                  {field.label}
                </label>
              </div>
            ))}

            <Button type="submit" className="w-full h-14 mt-4 bg-glacier text-darker uppercase tracking-crazy font-bold hover:bg-white transition-all duration-300">
               Create Account
            </Button>
          </form>

          <div className="mt-12 text-center text-[10px] text-gray-500 uppercase tracking-crazy">
            Already have an account? <Link to="/login" className="text-glacier hover:text-white transition-colors ml-2 border-b border-glacier/30 pb-1">Sign In</Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
