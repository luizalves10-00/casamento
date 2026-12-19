import { motion, useReducedMotion } from 'framer-motion';

export function Passarinho() {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ x: '-15%', y: 36, opacity: 0 }}
      animate={{
        x: ['-15%', '45%', '115%'],
        y: [36, 14, 28],
        opacity: [0, 0.85, 0],
      }}
      transition={{
        duration: 4.8,
        delay: 0.6,
        ease: 'easeInOut',
      }}
      style={{
        position: 'absolute',
        top: '18%',
        left: 0,
        width: '100%',
        pointerEvents: 'none',
        zIndex: 15,
      }}
    >
      <svg
        width="38"
        height="26"
        viewBox="0 0 38 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M2 16C8 14 13 10 18 13C22 15 27 12 35 6C28 14 23 18 17 18C12 18 7 19 2 16Z"
          fill="#FFFFFF"
          fillOpacity="0.88"
        />
        <path
          d="M15 12C12 6 7 3 3 3C8 6 11 9 13 13"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}
