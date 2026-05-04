"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface CountUpProps {
  to: number;
  duration?: number;
  className?: string;
  suffix?: string;
}

export default function CountUp({ to, duration = 2, className = "", suffix = "" }: CountUpProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = to;
      const totalMilSecDur = duration * 1000;
      const incrementTime = (totalMilSecDur / end) * 2;

      let timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) clearInterval(timer);
      }, incrementTime);

      // Handle cases where increment time is too fast
      if (incrementTime < 10) {
        clearInterval(timer);
        const startTime = Date.now();
        timer = setInterval(() => {
          const timePassed = Date.now() - startTime;
          const progress = timePassed / totalMilSecDur;
          if (progress >= 1) {
            setCount(end);
            clearInterval(timer);
          } else {
            // Easing function out expo
            const easedProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            setCount(Math.floor(end * easedProgress));
          }
        }, 16);
      }

      return () => clearInterval(timer);
    }
  }, [isInView, to, duration]);

  return (
    <span ref={ref} className={className}>
      {count}{suffix}
    </span>
  );
}
