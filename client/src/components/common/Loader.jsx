import { motion } from 'framer-motion';

const Loader = ({ fullScreen = true }) => {
  const containerClass = fullScreen 
    ? "fixed inset-0 z-[100] bg-dark flex items-center justify-center"
    : "w-full h-64 flex items-center justify-center";

  return (
    <div className={containerClass}>
      <motion.div
        animate={{ 
          rotateY: [0, 360],
          y: [-10, 10, -10]
        }}
        transition={{ 
          rotateY: { repeat: Infinity, duration: 3, ease: 'linear' },
          y: { repeat: Infinity, duration: 2, ease: 'easeInOut' }
        }}
        className="relative w-24 h-32 perspective-1000"
      >
        {/* Abstract Perfume Bottle 3D Representation */}
        <div className="absolute inset-0 border-2 border-gold rounded-t-3xl rounded-b-md before:content-[''] before:absolute before:-top-6 before:left-1/2 before:-translate-x-1/2 before:w-6 before:h-6 before:border-2 before:border-rose-gold before:rounded-sm shadow-[0_0_15px_rgba(212,175,55,0.3)]">
          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-gold/40 to-transparent rounded-b-sm" />
        </div>
      </motion.div>
    </div>
  );
};

export default Loader;
