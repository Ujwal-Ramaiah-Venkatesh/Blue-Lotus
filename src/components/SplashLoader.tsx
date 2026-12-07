import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BRAND_INFO } from '../data/eventData';

interface SplashLoaderProps {
  onComplete: () => void;
}

export function SplashLoader({ onComplete }: SplashLoaderProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 1250);
    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 1600);
    return () => {
      window.clearTimeout(hideTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brand-deep px-6 text-center"
          aria-label="Loading Blue Lotus Event Planners"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <img
              src="/logo-light.png"
              alt={BRAND_INFO.name}
              className="h-auto w-64 sm:w-72 md:w-80 select-none object-contain drop-shadow-[0_12px_32px_rgba(0,0,0,0.35)]"
            />
            <div className="mt-8 h-[2px] w-44 overflow-hidden rounded-full bg-white/15">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-accent-light via-accent to-accent-light"
              />
            </div>
            <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.26em] text-accent-light/90">
              {BRAND_INFO.city}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
