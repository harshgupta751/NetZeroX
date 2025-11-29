import { useState, useEffect } from 'react';
import { animateCounter } from '../utils/animations';

export const useCounter = (target, duration = 2000, trigger = true) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (trigger) {
      const timer = animateCounter(setCount, target, duration);
      return () => clearInterval(timer);
    }
  }, [target, duration, trigger]);

  return count;
};
