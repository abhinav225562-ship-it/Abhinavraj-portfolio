import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Sun, Moon, Sparkles } from "lucide-react";

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

export default function Header({ darkMode, setDarkMode }: HeaderProps) {
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const navItems = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "To Do List", id: "services" },
    { label: "My Dreams", id: "gallery" },
    { label: "Awards", id: "awards" },
    { label: "Contact", id: "contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // 1. Calculate scroll progress
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }

      // 2. Set sticky background when scrolled
      setIsScrolled(window.scrollY > 50);

      // 3. Highlight active section
      const scrollPosition = window.scrollY + 200;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
  };

  return (
    <>
      {/* Scroll Progress Indicator at the absolute top */}
      <div className="fixed top-0 left-0 w-full h-[3px] bg-border-gray/20 z-[1100]">
        <motion.div
          className="h-full bg-electric-blue"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Floating Header */}
      <motion.header
        className={`fixed top-4 left-0 right-0 mx-auto w-[92%] max-w-7xl z-[1000] rounded-full transition-all duration-350 px-4 sm:px-6 lg:px-8 xl:px-10 py-3 border ${
          isScrolled
            ? "bg-white/80 dark:bg-rich-black/80 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.03)] border-border-gray/60 dark:border-white/10"
            : "bg-transparent border-transparent"
        }`}
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center justify-between w-full gap-4">
          {/* Logo Brand Title */}
          <button
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-1.5 font-display font-bold text-base md:text-lg lg:text-base xl:text-lg tracking-tight text-rich-black dark:text-white group shrink-0"
          >
            <span>ABHINAV RAJ</span>
            <span className="text-electric-blue text-sm">®</span>
          </button>

          {/* Desktop Navigation Menu */}
          <nav className="hidden lg:flex items-center gap-3 xl:gap-6 2xl:gap-8 shrink">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative font-mono text-xs uppercase tracking-widest py-1 transition-colors duration-300 ${
                    isActive
                      ? "text-electric-blue"
                      : "text-secondary-gray hover:text-rich-black dark:text-secondary-gray dark:hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavUnderline"
                      className="absolute bottom-0 left-0 w-full h-[1.5px] bg-electric-blue"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action buttons (Dark mode & Mobile Trigger) */}
          <div className="flex items-center gap-3">
            {/* Dark Mode Switcher */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full border border-border-gray dark:border-white/10 hover:bg-light-gray dark:hover:bg-white/5 transition-all duration-300 text-rich-black dark:text-white"
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? (
                <Sun className="w-3.5 h-3.5 text-electric-blue animate-pulse" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-secondary-gray" />
              )}
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-full border border-border-gray dark:border-white/10 hover:bg-light-gray dark:hover:bg-white/5 transition-all duration-300 text-rich-black dark:text-white"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Fullscreen Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 bg-white dark:bg-rich-black z-[990] flex flex-col justify-between p-8 pt-32"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            {/* Decorative background stripes */}
            <div className="absolute inset-0 grid grid-cols-4 pointer-events-none opacity-[0.02] dark:opacity-[0.04]">
              <div className="border-r border-rich-black h-full" />
              <div className="border-r border-rich-black h-full" />
              <div className="border-r border-rich-black h-full" />
              <div className="h-full" />
            </div>

            {/* Nav List */}
            <div className="flex flex-col gap-5 md:gap-8 max-w-lg mx-auto w-full z-10">
              <span className="font-mono text-xs uppercase tracking-widest text-electric-blue mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3 h-3" /> Navigation Directory
              </span>
              {navItems.map((item, index) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="text-left py-2 font-display text-4xl md:text-5xl font-bold tracking-tight text-rich-black dark:text-white flex items-center gap-4 group"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.4 }}
                  >
                    <span className="font-mono text-sm text-electric-blue">0{index + 1}</span>
                    <span className={`group-hover:translate-x-4 transition-transform duration-300 ${isActive ? "text-electric-blue font-extrabold" : ""}`}>
                      {item.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Quick Contact info in Mobile Menu footer */}
            <div className="max-w-lg mx-auto w-full border-t border-border-gray dark:border-white/10 pt-8 z-10 flex flex-col sm:flex-row justify-between gap-6">
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-widest text-secondary-gray mb-1">Inquiries</span>
                <a href="mailto:contact@abhinavraj.com" className="font-mono text-sm text-rich-black dark:text-white hover:text-electric-blue transition-colors">
                  contact@abhinavraj.com
                </a>
              </div>
              <div className="flex gap-4">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="font-mono text-xs text-secondary-gray hover:text-electric-blue">INSTAGRAM</a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="font-mono text-xs text-secondary-gray hover:text-electric-blue">LINKEDIN</a>
                <a href="https://behance.net" target="_blank" rel="noreferrer" className="font-mono text-xs text-secondary-gray hover:text-electric-blue">BEHANCE</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
