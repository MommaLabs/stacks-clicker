import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSound } from '../../hooks/useSound';

/**
 * FAB that appears when the user scrolls down, allowing quick scroll to top.
 */
export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const { playSound } = useSound();

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          type="button"
          className="scroll-to-top secondary-button btn-sm glass-card"
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0.3, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.3, y: 50, transition: { duration: 0.2 } }}
          whileHover={{ 
            y: -5, 
            scale: 1.1, 
            backgroundColor: 'var(--primary)',
            boxShadow: '0 10px 25px -5px var(--primary-glow)' 
          }}
          whileTap={{ scale: 0.9, y: 0 }}
          onHoverStart={() => playSound('hover')}
          transition={{ type: 'spring', stiffness: 500, damping: 15 }}
          aria-label="Scroll back to top of the page"
          title="Scroll to Top"
        >
          <motion.span 
            initial={{ y: 2 }}
            animate={{ y: [2, -2, 2] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            aria-hidden="true"
          >
            ▲
          </motion.span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
