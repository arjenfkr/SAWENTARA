"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import StoryOverlays from "./StoryOverlays";

export default function SequenceScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Calculate the frame index (1 to 240)
  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, 240]);

  // To avoid stuttering, we load all images into memory on mount
  const [images, setImages] = useState<HTMLImageElement[]>([]);

  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    for (let i = 1; i <= 240; i++) {
      const img = new Image();
      const frameNumber = i.toString().padStart(3, "0");
      img.src = `/sequence/ezgif-frame-${frameNumber}.jpg`;
      loadedImages.push(img);
    }
    setTimeout(() => {
      setImages(loadedImages);
    }, 0);
  }, []);

  // Drawing to canvas
  const renderFrame = useCallback((index: number) => {
    if (!canvasRef.current || images.length === 0) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Ensure index is within bounds
    const safeIndex = Math.max(1, Math.min(240, index));
    const img = images[safeIndex - 1];
    if (!img) return;

    // Draw image maintaining aspect ratio and using object-cover logic
    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;
    
    let renderWidth = canvas.width;
    let renderHeight = canvas.height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      renderHeight = canvas.width / imgRatio;
      offsetY = (canvas.height - renderHeight) / 2;
    } else {
      renderWidth = canvas.height * imgRatio;
      offsetX = (canvas.width - renderWidth) / 2;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, offsetX, offsetY, renderWidth, renderHeight);
  }, [images]);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (images.length > 0) {
      renderFrame(Math.round(latest));
    }
  });

  useEffect(() => {
    // Initial render and handle resize
    const handleResize = () => {
      if (canvasRef.current) {
        // Set canvas to actual pixel size of the screen
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        renderFrame(Math.round(frameIndex.get()));
      }
    };

    window.addEventListener("resize", handleResize);
    
    // Initial render if images are ready
    if (images.length > 0) {
      handleResize();
    }

    return () => window.removeEventListener("resize", handleResize);
  }, [images, frameIndex, renderFrame]);

  return (
    <div ref={containerRef} className="relative h-[400vh] w-full bg-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="block h-full w-full" />
        
        {/* Story Overlays that respond to the same scroll progress */}
        <StoryOverlays scrollYProgress={scrollYProgress} />
      </div>
    </div>
  );
}
