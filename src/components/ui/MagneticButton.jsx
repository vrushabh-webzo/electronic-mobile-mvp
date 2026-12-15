import { motion } from 'framer-motion';
import { useMagnetic } from '@/hooks/useMagnetic';

export default function MagneticButton({
  children,
  className = 'btn-pill',
  onClick,
  type = 'button',
  disabled = false,
  ...props
}) {
  const { ref, position, onMouseMove, onMouseLeave } = useMagnetic(0.2);

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      animate={{ x: position.x, y: position.y }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 350, damping: 22 }}
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  );
}
