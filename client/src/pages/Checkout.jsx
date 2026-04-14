import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import Button from '../components/common/Button';
import { useCartStore } from '../context/useCartStore';
import { useAuthStore } from '../context/useAuthStore';
import { formatCurrency } from '../utils/formatCurrency';
import api from '../services/api';
import toast from 'react-hot-toast';

const Checkout = () => {
  const [step, setStep] = useState(1);
  const [isPlacing, setIsPlacing] = useState(false);
  const items = useCartStore((s) => s.items);
  const getTotal = useCartStore((s) => s.getTotal);
  const clearCart = useCartStore((s) => s.clearCart);
  const total = getTotal();
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setIsPlacing(true);
    try {
      if (isAuthenticated) {
        await api.post('/orders', { payment_method: 'credit_card', shipping_fee: 0, discount: 0, notes: '' });
      }
      await clearCart();
      setStep(3);
      setTimeout(() => navigate('/profile'), 3000);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to place order.');
    } finally {
      setIsPlacing(false);
    }
  };

  if (items.length === 0 && step !== 3) { navigate('/cart'); return null; }

  return (
    <div className="min-h-screen bg-darker pt-32 pb-24 relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 max-w-4xl relative z-10">
        
        {/* Progress */}
        {step < 3 && (
          <div className="flex items-center justify-between mb-16 relative">
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/5 -z-10" />
            <div className={`absolute top-1/2 left-0 h-[1px] bg-glacier -z-10 transition-all duration-700 ${step === 1 ? 'w-1/2' : 'w-full'}`} />
            
            <div className={`w-8 h-8 flex items-center justify-center border text-[10px] font-bold tracking-crazy ${step >= 1 ? 'border-glacier text-glacier bg-darker' : 'border-white/10 text-gray-500 bg-darker'}`}>01</div>
            <div className={`w-8 h-8 flex items-center justify-center border text-[10px] font-bold tracking-crazy ${step >= 2 ? 'border-glacier text-glacier bg-darker' : 'border-white/10 text-gray-500 bg-darker'}`}>02</div>
          </div>
        )}

        {!isAuthenticated && step < 3 && (
          <div className="glass p-4 mb-8 border border-glacier/20 text-center">
            <p className="text-glacier text-[10px] tracking-crazy uppercase">
              Please <a href="/login" className="underline hover:text-white">sign in</a> to place your order
            </p>
          </div>
        )}

        <motion.div 
          key={step}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="glass p-10"
        >
          {step === 1 && (
            <form onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
              <div className="text-[10px] uppercase tracking-crazy text-glacier mb-4 border-l border-glacier pl-4">/// Step 01.</div>
              <h2 className="text-3xl font-display text-white mb-10 tracking-tight uppercase">Shipping Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                <input type="text" placeholder="First Name *" required className="uppercase tracking-crazy text-[10px]" />
                <input type="text" placeholder="Last Name *" required className="uppercase tracking-crazy text-[10px]" />
                <input type="email" placeholder="Email Address *" required className="md:col-span-2 uppercase tracking-crazy text-[10px]" />
                <input type="text" placeholder="Address *" required className="md:col-span-2 uppercase tracking-crazy text-[10px]" />
                <input type="text" placeholder="City *" required className="uppercase tracking-crazy text-[10px]" />
                <input type="text" placeholder="Postal Code *" required className="uppercase tracking-crazy text-[10px]" />
                <select required className="md:col-span-2 uppercase tracking-crazy text-[10px] bg-dark/50 border border-white/10 py-3 px-3 text-gray-400 focus:outline-none focus:border-glacier transition-colors">
                  <option value="">Country *</option>
                  <option value="US">United States</option>
                  <option value="UK">United Kingdom</option>
                  <option value="IN">India</option>
                  <option value="EU">Europe</option>
                </select>
              </div>
              <div className="flex justify-end">
                <Button type="submit">Continue to Payment <span className="ml-2">→</span></Button>
              </div>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handlePlaceOrder}>
              <div className="text-[10px] uppercase tracking-crazy text-glacier mb-4 border-l border-glacier pl-4">/// Step 02.</div>
              <h2 className="text-3xl font-display text-white mb-10 tracking-tight uppercase">Payment</h2>
              
              <div className="space-y-3 mb-10">
                <label className="flex items-center p-4 border border-white/5 cursor-pointer transition-all hover:border-glacier/30">
                  <input type="radio" name="payment" defaultChecked className="accent-glacier" />
                  <span className="ml-4 text-white uppercase tracking-crazy text-[10px] font-bold">Credit Card</span>
                </label>
                <div className="pl-8 space-y-4 mt-2 mb-6">
                  <input type="text" placeholder="Card Number *" required className="uppercase tracking-crazy text-[10px]" />
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="MM/YY *" required className="uppercase tracking-crazy text-[10px]" />
                    <input type="text" placeholder="CVC *" required className="uppercase tracking-crazy text-[10px]" />
                  </div>
                </div>
                
                <label className="flex items-center p-4 border border-white/5 cursor-pointer transition-all hover:border-glacier/30">
                  <input type="radio" name="payment" className="accent-glacier" />
                  <span className="ml-4 text-white uppercase tracking-crazy text-[10px] font-bold">PayPal</span>
                </label>
              </div>

              <div className="border-t border-white/5 pt-6 mb-4">
                <h4 className="text-[10px] text-gray-500 uppercase tracking-crazy mb-4">Order Summary</h4>
                <div className="space-y-2 mb-4">
                  {items.map(item => (
                    <div key={item.product.id} className="flex justify-between text-xs tracking-wider">
                      <span className="text-gray-400">{item.product.name} × {item.quantity}</span>
                      <span className="text-white font-display">{formatCurrency(item.quantity * parseFloat(item.product.discount_price || item.product.price))}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/5 pt-6 flex justify-between items-center mb-10">
                 <span className="text-gray-500 uppercase tracking-crazy text-[10px]">Total</span>
                 <span className="text-3xl font-display text-white">{formatCurrency(total)}</span>
              </div>

              <div className="flex justify-between items-center">
                <button type="button" onClick={() => setStep(1)} className="text-glacier text-[10px] uppercase tracking-crazy hover:text-white transition-colors">
                  ← Back
                </button>
                <Button type="submit" disabled={isPlacing || !isAuthenticated}>
                  {isPlacing ? 'Placing...' : 'Place Order'}
                </Button>
              </div>
            </form>
          )}

          {step === 3 && (
            <div className="text-center py-20 flex flex-col items-center">
              <motion.div 
                initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="w-24 h-24 border border-glacier/20 flex items-center justify-center text-glacier mb-8"
              >
                <CheckCircle size={40} />
              </motion.div>
              <h2 className="text-4xl font-display text-white mb-4 uppercase tracking-tight">Order Confirmed</h2>
              <p className="text-gray-400 tracking-crazy uppercase text-[10px] mb-2">Thank you for your purchase.</p>
              <p className="text-gray-500 text-[9px] tracking-crazy uppercase mb-8">Redirecting to profile...</p>
              
              <div className="w-16 h-[2px] bg-white/10 overflow-hidden">
                <motion.div 
                  initial={{ x: '-100%' }} animate={{ x: '100%' }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                  className="w-full h-full bg-glacier"
                />
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Checkout;
