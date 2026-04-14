import { useState, useRef, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, ArrowRight } from 'lucide-react';
import Button from '../components/common/Button';
import api from '../services/api';
import toast from 'react-hot-toast';

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email');
  const navigate = useNavigate();
  
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isVerifying, setIsVerifying] = useState(false);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (!email) navigate('/login');
  }, [email, navigate]);

  const handleChange = (index, value) => {
    if (isNaN(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);
    if (value && index < 5) inputRefs.current[index + 1].focus();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6).split('');
    if (pastedData.some(char => isNaN(char))) return;
    const newOtp = [...otp];
    pastedData.forEach((char, index) => { if (index < 6) newOtp[index] = char; });
    setOtp(newOtp);
    const nextEmptyIndex = newOtp.findIndex(val => val === '');
    inputRefs.current[nextEmptyIndex !== -1 ? nextEmptyIndex : 5].focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const otpValue = otp.join('');
    if (otpValue.length !== 6) return toast.error('Enter the full 6-digit code');
    setIsVerifying(true);
    try {
      const response = await api.post('/auth/verify-otp', { email, otp: otpValue });
      toast.success(response.data.message || 'Email verified!');
      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Verification failed.');
    } finally {
      setIsVerifying(false);
    }
  };

  if (!email) return null;

  return (
    <div className="min-h-screen bg-darker flex items-center justify-center pt-20 px-6">
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-glacier/5 blur-[120px] rounded-full pointer-events-none -translate-y-1/2 -translate-x-1/2" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md glass p-12 text-center relative z-10"
      >
        <div className="mb-8 flex justify-center">
          <div className="w-20 h-20 border border-glacier/20 flex items-center justify-center text-glacier">
            <Mail size={28} />
          </div>
        </div>

        <div className="text-[10px] uppercase tracking-crazy text-glacier mb-4">/// Verification.</div>
        <h1 className="text-3xl font-display text-white mb-3 tracking-tight uppercase">Verify Email</h1>
        
        <p className="text-gray-400 text-xs leading-relaxed mb-10 tracking-wider">
          We've sent a 6-digit code to<br/>
          <span className="text-glacier font-medium">{email}</span>
        </p>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="flex justify-center gap-2 sm:gap-3">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={el => inputRefs.current[index] = el}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={e => handleChange(index, e.target.value)}
                onKeyDown={e => handleKeyDown(index, e)}
                onPaste={handlePaste}
                className="w-11 h-14 bg-dark/50 border border-white/10 focus:border-glacier text-white text-xl text-center focus:outline-none transition-all duration-300"
                autoFocus={index === 0}
              />
            ))}
          </div>

          <Button 
            type="submit" 
            disabled={isVerifying || otp.join('').length !== 6}
            className="w-full h-14 bg-glacier text-darker uppercase tracking-crazy font-bold hover:bg-white transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isVerifying ? 'Verifying...' : 'Verify Account'}
            {!isVerifying && <ArrowRight size={16} />}
          </Button>
        </form>

        <div className="mt-8 text-[10px] text-gray-500 tracking-crazy uppercase">
          Didn't receive?{' '}
          <button className="text-glacier hover:text-white transition-colors border-b border-glacier/30 pb-0.5">
            Resend
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default VerifyEmail;
