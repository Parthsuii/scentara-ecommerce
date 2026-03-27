import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiMinus, FiHeart, FiShare2, FiStar } from 'react-icons/fi';
import api from '../services/api';
import Loader from '../components/common/Loader';
import Button from '../components/common/Button';
import { formatCurrency } from '../utils/formatCurrency';
import { useCartStore } from '../context/useCartStore';

const ScentNotes = ({ top, heart, base }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
      {[
        { title: 'Top Notes', notes: top, desc: 'The initial, fleeting impression.', delay: 0 },
        { title: 'Heart Notes', notes: heart, desc: 'The core narrative of the fragrance.', delay: 0.2 },
        { title: 'Base Notes', notes: base, desc: 'The enduring, lasting memory.', delay: 0.4 }
      ].map((tier, idx) => (
        <motion.div 
          key={tier.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 + tier.delay, duration: 0.6 }}
          className="glass-card p-6 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-[30px] -translate-y-1/2 translate-x-1/2 group-hover:bg-gold/10 transition-colors" />
          <h4 className="text-gold font-serif text-lg tracking-widest mb-1">{tier.title}</h4>
          <p className="text-xs text-gray-500 mb-4 tracking-widest uppercase">{tier.desc}</p>
          <div className="flex flex-wrap gap-2">
            {tier.notes?.map(note => (
               <span key={note} className="text-sm text-gray-300 bg-white/5 border border-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
                 {note}
               </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

const ProductPage = () => {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeImage, setActiveImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('notes'); // 'notes', 'details', 'reviews'
  
  const { addItem } = useCartStore();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${slug}`);
        setProduct(data.data);
        const primary = data.data.images?.find(i => i.is_primary)?.image_url || data.data.images?.[0]?.image_url;
        setActiveImage(primary);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProduct();
    window.scrollTo(0, 0);
  }, [slug]);

  if (isLoading) return <Loader />;
  if (!product) return <div className="min-h-screen flex items-center justify-center text-white">Product not found.</div>;

  const handleAddToCart = () => addItem(product, quantity);

  return (
    <div className="min-h-screen bg-dark pt-24 pb-24 border-t border-border-glass">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Breadcrumb */}
        <div className="text-xs uppercase tracking-widest text-gray-500 mb-10 flex space-x-2">
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <span>/</span>
          <Link to={`/shop?category=${product.category?.slug}`} className="hover:text-gold transition-colors">{product.category?.name}</Link>
          <span>/</span>
          <span className="text-gold">{product.name}</span>
        </div>

        {/* Main Product Area */}
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* 3D Immersive Image Gallery */}
          <div className="w-full lg:w-1/2 flex flex-col gap-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}
              className="relative w-full aspect-square glass-card flex items-center justify-center p-10 overflow-hidden group"
            >
              {/* Radial gradient background behind bottle */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gold/20 via-transparent to-transparent opacity-50 transition-opacity duration-500 group-hover:opacity-80" />
              
              <AnimatePresence mode="wait">
                <motion.img 
                  key={activeImage}
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5 }}
                  src={activeImage} alt={product.name}
                  className="w-full h-full object-contain relative z-10 preserve-3d animate-float"
                  style={{ filter: 'drop-shadow(0 40px 50px rgba(0,0,0,0.6))' }}
                />
              </AnimatePresence>
            </motion.div>
            
            {/* Thumbnails */}
            {product.images?.length > 1 && (
              <div className="flex justify-center gap-4">
                {product.images.map((img, idx) => (
                  <button 
                    key={img.id} onClick={() => setActiveImage(img.image_url)}
                    className={`relative w-24 h-24 glass-card overflow-hidden transition-all duration-300 ${activeImage === img.image_url ? 'border-gold ring-1 ring-gold/50 scale-105' : 'border-border-glass opacity-60 hover:opacity-100'}`}
                  >
                    <img src={img.image_url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-1/2 flex flex-col justify-center"
          >
            <div className="flex justify-between items-start mb-2">
              <span className="text-gold tracking-widest text-sm uppercase">{product.brand?.name}</span>
              <div className="flex space-x-3">
                <button className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-300 hover:text-rose-gold transition-colors"><FiHeart /></button>
                <button className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-300 hover:text-gold transition-colors"><FiShare2 /></button>
              </div>
            </div>

            <h1 className="text-4xl lg:text-5xl font-serif text-white mb-4 leading-tight">{product.name}</h1>
            
            <div className="flex items-center space-x-4 mb-8 text-sm">
              <div className="flex text-gold"><FiStar className="fill-current" /><FiStar className="fill-current" /><FiStar className="fill-current" /><FiStar className="fill-current" /><FiStar /></div>
              <span className="text-gray-400">({product.reviews?.length || 0} Reviews)</span>
              <span className="text-gray-600">|</span>
              <span className="text-gray-300">{product.size_ml}ml</span>
              <span className="text-gray-600">|</span>
              <span className="text-gray-300 uppercase tracking-widest">{product.concentration}</span>
            </div>

            <p className="text-gray-400 text-lg leading-relaxed mb-10 font-light">
              {product.description}
            </p>

            <div className="flex items-end space-x-6 mb-10">
              {product.discount_price ? (
                <div>
                  <div className="text-gray-500 line-through text-lg">{formatCurrency(product.price)}</div>
                  <div className="text-4xl text-white font-serif text-glow">{formatCurrency(product.discount_price)}</div>
                </div>
              ) : (
                <div className="text-4xl text-white font-serif text-glow">{formatCurrency(product.price)}</div>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-6 mb-12">
              <div className="flex items-center glass border border-border-glass h-14 w-full sm:w-32 justify-between px-4">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-gray-400 hover:text-white"><FiMinus /></button>
                <span className="text-white font-medium">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="text-gray-400 hover:text-white"><FiPlus /></button>
              </div>
              <Button variant="primary" className="flex-grow h-14" onClick={handleAddToCart}>
                Add to Bag
              </Button>
            </div>

            {/* Info Tabs */}
            <div className="border-t border-border-glass pt-8">
              <div className="flex space-x-8 mb-6 border-b border-border-glass">
                {['notes', 'details', 'reviews'].map(tab => (
                  <button 
                    key={tab} onClick={() => setActiveTab(tab)}
                    className={`pb-4 uppercase tracking-widest text-sm transition-colors relative ${activeTab === tab ? 'text-gold' : 'text-gray-500 hover:text-white'}`}
                  >
                    {tab}
                    {activeTab === tab && <motion.div layoutId="tabIndicator" className="absolute bottom-0 left-0 w-full h-[1px] bg-gold" />}
                  </button>
                ))}
              </div>
              
              <AnimatePresence mode="wait">
                <motion.div 
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}
                >
                  {activeTab === 'notes' && (
                    <ScentNotes top={product.notes_top} heart={product.notes_heart} base={product.notes_base} />
                  )}
                  {activeTab === 'details' && (
                    <div className="text-sm text-gray-400 space-y-4">
                      <p><strong>SKU:</strong> {product.sku}</p>
                      <p><strong>Gender:</strong> <span className="capitalize">{product.gender}</span></p>
                      <p><strong>Origin:</strong> {product.brand?.origin}</p>
                      <p><strong>Concentration:</strong> {product.concentration?.toUpperCase()}</p>
                      <p className="pt-2 italic">Apply to pulse points (wrist, inner elbow, and neck) and avoid rubbing into skin as this breaks down the fragrance molecules.</p>
                    </div>
                  )}
                  {activeTab === 'reviews' && (
                    <div className="text-sm text-gray-400">
                      {product.reviews?.length > 0 ? (
                        <div className="space-y-6">
                           {product.reviews.map(rev => (
                             <div key={rev.id} className="border-b border-white/5 pb-4">
                                <div className="flex text-gold mb-2">{'★'.repeat(rev.rating)}{'☆'.repeat(5-rev.rating)}</div>
                                <h5 className="text-white font-medium mb-1">{rev.title}</h5>
                                <p>{rev.body}</p>
                             </div>
                           ))}
                        </div>
                      ) : (
                        <p>No reviews yet. Be the first to review this exceptional fragrance.</p>
                      )}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
