"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    quote: "Penyelamat banget buat yang sering muter-muter di Solo. Habis panas-panasan di jalan, bisa langsung mandi terus lanjut nugas di coworking-nya yang super nyaman. WiFi-nya kenceng parah, nggak ada lawan buat upload file gede!",
    author: "ALTHAF INDIE",
    role: "Creative Freelancer"
  },
  {
    quote: "Sering banget dapet ide justru pas tengah malem, dan untungnya tempat ini buka 24 jam jadi andalan buat ngerjain skripsi. Kopinya juara, suasananya juga tenang banget, bikin betah berlama-lama tanpa keganggu.",
    author: "MILOMIR SESLIJA",
    role: "College Student"
  },
  {
    quote: "Mini Hall-nya pas buat workshop, lanjut pitching di Meeting Room yang privat dan kedap suara. Gak perlu ribet pindah tempat buat tetap produktif di Solo. Definisi one-stop solution!",
    author: "SUTANTO TAN",
    role: "Project Manager"
  }
];

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-32 px-6 md:px-24 bg-white text-black min-h-[80vh] flex items-center relative z-10 overflow-hidden">
      <div className="max-w-6xl mx-auto w-full relative h-[400px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] as const }}
            className="text-center absolute w-full"
          >
            <p className="text-2xl md:text-4xl lg:text-5xl font-medium tracking-tight leading-[1.3] mb-12 max-w-5xl mx-auto">
              &quot;{testimonials[index].quote}&quot;
            </p>
            <div>
              <p className="text-lg font-bold uppercase tracking-widest">{testimonials[index].author}</p>
              <p className="text-sm text-black/50 uppercase tracking-widest">{testimonials[index].role}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="absolute bottom-0 flex space-x-4">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-[2px] transition-all duration-500 ${i === index ? "w-12 bg-black" : "w-6 bg-black/20"}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
