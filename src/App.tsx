import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Courses from './components/Courses';
import AppCTA from './components/AppCTA';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-background text-on-surface selection:bg-secondary-container selection:text-on-secondary-container">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Courses />
        <AppCTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
