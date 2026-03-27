import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';
import Button from '../components/common/Button';
import { useCartStore } from '../context/useCartStore';
import { useAuthStore } from '../context/useAuthStore';
import { formatCurrency } from '../utils/formatCurrency';
import api from '../services/api';
import toast from 'react-hot-toast';

const Checkout = () => {
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Success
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
        // Call real order API
        await api.post('/orders', {
          payment_method: 'credit_card',
          shipping_fee: 0,
          discount: 0,
          notes: '',
        });
      }

      await clearCart();
      setStep(3);
      setTimeout(() => navigate('/profile'), 3000);
    } catch (error) {
      console.error('Order failed:', error);
      const msg = error.response?.data?.message || 'Failed to place order. Please try again.';
      toast.error(msg);
    } finally {
      setIsPlacing(false);
    }
  };

  if (items.length === 0 && step !== 3) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="min-h-screen bg-darker pt-32 pb-24 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        
        {/* Progress Bar */}
        {step < 3 && (
          <div className="flex items-center justify-between mb-16 relative">
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-border-glass -z-10" />
            <div className={`absolute top-1/2 left-0 h-[1px] bg-gold -z-10 transition-all duration-700 ${step === 1 ? 'w-1/2' : 'w-full'}`} />
            
            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step >= 1 ? 'bg-darker border-gold text-gold' : 'bg-darker border-border-glass text-gray-500'}`}>1</div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step >= 2 ? 'bg-darker border-gold text-gold' : 'bg-darker border-border-glass text-gray-500'}`}>2</div>
          </div>
        )}

        {!isAuthenticated && step < 3 && (
          <div className="glass-card p-4 mb-6 border border-gold/30 text-center">
            <p className="text-gold text-sm tracking-widest uppercase">
              Please <a href="/login" className="underline hover:text-white">sign in</a> to place your order
            </p>
          </div>
        )}

        {/* Content Box */}
        <motion.div 
          key={step}
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-card p-10 shadow-[0_0_50px_rgba(212,175,55,0.05)]"
        >
          {step === 1 && (
            <form onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
              <h2 className="text-3xl font-serif text-white mb-8 tracking-widest">Shipping Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                <input type="text" placeholder="First Name *" required className="uppercase tracking-widest text-sm" />
                <input type="text" placeholder="Last Name *" required className="uppercase tracking-widest text-sm" />
                <input type="email" placeholder="Email Address *" required className="md:col-span-2 uppercase tracking-widest text-sm" />
                <input type="text" placeholder="Address Line 1 *" required className="md:col-span-2 uppercase tracking-widest text-sm" />
                <input type="text" placeholder="City *" required className="uppercase tracking-widest text-sm" />
                <input type="text" placeholder="Postal / Zip Code *" required className="uppercase tracking-widest text-sm" />
                <select required className="md:col-span-2 uppercase tracking-widest text-sm bg-transparent border-b border-gray-600 outline-none pb-2 text-gray-400">
                  <option value="">Country *</option>
                  <option value="US">United States</option>
                  <option value="UK">United Kingdom</option>
                  <option value="IN">India</option>
                  <option value="EU">Europe</option>
                </select>
              </div>
              <div className="flex justify-end">
                <Button type="submit">Continue to Payment</Button>
              </div>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handlePlaceOrder}>
              <h2 className="text-3xl font-serif text-white mb-8 tracking-widest">Payment Method</h2>
              
              <div className="space-y-4 mb-10">
                <label className="flex items-center p-4 border border-border-glass rounded cursor-pointer transition-colors hover:border-gold">
                  <input type="radio" name="payment" defaultChecked className="text-gold focus:ring-gold bg-transparent" />
                  <span className="ml-4 text-white uppercase tracking-widest text-sm">Credit Card</span>
                </label>
                <div className="pl-8 space-y-4 mt-2 mb-6">
                  <input type="text" placeholder="Card Number *" required className="uppercase tracking-widest text-sm" />
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="MM/YY *" required className="uppercase tracking-widest text-sm" />
                    <input type="text" placeholder="CVC *" required className="uppercase tracking-widest text-sm" />
                  </div>
                </div>
                
                <label className="flex items-center p-4 border border-border-glass rounded cursor-pointer transition-colors hover:border-gold">
                  <input type="radio" name="payment" className="text-gold focus:ring-gold bg-transparent" />
                  <span className="ml-4 text-white uppercase tracking-widest text-sm">PayPal</span>
                </label>
              </div>

              {/* Order Summary */}
              <div className="border-t border-border-glass pt-6 mb-4">
                <h4 className="text-sm text-gray-400 uppercase tracking-widest mb-4">Order Summary</h4>
                <div className="space-y-2 mb-4">
                  {items.map(item => (
                    <div key={item.product.id} className="flex justify-between text-sm">
                      <span className="text-gray-300">{item.product.name} × {item.quantity}</span>
                      <span className="text-white">{formatCurrency(item.quantity * parseFloat(item.product.discount_price || item.product.price))}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-border-glass pt-6 flex justify-between items-center mb-10">
                 <span className="text-gray-400 uppercase tracking-widest text-sm">Total to pay</span>
                 <span className="text-3xl font-serif text-white">{formatCurrency(total)}</span>
              </div>

              <div className="flex justify-between items-center">
                <button type="button" onClick={() => setStep(1)} className="text-gold text-sm uppercase tracking-widest hover:text-white transition-colors">
                  &lt; Back
                </button>
                <Button type="submit" disabled={isPlacing || !isAuthenticated}>
                  {isPlacing ? 'Placing Order...' : 'Place Order'}
                </Button>
              </div>
            </form>
          )}

          {step === 3 && (
            <div className="text-center py-16 flex flex-col items-center">
              <motion.div 
                initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="w-24 h-24 rounded-full bg-gold/20 flex items-center justify-center text-gold mb-8"
              >
                <FiCheckCircle size={48} />
              </motion.div>
              <h2 className="text-4xl font-serif text-white mb-4">Order Confirmed</h2>
              <p className="text-gray-400 tracking-widest uppercase text-sm mb-2">Thank you for your purchase.</p>
              <p className="text-gray-500 text-xs tracking-widest uppercase mb-8">Redirecting to your profile...</p>
              
              <div className="w-12 h-1 bg-border-glass rounded-full overflow-hidden">
                <motion.div 
                  initial={{ x: '-100%' }} animate={{ x: '100%' }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                  className="w-full h-full bg-gold rounded-full"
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
