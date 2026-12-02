"use client";

import { useRef } from "react";
import type { ReactNode, MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  /** Max tilt angle in degrees. Small by default so grids of cards stay calm. */
  maxTilt?: number;
  /** How far content lifts toward the viewer on hover, in px. */
  lift?: number;
};

// Cursor-tracked 3D tilt for cards — rotates toward the pointer and lifts
// on the Z axis, then springs back flat on mouse leave. Pure CSS/Framer,
// no WebGL, so it stays cheap enough for grids of a dozen+ cards.
const TiltCard = ({ children, className, maxTilt = 10, lift = 24 }: TiltCardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const spring = { stiffness: 300, damping: 25, mass: 0.5 };
  const rotateX = useSpring(useTransform(py, [0, 1], [maxTilt, -maxTilt]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-maxTilt, maxTilt]), spring);
  const translateZ = useSpring(0, spring);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
    translateZ.set(lift);
  };

  const handleMouseLeave = () => {
    px.set(0.5);
    py.set(0.5);
    translateZ.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`preserve-3d ${className || ""}`}
      style={{ rotateX, rotateY, translateZ, transformPerspective: 900 }}
    >
      {children}
    </motion.div>
  );
};

export default TiltCard;
