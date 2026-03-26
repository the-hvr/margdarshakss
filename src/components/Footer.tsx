
export default function Footer() {
  return (
    <footer className="w-full pt-20 pb-10 bg-surface flex flex-col items-center gap-8 px-6 md:px-8 border-t border-outline-variant/15 tonal-shift bg-gradient-to-t from-surface-container-low to-surface">
      <div className="flex flex-col md:flex-row justify-between w-full max-w-7xl items-center md:items-start gap-12">
        <div className="flex flex-col items-center md:items-start gap-4">
          {/* Logo */}
          <div className="flex flex-col items-center md:items-start group cursor-pointer">
            <div className="flex items-center leading-none">
              <span className="text-red-600 font-black text-2xl tracking-tighter">MARG</span>
              <span className="text-yellow-400 font-black text-2xl tracking-tighter drop-shadow-[0_0_10px_rgba(250,204,21,0.4)]">DARSHAK</span>
            </div>
            <div className="flex items-center w-full gap-2 -mt-1 px-1">
              <div className="h-[1px] bg-on-surface/30 flex-grow"></div>
              <span className="text-on-surface/60 text-[9px] font-bold tracking-[0.2em] whitespace-nowrap uppercase">SHIKSHAN SANSTHAN</span>
              <div className="h-[1px] bg-on-surface/30 flex-grow"></div>
            </div>
            <div className="w-[98%] h-[1px] bg-on-surface/20 mt-[1px]"></div>
          </div>
          <p className="text-on-surface/30 text-xs max-w-xs text-center md:text-left leading-relaxed">
            Elevating academic excellence through hybrid pedagogy and AI-driven mentorship in Darbhanga and beyond.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 md:gap-10 font-label text-xs tracking-widest uppercase">
          <a href="#" className="text-on-surface/40 hover:text-accent-red transition-colors opacity-80 hover:opacity-100">Academic Programs</a>
          <a href="#" className="text-on-surface/40 hover:text-accent-red transition-colors opacity-80 hover:opacity-100">Research Portal</a>
          <a href="#" className="text-on-surface/40 hover:text-accent-red transition-colors opacity-80 hover:opacity-100">Admissions</a>
          <a href="#" className="text-on-surface/40 hover:text-accent-red transition-colors opacity-80 hover:opacity-100">Privacy Policy</a>
        </div>
      </div>

      <div className="w-full border-t border-on-surface/5 pt-10 flex flex-col items-center gap-4">
        <p className="text-on-surface/40 text-[10px] font-label tracking-[0.2em] uppercase text-center">
          © 2026 Margdarshak Shikshan Sansthan. Elevating Academic Excellence.
        </p>
      </div>
    </footer>
  );
}
