import { motion } from 'framer-motion';

const Loader = ({ fullScreen = true }) => {
  const containerClass = fullScreen 
    ? "fixed inset-0 z-[100] bg-darker flex items-center justify-center"
    : "w-full h-64 flex items-center justify-center";

  return (
    <div className={containerClass}>
      <div className="flex flex-col items-center">
        {/* Pulsing bars */}
        <div className="flex items-end space-x-1.5 h-12 mb-6">
          {[0, 1, 2, 3, 4].map(i => (
            <motion.div
              key={i}
              className="w-1 bg-glacier"
              animate={{ 
                height: [8, 32, 8],
                opacity: [0.3, 1, 0.3]
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 1, 
                ease: 'easeInOut',
                delay: i * 0.12
              }}
            />
          ))}
        </div>
        <span className="text-[9px] uppercase tracking-crazy text-gray-500">Loading</span>
      </div>
    </div>
  );
};

export default Loader;
