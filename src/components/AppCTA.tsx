import { Play } from 'lucide-react';
import { motion } from 'motion/react';
import appPreview from '../assets/app-preview.png';

export default function AppCTA() {
  return (
    <section className="py-20 px-6 md:px-10">
      <div className="container mx-auto">
        <div className="relative bg-surface-container-high rounded-[3rem] overflow-hidden p-12 md:p-24 border border-on-surface/5">
          {/* Decor */}
          <div className="absolute top-0 right-0 w-[60%] h-full bg-gradient-to-l from-primary/10 to-transparent"></div>
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-secondary/5 blur-[100px] rounded-full"></div>

          <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
            <div className="space-y-10">
              <h2 className="text-5xl font-headline font-extrabold leading-tight">
                Start Learning with <br />
                <span className="text-secondary text-glow">Our App</span>
              </h2>
              <p className="text-on-surface/60 text-lg">
                Access lectures, practice tests, and mentor support 24/7. Download the Margdarshak App now and take your classroom anywhere.
              </p>

              <div className="flex flex-col sm:flex-row gap-6">
                <motion.a 
                  href="https://play.google.com/store/apps/details?id=co.varys.shacc"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-black hover:bg-surface-bright text-white px-8 py-4 rounded-2xl flex items-center gap-4 transition-all border border-on-surface/10"
                >
                  <Play className="w-8 h-8 fill-white" />
                  <div className="text-left">
                    <div className="text-[10px] uppercase font-label">Download on the</div>
                    <div className="text-lg font-bold">Google Play</div>
                  </div>
                </motion.a>

                <div className="flex items-center gap-4 px-6 py-4">
                  <div className="flex -space-x-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-surface bg-surface-container overflow-hidden">
                        <img
                          src={`https://picsum.photos/seed/user${i}/100/100`}
                          alt={`User ${i}`}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ))}
                    <div className="w-10 h-10 rounded-full border-2 border-surface bg-surface-container flex items-center justify-center text-[10px] font-bold">+10k</div>
                  </div>
                  <span className="text-on-surface/40 text-sm font-label uppercase tracking-widest">Active Learners</span>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative flex justify-center"
            >
              <div className="absolute inset-0 bg-accent-red/20 blur-[80px] rounded-full scale-75"></div>
              <img
                src={appPreview}
                alt="App Mockup"
                className="w-full max-w-[400px] rounded-3xl shadow-2xl relative z-10"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
