import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import ProductCard from '../components/product/ProductCard';

const MOCK_PRODUCTS = [
  { id: 1, name: 'Aurora Silver', price: 199.99, image: '/images/scentara_hero.png', category: 'Fresh' },
  { id: 2, name: 'Stealth Black', price: 249.99, image: '/images/coco_noir.png', category: 'Woody' },
  { id: 3, name: 'Glacier White', price: 189.99, image: 'https://images.unsplash.com/photo-1563170351-be82bc888aa4?q=80&w=600&auto=format&fit=crop', category: 'Floral' },
  { id: 4, name: 'Polar Glass', price: 299.99, image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=600&auto=format&fit=crop', category: 'Aquatic' },
];

const TextMarquee = () => {
  return (
    <div className="overflow-hidden whitespace-nowrap py-10 opacity-10 uppercase tracking-widest text-6xl md:text-9xl font-display font-bold text-white brutalist-border-bottom relative">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
        className="inline-block"
      >
        <span className="mx-8">COLLECTION ARTIC 01</span>
        <span className="mx-8">——</span>
        <span className="mx-8">COLLECTION ARTIC 01</span>
        <span className="mx-8">——</span>
        <span className="mx-8">COLLECTION ARTIC 01</span>
      </motion.div>
    </div>
  );
};

const FadeInWord = ({ text, delay = 0 }) => {
  return (
    <motion.div
      initial={{ y: "100%", opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay }}
      className="inline-block overflow-hidden"
    >
      {text}
    </motion.div>
  );
};

const Home = () => {
  const { scrollYProgress } = useScroll();
  const yHeroText = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const scaleHeroImg = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-darker min-h-screen">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Overlay image */}
        <div 
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-luminosity"
        ></div>

        <div className="container mx-auto px-6 h-full flex flex-col md:flex-row items-center relative z-10 pt-20">
          
          {/* Left Text Block */}
          <motion.div 
            style={{ y: yHeroText }}
            className="w-full md:w-1/2 flex flex-col justify-center space-y-8"
          >
            <div className="text-[10px] uppercase tracking-crazy text-gray-400 mb-4 border-l border-glacier pl-4">
              /// Series. Artic 01. /// S2026.
            </div>
            
            <h1 className="text-7xl md:text-9xl font-display font-medium text-white leading-[0.9] tracking-tight">
              <FadeInWord text="GLACIAL" delay={0.2} /> <br />
              <div className="flex bg-clip-text text-transparent bg-gradient-to-r from-gray-200 to-glacier">
                <FadeInWord text="ESSENCE" delay={0.4} />
                <span className="text-xl md:text-3xl ml-4 mt-4 font-sans tracking-widest text-white/50">™</span>
              </div>
            </h1>

            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
              className="flex space-x-12 text-xs uppercase tracking-widest text-gray-400 mt-12"
            >
              <div>
                <span className="block mb-2 text-white">Size</span>
                <span className="block opacity-50">50ML // 100ML // Extrait</span>
              </div>
              <div>
                <span className="block mb-2 text-white">Profile</span>
                <span className="block opacity-50">Cold // Sharp // Oceanic</span>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2 }}
              className="flex items-center space-x-6 mt-12"
            >
              <div className="h-16 w-16 border border-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-darker transition-colors cursor-pointer group">
                 <span className="group-hover:rotate-45 transition-transform duration-300 block">↗</span>
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-glacier mb-1">Add to Selection</div>
                <div className="text-xl font-display">$189.99</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Floating Image Block */}
          <div className="w-full md:w-1/2 h-full absolute md:relative inset-0 flex items-center justify-center md:justify-end pointer-events-none md:pointer-events-auto opacity-30 md:opacity-100 mix-blend-screen md:mix-blend-normal">
            <motion.img 
              style={{ scale: scaleHeroImg }}
              className="max-h-[80vh] object-cover animate-breathe filter drop-shadow-2xl"
              src="/images/scentara_hero.png" 
              alt="Glacial Perfume" 
            />
          </div>

        </div>
      </section>

      {/* Scrolling Marquee */}
      <TextMarquee />

      {/* 2. THE GRID (Shop section) */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 brutalist-border-bottom pb-8">
            <h2 className="text-5xl md:text-7xl font-display font-medium text-white uppercase tracking-tight">
              New Output
            </h2>
            <div className="flex items-center space-x-4 mt-6 md:mt-0">
               <div className="text-xs uppercase tracking-widest text-gray-500 hidden md:block mr-12 text-right leading-loose">
                  [ New Collection ]<br/>
                  ( REF. 89 )<br/>
                  [ PERFUME ]
               </div>
               <Link to="/shop">
                 <Button variant="outline" className="text-xs">Filters</Button>
               </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-16">
             {MOCK_PRODUCTS.map((product, i) => (
               <motion.div 
                 key={product.id}
                 initial={{ opacity: 0, y: 50 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true, margin: "-100px" }}
                 transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                 className="group cursor-pointer"
               >
                 <div className="bg-dark/40 border border-white/5 h-[400px] mb-6 overflow-hidden relative flex items-center justify-center p-8 transition-colors group-hover:border-glacier/30">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-700 ease-out transform group-hover:scale-110 object-center mix-blend-screen" 
                    />
                    <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-[10px] bg-white text-darker font-bold px-2 py-1 tracking-widest uppercase">Select</span>
                    </div>
                 </div>
                 <div className="flex justify-between items-start">
                   <div>
                     <h3 className="text-sm font-bold text-white uppercase tracking-widest">{product.name}</h3>
                     <p className="text-[10px] text-gray-400 mt-2 uppercase tracking-crazy">{product.category}</p>
                   </div>
                   <div className="text-sm text-glacier font-display">${product.price}</div>
                 </div>
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* 3. PARALLAX MANIFESTO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-darker">
        
        {/* Massive background text */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="absolute inset-0 flex flex-col justify-center items-center opacity-5 pointer-events-none select-none z-0"
        >
          <span className="text-[20vw] font-display font-bold leading-none tracking-tighter title-mask">SCENTARA</span>
          <span className="text-[20vw] font-display font-bold leading-none tracking-tighter title-mask">ARTIC_01</span>
        </motion.div>

        {/* Foreground Content */}
        <div className="container mx-auto px-6 relative z-10 flex flex-col justify-end h-full py-20 pb-40">
           <div className="w-full md:w-1/2">
             <div className="text-xs uppercase tracking-crazy text-glacier mb-6 border-l border-glacier pl-4">
                Manifesto.
             </div>
             <h2 className="text-5xl md:text-8xl font-display font-bold text-white uppercase leading-none tracking-tighter mb-8">
               Built for cold<br/>
               Made for height<br/>
               <span className="text-gray-500">Forged to last</span>
             </h2>
             <p className="text-gray-400 text-sm max-w-md leading-loose tracking-widest uppercase mb-12">
               Scentara was born in the mountains. Not as a trend, but as a response. We extract the purest glacial essences.
             </p>
             <Link to="/about">
               <Button variant="primary">Read Our Story <span className="ml-2 font-black">↗</span></Button>
             </Link>
           </div>
        </div>

      </section>

    </div>
  );
};

export default Home;
