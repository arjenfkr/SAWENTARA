export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 px-6 md:px-24 border-t border-white/10 relative z-10 flex flex-col md:flex-row justify-between items-center text-sm font-mono tracking-widest uppercase">
      <div>© {new Date().getFullYear()} SAWENTARA</div>
      <div className="flex space-x-8 mt-6 md:mt-0 text-white/50">
        <a href="#" className="hover:text-white transition-colors">Instagram</a>
        <a href="#" className="hover:text-white transition-colors">Twitter</a>
        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
      </div>
    </footer>
  );
}
