"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import MagneticButton from "./MagneticButton";

interface StoryOverlaysProps {
  scrollYProgress: MotionValue<number>;
}

export default function StoryOverlays({ scrollYProgress }: StoryOverlaysProps) {
  // Title fades in at 0, out by 0.2
  const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
  const titleY = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

  // Slogan 1 fades in around 0.3, out by 0.5
  const slogan1Opacity = useTransform(scrollYProgress, [0.25, 0.3, 0.45, 0.5], [0, 1, 1, 0]);
  const slogan1Y = useTransform(scrollYProgress, [0.25, 0.5], [50, -50]);

  // Slogan 2 fades in around 0.6, out by 0.8
  const slogan2Opacity = useTransform(scrollYProgress, [0.55, 0.6, 0.75, 0.8], [0, 1, 1, 0]);
  const slogan2Y = useTransform(scrollYProgress, [0.55, 0.8], [50, -50]);

  // CTA fades in around 0.9, stays until 1.0
  const ctaOpacity = useTransform(scrollYProgress, [0.85, 0.9, 1], [0, 1, 1]);
  const ctaY = useTransform(scrollYProgress, [0.85, 1], [50, 0]);

  return (
    <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-center px-6 md:px-24">
      {/* 0% - 20% */}
      <motion.div 
        style={{ opacity: titleOpacity, y: titleY }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center"
      >
        <h1 className="text-5xl md:text-8xl font-medium tracking-tight mb-4 uppercase">SAWENTARA</h1>
        <p className="text-lg md:text-2xl font-light tracking-wide text-white/80 max-w-md">
          Refresh, Refuel, Rework
        </p>
      </motion.div>

      {/* 30% - 50% */}
      <motion.div 
        style={{ opacity: slogan1Opacity, y: slogan1Y }}
        className="absolute inset-0 flex flex-col items-start justify-center max-w-lg md:pl-24"
      >
        <h2 className="text-4xl md:text-6xl font-medium tracking-tight mb-4">Strategically Integrated</h2>
        <p className="text-lg md:text-xl font-light text-white/80">
          We bridge the gap between high-speed productivity and essential recovery, offering a premium sanctuary designed for the modern urban traveler within the heart of Solo.
        </p>
      </motion.div>

      {/* 60% - 80% */}
      <motion.div 
        style={{ opacity: slogan2Opacity, y: slogan2Y }}
        className="absolute inset-0 flex flex-col items-end justify-center text-right md:pr-24"
      >
        <div className="max-w-lg">
          <h2 className="text-4xl md:text-6xl font-medium tracking-tight mb-4">Roasted to Perfection</h2>
          <p className="text-lg md:text-xl font-light text-white/80">
            Our master roasters treat every batch like an artwork, ensuring a perfect balance in every drop.
          </p>
        </div>
      </motion.div>

      {/* 90% - 100% */}
      <motion.div 
        style={{ opacity: ctaOpacity, y: ctaY }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-auto"
      >
        <h2 className="text-4xl md:text-7xl font-medium tracking-tight mb-12">Taste the extraordinary.</h2>
        <MagneticButton>
          <button className="px-8 py-4 bg-white text-black rounded-full font-medium text-lg tracking-wide hover:scale-105 transition-transform">
            Explore Collection
          </button>
        </MagneticButton>
      </motion.div>
    </div>
  );
}
