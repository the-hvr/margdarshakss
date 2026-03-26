import { Bot, Users, Brain, Zap, Monitor, Rocket, Quote, Target, Sparkles, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

const features = [
  {
    icon: Monitor,
    title: "Smart Learning Environment",
    description: "A well-structured ecosystem that blends classroom teaching with digital support, ensuring consistent and effective learning.",
    color: "text-secondary",
    bgColor: "bg-secondary/10"
  },
  {
    icon: Users,
    title: "Personalized Mentorship",
    description: "Focused guidance designed to strengthen concepts, boost confidence, and help students achieve their full potential.",
    color: "text-accent-red",
    bgColor: "bg-accent-red/10"
  },
  {
    icon: Brain,
    title: "AI-Driven Progress Tracking",
    description: "Advanced performance insights to identify learning gaps and continuously improve outcomes.",
    color: "text-secondary",
    bgColor: "bg-secondary/10"
  },
  {
    icon: Zap,
    title: "Hybrid Learning Model",
    description: "The perfect balance of offline coaching and online flexibility for a seamless education experience.",
    color: "text-accent-red",
    bgColor: "bg-accent-red/10"
  },
  {
    icon: Rocket,
    title: "Future-Ready Skill Development",
    description: "Beyond academics, Margdarshak prepares students with practical and digital skills needed for real-world success.",
    color: "text-secondary",
    bgColor: "bg-secondary/10"
  }
];

export default function Features() {
  return (
    <section className="py-20 md:py-32 bg-background relative overflow-hidden" id="about">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-red/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* Left Side: Visual Cluster */}
          <div className="relative order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="aspect-square glass-card rounded-2xl p-8 flex flex-col justify-end border border-on-surface/5"
                >
                  <Sparkles className="text-secondary w-10 h-10 mb-4" />
                  <h3 className="font-headline font-bold text-xl text-on-surface">Innovation</h3>
                  <p className="text-on-surface/50 text-sm mt-2">Traditional values meet futuristic digital tech.</p>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="aspect-[4/5] bg-surface-container-highest rounded-2xl overflow-hidden border border-on-surface/5 group"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop" 
                    alt="Learning Environment" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </motion.div>
              </div>
              <div className="space-y-4">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="aspect-[4/5] bg-accent-red/10 rounded-2xl overflow-hidden border border-accent-red/20 group"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" 
                    alt="Mentorship" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="aspect-square glass-card rounded-2xl p-8 flex flex-col justify-end border-l-4 border-secondary border-y border-r border-on-surface/5"
                >
                  <Target className="text-secondary w-10 h-10 mb-4" />
                  <h3 className="font-headline font-bold text-xl text-on-surface">Precision</h3>
                  <p className="text-on-surface/50 text-sm mt-2">AI-driven analysis for targeted improvement.</p>
                </motion.div>
              </div>
            </div>
            
            {/* Absolute badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -right-6 md:-right-12 glass-card border border-secondary/30 p-6 rounded-2xl shadow-2xl hidden md:block"
            >
              <div className="flex items-center gap-4">
                <div className="bg-secondary/20 p-3 rounded-full">
                  <TrendingUp className="text-secondary w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold font-headline">100%</div>
                  <div className="text-xs text-on-surface/50 tracking-wider uppercase font-label">Student Success</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Content */}
          <div className="space-y-12 order-1 lg:order-2">
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20"
              >
                <Sparkles className="w-4 h-4 text-secondary" />
                <span className="font-label text-secondary text-xs tracking-[0.2em] uppercase font-bold">About Margdarshak Shikshan Sansthan</span>
              </motion.div>
              
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl lg:text-6xl font-headline font-extrabold leading-tight text-on-surface"
              >
                Elevating Education with <span className="text-accent-red">Purpose</span> & <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-orange-400">Innovation</span>
              </motion.h2>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="space-y-4 text-on-surface/70 text-lg leading-relaxed max-w-2xl"
              >
                <p>
                  Margdarshak Shikshan Sansthan is more than just a coaching institute—it is a growth-driven learning ecosystem where ambition meets the right direction. Built on the foundation of discipline, clarity, and innovation, Margdarshak is committed to guiding students towards academic excellence and future success.
                </p>
                <p>
                  By combining strong traditional teaching values with modern digital advancements, Margdarshak creates an environment where every learner can thrive, adapt, and excel in today’s competitive world.
                </p>
              </motion.div>
            </div>

            {/* Why Choose List */}
            <div className="space-y-8">
              <h3 className="text-2xl font-headline font-bold text-on-surface flex items-center gap-3">
                <span className="w-8 h-1 bg-accent-red rounded-full" />
                Why Choose Margdarshak
              </h3>
              
              <div className="grid gap-6">
                {features.map((feature, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-4 group"
                  >
                    <div className={`${feature.bgColor} p-3 rounded-xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}>
                      <feature.icon className={`${feature.color} w-6 h-6`} />
                    </div>
                    <div>
                      <h4 className="font-headline font-bold text-lg text-on-surface group-hover:text-secondary transition-colors">{feature.title}</h4>
                      <p className="text-on-surface/50 text-md leading-snug mt-1">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Our Promise & Quote */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-gradient-to-br from-surface-container-high to-surface border border-on-surface/5 relative"
            >
              <div className="absolute -top-4 -left-4 bg-accent-red p-3 rounded-xl shadow-lg">
                <Quote className="text-white w-6 h-6" />
              </div>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-label text-accent-red tracking-widest uppercase text-xs font-bold mb-2">Our Promise</h4>
                  <p className="text-xl font-headline font-medium text-on-surface italic">
                    "At Margdarshak, education is not just about completing a syllabus—it is about building clarity, confidence, and capability."
                  </p>
                </div>
                
                <div className="pt-6 border-t border-on-surface/10">
                  <p className="text-2xl font-headline font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent-red">
                    “Padhega Bharat, Badhega Bharat”
                  </p>
                  <p className="text-sm text-on-surface/40 mt-1 uppercase tracking-widest font-label font-bold">
                    The belief that drives Margdarshak Shikshan Sansthan
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}

