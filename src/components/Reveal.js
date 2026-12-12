"use client";

import { MotionConfig, motion } from "framer-motion";

// Content rises into place once as it scrolls into view.
// Visitors who ask their device for less motion only get a fade.
export default function Reveal({ children, className }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        data-reveal
        className={className}
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
