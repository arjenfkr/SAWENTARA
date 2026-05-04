"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let loaded = 0;
    const totalFrames = 240;
    
    // Function to load a single image
    const loadImage = (index: number) => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        const frameNumber = index.toString().padStart(3, "0");
        img.src = `/sequence/ezgif-frame-${frameNumber}.jpg`;
        img.onload = () => {
          loaded++;
          setProgress(Math.round((loaded / totalFrames) * 100));
          resolve(img);
        };
        img.onerror = reject;
      });
    };

    // Load all images concurrently
    const loadImages = async () => {
      try {
        const promises = [];
        for (let i = 1; i <= totalFrames; i++) {
          promises.push(loadImage(i));
        }
        await Promise.all(promises);
        
        // Wait a bit for the animation to feel complete
        setTimeout(() => {
          onComplete();
        }, 800);
      } catch (error) {
        console.error("Failed to preload some images", error);
        onComplete();
      }
    };

    loadImages();
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1, y: "0%" }}
      exit={{ opacity: 0, y: "-100%" }}
      transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] as const }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black text-white"
    >
      <div className="flex flex-col items-center justify-center h-full w-full px-8">
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] as const }}
            className="text-4xl md:text-7xl font-medium tracking-tight uppercase"
          >
            SAWENTARA
          </motion.h1>
        </div>
        
        <div className="mt-12 flex flex-col items-center w-full max-w-sm">
          <div className="h-[2px] w-full bg-white/10 overflow-hidden relative rounded-full">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-white rounded-full"
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
          <div className="w-full flex justify-between mt-3 text-xs md:text-sm font-mono text-white/50 uppercase tracking-widest">
            <span>Loading Experience</span>
            <span>{progress}%</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
