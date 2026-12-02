"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Reveal3DProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** "up" flips in from below (default), "left"/"right" swing in from the side. */
  direction?: "up" | "left" | "right";
  /** Re-plays every time it scrolls into view instead of once. */
  repeat?: boolean;
};

const angleFor = (direction: Reveal3DProps["direction"]) => {
  if (direction === "left") return { rotateY: -35, x: -30 };
  if (direction === "right") return { rotateY: 35, x: 30 };
  return { rotateX: -20, y: 40 };
};

// Scroll-triggered 3D entrance — content flips/swings up out of the page
// with real perspective depth instead of a flat fade. Wrap a section
// heading or a card grid's container in this in place of a bare
// `<motion.div initial whileInView>` block.
const Reveal3D = ({ children, className, delay = 0, direction = "up", repeat = false }: Reveal3DProps) => {
  const reduceMotion = useReducedMotion();
  const angle = angleFor(direction);

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, ...angle }}
      whileInView={{ opacity: 1, rotateX: 0, rotateY: 0, x: 0, y: 0 }}
      viewport={{ once: !repeat, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`perspective-1000 ${className || ""}`}
      style={{ transformPerspective: 1000 }}
    >
      {children}
    </motion.div>
  );
};

export default Reveal3D;
