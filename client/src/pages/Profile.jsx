import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { User, Package, MapPin, Settings, LogOut } from 'lucide-react';
import { useAuthStore } from '../context/useAuthStore';
import api from '../services/api';
import { formatCurrency } from '../utils/formatCurrency';

const Profile = () => {
  const { user, logout } = useAuthStore();
  const [activeTab, setActiveTab] = useState('orders');
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (activeTab === 'orders') {
      api.get('/orders').then(res => setOrders(res.data.data)).catch(console.error);
    }
  }, [activeTab]);

  if (!user) return <div className="min-h-screen bg-darker pt-32 text-center text-white font-display tracking-crazy uppercase text-sm">Please log in.</div>;

  return (
    <div className="min-h-screen bg-darker pt-32 pb-24 border-t border-white/5">
      <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Sidebar */}
          <div className="col-span-1">
            <div className="glass p-8 mb-6 text-center">
              <div className="w-20 h-20 border border-glacier/30 mx-auto flex items-center justify-center text-glacier text-3xl font-display mb-4">
                 {user.name.charAt(0)}
              </div>
              <h2 className="text-lg font-display text-white tracking-widest uppercase">{user.name}</h2>
              <p className="text-[10px] text-gray-500 mt-2 tracking-crazy uppercase">{user.email}</p>
            </div>

            <nav className="glass">
              {[
                { id: 'orders', icon: Package, label: 'Orders' },
                { id: 'addresses', icon: MapPin, label: 'Addresses' },
                { id: 'settings', icon: Settings, label: 'Settings' }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-4 px-5 py-4 uppercase tracking-crazy text-[10px] transition-all duration-300 ${activeTab === item.id ? 'bg-white/5 text-glacier border-l-2 border-glacier' : 'text-gray-500 hover:text-white hover:bg-white/5 border-l-2 border-transparent'}`}
                >
                  <item.icon size={14} />
                  <span>{item.label}</span>
                </button>
              ))}
              <button 
                onClick={logout}
                className="w-full flex items-center space-x-4 px-5 py-4 uppercase tracking-crazy text-[10px] text-red-400 border-l-2 border-transparent hover:bg-white/5 transition-colors"
              >
                <LogOut size={14} />
                <span>Sign Out</span>
              </button>
            </nav>
          </div>

          {/* Main Content */}
          <div className="col-span-1 md:col-span-3">
            <motion.div 
               key={activeTab}
               initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
               className="glass p-8 min-h-[500px]"
            >
              {activeTab === 'orders' && (
                <div>
                  <h3 className="text-sm font-display text-white mb-8 pb-4 border-b border-white/5 tracking-crazy uppercase">Order History</h3>
                  {orders.length === 0 ? (
                    <p className="text-gray-500 text-xs tracking-wider uppercase">No orders yet.</p>
                  ) : (
                    <div className="space-y-4">
                      {orders.map(order => (
                        <div key={order.id} className="border border-white/5 p-6 group hover:border-glacier/20 transition-all duration-500">
                          <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/5">
                            <div>
                               <p className="text-[9px] text-gray-500 tracking-crazy uppercase mb-1">Order #{order.id}</p>
                               <p className="text-xs text-white tracking-wider">{new Date(order.created_at).toLocaleDateString()}</p>
                            </div>
                            <div className="text-right">
                               <p className="text-[9px] text-gray-500 tracking-crazy uppercase mb-1">Status</p>
                               <p className={`text-xs tracking-crazy uppercase ${order.status === 'delivered' ? 'text-green-400' : 'text-glacier'}`}>{order.status}</p>
                            </div>
                            <div className="text-right">
                               <p className="text-[9px] text-gray-500 tracking-crazy uppercase mb-1">Total</p>
                               <p className="text-sm text-white font-display">{formatCurrency(order.total)}</p>
                            </div>
                          </div>
                          
                          <div className="space-y-3">
                             {order.items?.map(item => (
                               <div key={item.id} className="flex items-center space-x-4">
                                  <div className="w-14 h-14 bg-darker p-1 border border-white/5 shrink-0">
                                    <img src={item.product?.images?.[0]?.image_url || 'https://via.placeholder.com/64'} alt="" className="w-full h-full object-contain filter grayscale-[30%]" />
                                  </div>
                                  <div>
                                    <p className="text-white text-xs uppercase tracking-widest">{item.product?.name}</p>
                                    <p className="text-gray-500 text-[10px] mt-1 tracking-wider">Qty: {item.quantity} • {formatCurrency(item.unit_price)}</p>
                                  </div>
                               </div>
                             ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'addresses' && (
                <div>
                  <h3 className="text-sm font-display text-white mb-8 pb-4 border-b border-white/5 tracking-crazy uppercase">Saved Addresses</h3>
                  <p className="text-gray-500 text-xs tracking-wider uppercase">Manage your shipping and billing addresses.</p>
                </div>
              )}

              {activeTab === 'settings' && (
                <div>
                  <h3 className="text-sm font-display text-white mb-8 pb-4 border-b border-white/5 tracking-crazy uppercase">Account Settings</h3>
                  <p className="text-gray-500 text-xs tracking-wider uppercase">Update your personal information and password.</p>
                </div>
              )}

            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;
