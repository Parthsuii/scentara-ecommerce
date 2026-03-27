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
    <div className="min-h-screen bg-dark pt-32 pb-24 relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <h1 className="text-4xl md:text-5xl font-serif text-white tracking-widest mb-12 border-b border-border-glass pb-6">
          Your Shopping Bag
        </h1>

        {items.length === 0 ? (
          <div className="text-center py-32 flex flex-col items-center">
            <div className="w-24 h-24 rounded-full border border-border-glass flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(255,255,255,0.05)] text-gray-500">
               <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
            </div>
            <h3 className="font-serif text-2xl text-white mb-2">Your bag is empty</h3>
            <p className="text-gray-400 mb-8 uppercase tracking-widest text-sm">Discover your next signature scent.</p>
            <Link to="/shop">
              <Button>Explore Collection</Button>
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-12 border-t border-border-glass pt-10">
            {/* Items List */}
            <div className="flex-grow space-y-6">
              <AnimatePresence>
                {items.map(item => (
                   <CartItem key={item.product.id} item={item} />
                ))}
              </AnimatePresence>
            </div>

            {/* Order Summary */}
            <div className="w-full lg:w-96 shrink-0">
               <div className="glass-card p-8 sticky top-32">
                  <h3 className="font-serif text-2xl text-white mb-8 border-b border-border-glass pb-4">Order Summary</h3>
                  
                  <div className="space-y-4 text-gray-300 mb-8">
                    <div className="flex justify-between">
                       <span>Subtotal</span>
                       <span className="text-white">{formatCurrency(total)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                       <span>Shipping</span>
                       <span className="text-green-500">Free</span>
                    </div>
                    <div className="flex justify-between text-sm">
                       <span>Tax</span>
                       <span>Calculated at checkout</span>
                    </div>
                  </div>

                  <div className="border-t border-border-glass pt-6 mb-8 flex justify-between items-end">
                     <span className="uppercase tracking-widest text-sm text-gray-400">Total</span>
                     <span className="text-3xl font-serif text-white text-glow">{formatCurrency(total)}</span>
                  </div>

                  <Link to="/checkout" className="block">
                     <Button className="w-full">Proceed to Checkout</Button>
                  </Link>

                  <div className="mt-6 flex items-center justify-center space-x-4 text-gray-500 text-xs uppercase tracking-widest">
                     <span>Secure Payment</span>
                     <span className="w-1 h-1 bg-gold rounded-full" />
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
