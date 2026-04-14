import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '../context/useCartStore';
import CartItem from '../components/cart/CartItem';
import Button from '../components/common/Button';
import { formatCurrency } from '../utils/formatCurrency';

const Cart = () => {
  const items = useCartStore((s) => s.items);
  const getTotal = useCartStore((s) => s.getTotal);
  const total = getTotal();

  return (
    <div className="min-h-screen bg-darker pt-32 pb-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-glacier/5 rounded-full blur-[150px] pointer-events-none translate-x-1/2 -translate-y-1/2" />
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="mb-12 brutalist-border-bottom pb-8">
          <div className="text-[10px] uppercase tracking-crazy text-glacier mb-4 border-l border-glacier pl-4">
            /// Your Selection.
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-medium text-white uppercase tracking-tight">
            Shopping Bag
          </h1>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-32 flex flex-col items-center">
            <div className="w-24 h-24 border border-white/10 flex items-center justify-center mb-8 text-gray-600">
               <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
            </div>
            <h3 className="font-display text-2xl text-white mb-3 uppercase tracking-widest">Empty</h3>
            <p className="text-gray-500 mb-10 uppercase tracking-crazy text-[10px]">Discover your next signature.</p>
            <Link to="/shop">
              <Button>Explore Collection <span className="ml-2">↗</span></Button>
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-16 border-t border-white/5 pt-10">
            {/* Items List */}
            <div className="flex-grow space-y-4">
              <AnimatePresence>
                {items.map(item => (
                   <CartItem key={item.product.id} item={item} />
                ))}
              </AnimatePresence>
            </div>

            {/* Order Summary */}
            <div className="w-full lg:w-96 shrink-0">
               <div className="glass p-8 sticky top-32">
                 <h3 className="font-display text-sm tracking-crazy uppercase text-white mb-8 pb-4 border-b border-white/5">Order Summary</h3>
                 
                 <div className="space-y-4 text-gray-400 mb-8 text-sm tracking-wider">
                   <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="text-white font-display">{formatCurrency(total)}</span>
                   </div>
                   <div className="flex justify-between">
                      <span>Shipping</span>
                      <span className="text-glacier">Free</span>
                   </div>
                   <div className="flex justify-between">
                      <span>Tax</span>
                      <span className="text-gray-500">At checkout</span>
                   </div>
                 </div>

                 <div className="border-t border-white/5 pt-6 mb-8 flex justify-between items-end">
                    <span className="uppercase tracking-crazy text-[10px] text-gray-500">Total</span>
                    <span className="text-3xl font-display text-white">{formatCurrency(total)}</span>
                 </div>

                 <Link to="/checkout" className="block">
                    <Button className="w-full">Proceed to Checkout</Button>
                 </Link>

                 <div className="mt-6 flex items-center justify-center space-x-4 text-gray-500 text-[9px] uppercase tracking-crazy">
                    <span>Secure Payment</span>
                    <span className="w-1 h-1 bg-glacier rounded-full" />
                    <span>Free Returns</span>
                 </div>
               </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
