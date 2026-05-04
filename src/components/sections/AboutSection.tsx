import TextReveal from "../TextReveal";

export default function AboutSection() {
  return (
    <section className="py-32 px-6 md:px-24 bg-black text-white min-h-screen flex flex-col justify-center">
      <div className="max-w-6xl mx-auto w-full">
        <h3 className="text-sm font-mono tracking-widest text-white/50 uppercase mb-12">Our Essence</h3>
        <TextReveal 
          text="We believe that every second of your hustle is a narrative of ambition. We exist to humanize the city’s pace, seamlessly blending premium recovery with high-octane productivity to ensure your momentum remains absolute." 
          className="text-3xl md:text-6xl font-medium leading-[1.2]" 
        />
      </div>
    </section>
  );
}
