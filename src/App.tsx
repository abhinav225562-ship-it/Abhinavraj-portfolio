import { useState, useEffect } from "react";
import { AnimatePresence } from "motion/react";

// Modular Component Imports
import CustomCursor from "./components/CustomCursor";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Skills from "./components/Skills";
import Gallery from "./components/Gallery";
import Awards from "./components/Awards";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AdminPanel from "./components/AdminPanel";

export default function App() {
  // Initialize dark mode from localStorage or media preference
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    if (saved !== null) {
      return saved === "true";
    }
    return false; // Default to elegant light mode as requested
  });

  // Admin Panel toggle state
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Sync dark mode class with the body element
  useEffect(() => {
    localStorage.setItem("darkMode", String(darkMode));
    if (darkMode) {
      document.body.classList.add("dark-mode");
      document.documentElement.classList.add("dark");
    } else {
      document.body.classList.remove("dark-mode");
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className={`relative min-h-screen ${darkMode ? "dark" : ""}`}>
      {/* Thin Editorial Grid Lines Background Overlay across the entire page */}
      <div className="editorial-grid-overlay" aria-hidden="true">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="editorial-grid-line" />
        ))}
      </div>

      {/* 1. Custom Interactive Cursor */}
      <CustomCursor />

      {/* 2. Floating Header Navigation */}
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* 3. Immersive Interactive Hero Section */}
      <Hero />

      {/* 4. Biography Story Split Grid */}
      <About />

      {/* 6. Creative Disciplines & Expanding Hover Services */}
      <Services />

      {/* 7. Craft & Precision Technical Progress Indicators */}
      <Skills />

      {/* 8. Pinterest Columns Masonry Gallery with Fullscreen Lightbox */}
      <Gallery />

      {/* 9. Commendations & Honors Timelines */}
      <Awards />

      {/* 10. Client Review Slider Carousels */}
      <Testimonials />

      {/* 12. Book a Shoot Form & Interactive Map toggles */}
      <Contact />

      {/* 13. Giant Display Typographic Footer */}
      <Footer onOpenAdmin={() => setIsAdminOpen(true)} />

      {/* Admin Panel Gateway Overlay */}
      <AnimatePresence>
        {isAdminOpen && (
          <AdminPanel onClose={() => setIsAdminOpen(false)} darkMode={darkMode} />
        )}
      </AnimatePresence>
    </div>
  );
}
