"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function BentoSection() {
  return (
    <section className="py-24 px-6 md:px-24 bg-black text-white relative z-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-medium tracking-tight mb-16 uppercase">The Facilities</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[400px]">
          {/* Card 1: Coffee Shop */}
          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="md:col-span-2 relative rounded-3xl overflow-hidden group cursor-pointer"
          >
            <Image 
              src="/coffee_shop_v2.png" 
              alt="Coffee Shop" 
              fill 
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-10 flex flex-col justify-end">
              <h3 className="text-3xl font-medium mb-2">Coffee Shop</h3>
              <p className="text-white/80">Experience modern architecture intertwined with warm, aesthetic brown hues.</p>
            </div>
          </motion.div>

          {/* Card 2: Refresher Suite */}
          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="md:col-span-1 relative rounded-3xl overflow-hidden group cursor-pointer"
          >
            <Image 
              src="/refresher_suite_v2.png" 
              alt="Refresher Suite" 
              fill 
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-8 flex flex-col justify-end">
              <h3 className="text-2xl font-medium mb-2">Refresher Suite</h3>
              <p className="text-white/80 text-sm">A premium suite featuring a stylish wardrobe and a luxurious aesthetic.</p>
            </div>
          </motion.div>

          {/* Card 3: Coworking Space */}
          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="md:col-span-1 relative rounded-3xl overflow-hidden group cursor-pointer"
          >
            <Image 
              src="/coworking_space.png" 
              alt="Coworking Space" 
              fill 
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-8 flex flex-col justify-end">
              <h3 className="text-2xl font-medium mb-2">Coworking Space</h3>
              <p className="text-white/80 text-sm">A comfortable, modern workspace designed for peak productivity.</p>
            </div>
          </motion.div>

          {/* Card 4: Mini Hall */}
          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="md:col-span-2 relative rounded-3xl overflow-hidden group cursor-pointer"
          >
            <Image 
              src="/mini_hall_v3.png" 
              alt="Mini Hall" 
              fill 
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-10 flex flex-col justify-end">
              <h3 className="text-3xl font-medium mb-2">Mini Hall</h3>
              <p className="text-white/80">An elegant, premium event space perfect for intimate gatherings and grand ideas.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
