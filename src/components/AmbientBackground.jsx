import { motion } from 'framer-motion';

export default function AmbientBackground() {
  return (
    <div className="ambient" aria-hidden="true">
      <motion.div
        className="mesh mesh-one"
        animate={{ x: [0, 60, -20, 0], y: [0, -40, 30, 0], scale: [1, 1.12, 0.96, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="mesh mesh-two"
        animate={{ x: [0, -70, 30, 0], y: [0, 35, -25, 0], scale: [1, 0.92, 1.08, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="mesh mesh-three"
        animate={{ x: [0, 40, -60, 0], y: [0, 55, -15, 0], opacity: [0.22, 0.34, 0.18, 0.22] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="noise" />
      <div className="grid-light" />
    </div>
  );
}
