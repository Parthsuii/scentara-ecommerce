import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseClass = variant === 'primary' 
    ? 'btn-primary' 
    : variant === 'outline' 
      ? 'btn-outline' 
      : 'text-glacier hover:text-white transition-colors uppercase tracking-widest text-sm font-medium';

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={`${baseClass} ${className}`}
      {...props}
    >
      {/* For primary btn, add a subtle inner shimmer effect */}
      {variant === 'primary' && (
        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full hover:animate-[shimmer_1.5s_infinite]" />
      )}
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

export default Button;
