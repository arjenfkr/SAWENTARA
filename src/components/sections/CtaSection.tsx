"use client";

import MagneticButton from "../MagneticButton";

export default function CtaSection() {
  return (
    <section className="py-40 px-6 md:px-24 bg-black text-white relative z-10 overflow-hidden flex items-center justify-center min-h-[80vh]">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white rounded-full blur-[120px]" />
      </div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-5xl md:text-8xl font-medium tracking-tight mb-8">Ready to redefine your momentum?</h2>
        <p className="text-xl md:text-2xl text-white/70 mb-12 font-light">Experience Solo’s premier hybrid sanctuary. Join the elite community of modern movers and unlock 24/7 access to our premium facilities.</p>
        
        <MagneticButton>
          <button className="px-10 py-5 bg-white text-black rounded-full font-medium text-xl tracking-wide hover:scale-105 transition-transform uppercase">
            Book your space
          </button>
        </MagneticButton>
      </div>
    </section>
  );
}
