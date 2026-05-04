import CountUp from "../CountUp";

export default function StatsSection() {
  return (
    <section className="py-32 px-6 md:px-24 bg-black text-white border-t border-white/10 relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
        <div className="flex flex-col">
          <CountUp to={80} duration={2} suffix="+" className="text-6xl md:text-8xl font-medium tracking-tighter" />
          <span className="text-sm font-mono text-white/50 uppercase tracking-widest mt-4">Crafted Selections</span>
        </div>
        
        <div className="flex flex-col">
          <CountUp to={100} duration={2.5} className="text-6xl md:text-8xl font-medium tracking-tighter" />
          <span className="text-sm font-mono text-white/50 uppercase tracking-widest mt-4">Mbps Bandwidth</span>
        </div>
        
        <div className="flex flex-col">
          <CountUp to={20} duration={2} suffix="+" className="text-6xl md:text-8xl font-medium tracking-tighter" />
          <span className="text-sm font-mono text-white/50 uppercase tracking-widest mt-4">Working Space</span>
        </div>
        
        <div className="flex flex-col">
          <CountUp to={24} duration={3} suffix="/7" className="text-6xl md:text-8xl font-medium tracking-tighter" />
          <span className="text-sm font-mono text-white/50 uppercase tracking-widest mt-4">Always Accessible</span>
        </div>
      </div>
    </section>
  );
}
