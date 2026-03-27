import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiPackage, FiMapPin, FiSettings, FiLogOut } from 'react-icons/fi';
import { useAuthStore } from '../context/useAuthStore';
import api from '../services/api';
import { formatCurrency } from '../utils/formatCurrency';

const Profile = () => {
  const { user, logout } = useAuthStore();
  const [activeTab, setActiveTab] = useState('orders'); // 'orders', 'addresses', 'settings'
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (activeTab === 'orders') {
      api.get('/orders').then(res => setOrders(res.data.data)).catch(console.error);
    }
  }, [activeTab]);

  if (!user) return <div className="min-h-screen bg-dark pt-32 text-center text-white">Please log in.</div>;

  return (
    <div className="min-h-screen bg-dark pt-32 pb-24 border-t border-border-glass">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Sidebar */}
          <div className="col-span-1">
            <div className="glass-card p-6 mb-8 text-center">
              <div className="w-24 h-24 rounded-full bg-darker border border-gold/50 mx-auto flex items-center justify-center text-gold text-3xl font-serif mb-4">
                 {user.name.charAt(0)}
              </div>
              <h2 className="text-xl font-serif text-white">{user.name}</h2>
              <p className="text-sm text-gray-400 mt-1">{user.email}</p>
            </div>

            <nav className="glass p-2">
              {[
                { id: 'orders', icon: FiPackage, label: 'Order History' },
                { id: 'addresses', icon: FiMapPin, label: 'Addresses' },
                { id: 'settings', icon: FiSettings, label: 'Account Settings' }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-4 px-4 py-4 uppercase tracking-widest text-xs transition-colors ${activeTab === item.id ? 'bg-white/5 text-gold border-l-2 border-gold' : 'text-gray-400 hover:text-white hover:bg-white/5 border-l-2 border-transparent'}`}
                >
                  <item.icon size={16} />
                  <span>{item.label}</span>
                </button>
              ))}
              <button 
                onClick={logout}
                className="w-full flex items-center space-x-4 px-4 py-4 uppercase tracking-widest text-xs text-rose-gold border-l-2 border-transparent hover:bg-white/5"
              >
                <FiLogOut size={16} />
                <span>Sign Out</span>
              </button>
            </nav>
          </div>

          {/* Main Content */}
          <div className="col-span-1 md:col-span-3">
            <motion.div 
               key={activeTab}
               initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}
               className="glass-card p-8 min-h-[500px]"
            >
              {activeTab === 'orders' && (
                <div>
                  <h3 className="text-2xl font-serif text-white mb-8 border-b border-border-glass pb-4">Order History</h3>
                  {orders.length === 0 ? (
                    <p className="text-gray-400">You haven't placed any orders yet.</p>
                  ) : (
                    <div className="space-y-6">
                      {orders.map(order => (
                        <div key={order.id} className="border border-border-glass p-6 group hover:border-gold/30 transition-colors">
                          <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/5">
                            <div>
                               <p className="text-xs text-gray-500 tracking-widest uppercase mb-1">Order #{order.id}</p>
                               <p className="text-sm text-white">{new Date(order.created_at).toLocaleDateString()}</p>
                            </div>
                            <div className="text-right">
                               <p className="text-xs text-gray-500 tracking-widest uppercase mb-1">Status</p>
                               <p className={`text-sm tracking-widest uppercase ${order.status === 'delivered' ? 'text-green-500' : 'text-gold'}`}>{order.status}</p>
                            </div>
                            <div className="text-right">
                               <p className="text-xs text-gray-500 tracking-widest uppercase mb-1">Total</p>
                               <p className="text-sm text-white">{formatCurrency(order.total)}</p>
                            </div>
                          </div>
                          
                          <div className="space-y-4">
                             {order.items?.map(item => (
                               <div key={item.id} className="flex items-center space-x-4">
                                  <div className="w-16 h-16 bg-darker p-1 border border-border-glass">
                                    <img src={item.product?.images?.[0]?.image_url || 'https://via.placeholder.com/64'} alt="" className="w-full h-full object-contain" />
                                  </div>
                                  <div>
                                    <p className="text-white text-sm">{item.product?.name}</p>
                                    <p className="text-gray-500 text-xs mt-1">Qty: {item.quantity} • {formatCurrency(item.unit_price)}</p>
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
                  <h3 className="text-2xl font-serif text-white mb-8 border-b border-border-glass pb-4">Saved Addresses</h3>
                  <p className="text-gray-400">Manage your shipping and billing addresses.</p>
                  {/* Additional form to add/edit addresses would go here */}
                </div>
              )}

              {activeTab === 'settings' && (
                <div>
                  <h3 className="text-2xl font-serif text-white mb-8 border-b border-border-glass pb-4">Account Settings</h3>
                  <p className="text-gray-400">Update your personal information and password.</p>
                  {/* Account update form would go here */}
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
