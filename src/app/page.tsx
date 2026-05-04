"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import SequenceScroll from "@/components/SequenceScroll";
import AboutSection from "@/components/sections/AboutSection";
import BentoSection from "@/components/sections/BentoSection";
import StatsSection from "@/components/sections/StatsSection";
import TestimonialSlider from "@/components/sections/TestimonialSlider";
import CtaSection from "@/components/sections/CtaSection";
import Footer from "@/components/Footer";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    if (isLoading) {
      lenis.stop();
    } else {
      lenis.start();
      window.scrollTo(0, 0);
    }

    return () => {
      lenis.destroy();
    };
  }, [isLoading]);

  return (
    <main className="bg-black text-white min-h-screen selection:bg-white selection:text-black">
      {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
      
      <Navbar />
      
      <SequenceScroll />
      
      <div className="-mt-[100vh] relative z-10 bg-black rounded-t-[40px] overflow-hidden shadow-[0_-20px_50px_rgba(0,0,0,0.5)] pt-[10vh]">
        <AboutSection />
        <BentoSection />
        <StatsSection />
        <TestimonialSlider />
        <CtaSection />
        <Footer />
      </div>
    </main>
  );
}
