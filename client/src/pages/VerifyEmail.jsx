import { useState, useRef, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMail, FiArrowRight } from 'react-icons/fi';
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
    // If no email is provided, redirect to login
    if (!email) {
      navigate('/login');
    }
  }, [email, navigate]);

  const handleChange = (index, value) => {
    // Allow only numbers
    if (isNaN(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    // Auto focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    // Move to previous input on backspace if current is empty
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6).split('');
    if (pastedData.some(char => isNaN(char))) return;
    
    const newOtp = [...otp];
    pastedData.forEach((char, index) => {
      if (index < 6) newOtp[index] = char;
    });
    setOtp(newOtp);
    
    // Focus next empty input or the last one
    const nextEmptyIndex = newOtp.findIndex(val => val === '');
    if (nextEmptyIndex !== -1) {
      inputRefs.current[nextEmptyIndex].focus();
    } else {
      inputRefs.current[5].focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const otpValue = otp.join('');
    
    if (otpValue.length !== 6) {
      toast.error('Please enter the fully 6-digit code');
      return;
    }

    setIsVerifying(true);
    try {
      const response = await api.post('/auth/verify-otp', { email, otp: otpValue });
      toast.success(response.data.message || 'Email verified successfully!');
      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Verification failed. Please try again.');
    } finally {
      setIsVerifying(false);
    }
  };

  if (!email) return null;

  return (
    <div className="min-h-screen bg-darker flex items-center justify-center pt-20 px-6">
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-gold/5 blur-[100px] rounded-full pointer-events-none -translate-y-1/2 -translate-x-1/2" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-md glass p-10 text-center relative z-10"
      >
        <div className="mb-8 flex justify-center">
          <div className="w-20 h-20 rounded-full bg-gold/10 flex items-center justify-center text-gold border border-gold/20">
            <FiMail size={32} />
          </div>
        </div>

        <h1 className="text-3xl font-serif text-white mb-2 tracking-widest">
          Verify Email
        </h1>
        
        <p className="text-gray-400 text-sm leading-relaxed mb-10">
          We've sent a 6-digit verification code to<br/>
          <span className="text-gold font-medium">{email}</span>
        </p>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="flex justify-center gap-2 sm:gap-4">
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
                className="w-10 h-12 sm:w-12 sm:h-14 bg-darker/50 border border-gray-600 focus:border-gold text-white text-xl text-center rounded focus:outline-none transition-colors"
                autoFocus={index === 0}
              />
            ))}
          </div>

          <Button 
            type="submit" 
            disabled={isVerifying || otp.join('').length !== 6}
            className="w-full h-14 bg-gradient-to-r from-rose-gold to-gold text-darker uppercase tracking-widest font-medium rounded-none hover:shadow-[0_0_20px_rgba(183,110,121,0.4)] transition-shadow disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isVerifying ? 'Verifying...' : 'Verify Account'}
            {!isVerifying && <FiArrowRight />}
          </Button>
        </form>

        <div className="mt-8 text-sm text-gray-500">
          Didn't receive the code?{' '}
          <button className="text-gold hover:text-white transition-colors border-b border-gold/30 pb-0.5">
            Resend
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default VerifyEmail;
