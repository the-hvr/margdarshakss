// The user MUST save the attached banner image as: src/assets/hero-banner.jpeg
// Using placeholder or path we assume the user will place it:
import heroBanner from '../assets/hero-banner.jpeg';

export default function Hero() {
  return (
    <section className="w-full pt-28 pb-16 overflow-hidden bg-surface relative">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <a 
          href="https://play.google.com/store/apps/details?id=co.varys.shacc" 
          target="_blank" 
          rel="noopener noreferrer"
          className="relative w-full max-w-[1400px] mx-auto group block overflow-hidden rounded-2xl md:rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.6)] transition-all duration-300 transform hover:-translate-y-1"
        >
          {/* Clickable Banner Image */}
          <img
            src={heroBanner}
            alt="Padhega Bharat, Badhega Bharat Banner"
            className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />
        </a>
      </div>
    </section>
  );
}
