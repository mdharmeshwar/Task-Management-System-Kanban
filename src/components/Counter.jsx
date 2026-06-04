import { motion, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Counter({ value, suffix = '' }) {
  const spring = useSpring(0, { stiffness: 90, damping: 18 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  useEffect(() => {
    return spring.on('change', (latest) => {
      setDisplayValue(Math.round(latest));
    });
  }, [spring]);

  return <motion.strong>{displayValue}{suffix}</motion.strong>;
}
