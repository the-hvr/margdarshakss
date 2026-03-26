import { FlaskConical, Stethoscope, BookOpen, ArrowRight, ChevronLeft, ChevronRight, Palette, Cpu, Monitor } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useRef, useEffect } from 'react';

// Import images
import jeeImg from '../assets/courses/jee.png';
import neetImg from '../assets/courses/neet.png';
import computerImg from '../assets/courses/computer.png';
import boardsImg from '../assets/courses/boards.png';
import artsImg from '../assets/courses/arts.png';
import aiImg from '../assets/courses/ai.png';

const courses = [
  {
    title: "JEE Preparation Program",
    description: "A structured program focused on Physics, Chemistry, and Mathematics with concept clarity, problem-solving techniques, and regular mock tests for competitive excellence.",
    image: jeeImg,
    icon: FlaskConical,
    color: "text-accent-red",
    bgColor: "bg-accent-red/10",
  },
  {
    title: "NEET Preparation Program",
    description: "Comprehensive preparation covering Biology, Physics, and Chemistry with NCERT-focused learning, doubt-solving sessions, and exam-oriented practice.",
    image: neetImg,
    icon: Stethoscope,
    color: "text-secondary",
    bgColor: "bg-secondary/10",
  },
  {
    title: "Computer Skills (Basics to Advanced)",
    description: "A complete course starting from fundamental computer operations to advanced skills like MS Office, internet usage, and essential digital tools for real-world applications.",
    image: computerImg,
    icon: Monitor,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  {
    title: "Boards Preparation Course",
    description: "Targeted preparation for school board exams with chapter-wise coverage, revision strategies, important questions, and exam-writing techniques.",
    image: boardsImg,
    icon: BookOpen,
    color: "text-on-surface-variant",
    bgColor: "bg-on-surface-variant/10",
  },
  {
    title: "Arts & Crafts Creativity Program",
    description: "A creative learning course to enhance artistic skills through drawing, crafting, and hands-on activities that boost imagination and expression.",
    image: artsImg,
    icon: Palette,
    color: "text-rose-500",
    bgColor: "bg-rose-500/10",
  },
  {
    title: "AI-Based Skills Program",
    description: "An introductory to advanced course on Artificial Intelligence tools, practical applications, and modern digital skills to stay ahead in the tech-driven world.",
    image: aiImg,
    icon: Cpu,
    color: "text-indigo-500",
    bgColor: "bg-indigo-500/10",
  }
];

export default function Courses() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsToShow, setItemsToShow] = useState(3);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setItemsToShow(1);
      } else if (window.innerWidth < 1024) {
        setItemsToShow(2);
      } else {
        setItemsToShow(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalPages = Math.ceil(courses.length / itemsToShow);
  const maxIndex = courses.length - itemsToShow;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(Math.min(index * itemsToShow, maxIndex));
  };

  return (
    <section className="py-32 bg-surface overflow-hidden" id="courses">
      <div className="container mx-auto px-6 md:px-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl space-y-4">
            <span className="font-label text-secondary tracking-widest uppercase font-bold">Our Curriculums</span>
            <h2 className="text-4xl font-headline font-extrabold">Premier Academic Programs</h2>
            <p className="text-on-surface/50 font-label tracking-widest uppercase text-sm">Affordable Pricing Coming Soon</p>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border border-on-surface/10 flex items-center justify-center hover:bg-secondary hover:text-white transition-all duration-300 group"
              aria-label="Previous slide"
            >
              <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={nextSlide}
              className="w-12 h-12 rounded-full border border-on-surface/10 flex items-center justify-center hover:bg-secondary hover:text-white transition-all duration-300 group"
              aria-label="Next slide"
            >
              <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          <div 
            className="overflow-hidden"
            ref={containerRef}
          >
            <motion.div 
              className="flex gap-8"
              animate={{ x: `calc(-${currentIndex * (100 / itemsToShow)}% - ${currentIndex * (32 / itemsToShow)}px)` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {courses.map((course, index) => (
                <div 
                  key={index}
                  className="shrink-0"
                  style={{ width: `calc(${100 / itemsToShow}% - ${(32 * (itemsToShow - 1)) / itemsToShow}px)` }}
                >
                  <motion.div 
                    whileHover={{ y: -10 }}
                    className="group relative h-[500px] rounded-3xl overflow-hidden glass-card border border-on-surface/5 flex flex-col justify-end p-8 transition-all duration-500"
                  >
                    {/* Background Image with Overlay */}
                    <div className="absolute inset-0 z-0">
                      <img 
                        src={course.image} 
                        alt={course.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/80 to-transparent opacity-90" />
                    </div>

                    {/* Content */}
                    <div className="relative z-10 space-y-6">
                      <div className="flex justify-between items-start">
                        <div className={`w-14 h-14 rounded-2xl ${course.bgColor} flex items-center justify-center ${course.color} backdrop-blur-md border border-white/10`}>
                          <course.icon size={28} />
                        </div>
                        <span className="px-4 py-1.5 rounded-full bg-secondary/20 text-secondary font-label text-[10px] font-bold tracking-widest uppercase border border-secondary/30 backdrop-blur-md">
                          Coming Soon
                        </span>
                      </div>
                      
                      <div>
                        <h3 className="text-2xl font-headline font-bold mb-3 group-hover:text-secondary transition-colors line-clamp-2 h-16">{course.title}</h3>
                        <p className="text-on-surface/70 text-sm leading-relaxed line-clamp-3 mb-6">{course.description}</p>
                      </div>

                      <div className="pt-6 border-t border-on-surface/5 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-secondary font-label font-bold text-xs tracking-widest group-hover:gap-4 transition-all uppercase">
                          View Program <ArrowRight size={14} />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Pagination dots */}
          <div className="flex justify-center mt-12 gap-3">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => goToSlide(i)}
                className={`h-2 transition-all duration-300 rounded-full ${
                  Math.floor(currentIndex / itemsToShow) === i 
                    ? "w-8 bg-secondary" 
                    : "w-2 bg-on-surface/20 hover:bg-on-surface/40"
                }`}
                aria-label={`Go to page ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
