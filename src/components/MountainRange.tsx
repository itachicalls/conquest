"use client";

import { motion, useScroll, useTransform } from "framer-motion";

type MountainRangeProps = {
  className?: string;
  variant?: "background" | "hero";
};

/** Subtle mountain silhouettes from the Conquest logo — visual only, not copy */
export function MountainRange({
  className = "",
  variant = "background",
}: MountainRangeProps) {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, 150]);

  const nearPeaks =
    "M 0 200 L 120 80 L 200 130 L 320 40 L 420 100 L 520 60 L 640 120 L 800 50 L 960 110 L 1200 70 L 1440 200 Z";
  const backPeaks =
    "M 0 200 L 80 120 L 160 150 L 280 90 L 400 140 L 520 100 L 680 130 L 820 80 L 1000 150 L 1200 110 L 1440 200 Z";

  const farOpacity = variant === "background" ? 0.12 : 0.25;
  const midOpacity = variant === "background" ? 0.18 : 0.35;
  const nearOpacity = variant === "background" ? 0.28 : 0.5;

  return (
    <svg
      viewBox="0 0 1440 200"
      preserveAspectRatio="none"
      className={`block w-full ${className}`}
      aria-hidden
    >
      <defs>
        <linearGradient id="mountain-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a1a1a" />
          <stop offset="100%" stopColor="#030303" />
        </linearGradient>
        <linearGradient id="mountain-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#262626" />
          <stop offset="100%" stopColor="#0a0a0a" />
        </linearGradient>
        <linearGradient id="mountain-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#333" />
          <stop offset="100%" stopColor="#030303" />
        </linearGradient>
      </defs>

      <motion.g style={{ y: y3 }} opacity={farOpacity}>
        <path d={backPeaks} fill="url(#mountain-far)" />
      </motion.g>
      <motion.g style={{ y: y2 }} opacity={midOpacity}>
        <path
          d="M 0 200 L 200 100 L 350 150 L 500 70 L 700 130 L 900 90 L 1100 140 L 1440 200 Z"
          fill="url(#mountain-mid)"
        />
      </motion.g>
      <motion.g style={{ y: y1 }} opacity={nearOpacity}>
        <path d={nearPeaks} fill="url(#mountain-near)" />
      </motion.g>
    </svg>
  );
}
