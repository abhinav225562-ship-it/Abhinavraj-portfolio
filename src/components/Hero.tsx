import { motion, AnimatePresence } from "motion/react";
import { ArrowDown, Camera, Play, ChevronRight, Upload, Settings, Sparkles } from "lucide-react";
import React, { useState, useRef, useEffect } from "react";

export default function Hero() {
  const [portraitUrl, setPortraitUrl] = useState<string>(
    localStorage.getItem("abhinav_portrait") || "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=1200&q=80"
  );
  const [showWhatAmIDoing, setShowWhatAmIDoing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setPortraitUrl(base64String);
        localStorage.setItem("abhinav_portrait", base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTriggerUpload = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleScrollDown = () => {
    const el = document.getElementById("about");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-white dark:bg-rich-black pt-20"
    >
      {/* Editorial Grid Lines Background */}
      <div className="absolute inset-0 grid grid-cols-4 md:grid-cols-12 gap-0 pointer-events-none opacity-5 dark:opacity-10">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="border-r border-rich-black dark:border-white h-full" />
        ))}
      </div>

      {/* Floating Graphic Accents / Tiny Blue Squares */}
      <motion.div
        className="absolute top-24 right-[15%] w-3 h-3 bg-electric-blue"
        animate={{ rotate: 180, scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-28 left-[8%] w-1.5 h-1.5 bg-electric-blue"
        animate={{ opacity: [0.3, 0.8, 0.3] }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-6 lg:px-12 relative z-10 flex flex-col justify-between min-h-[85vh] py-10">
        {/* Editorial Top Metadata Header */}
        <div className="flex flex-wrap justify-end items-start gap-4 border-b border-border-gray/30 dark:border-white/10 pb-6">
          <div className="text-right">
            <span className="font-mono text-[10px] uppercase tracking-wider text-secondary-gray block">
              LATITUDE: 52.5200° N • LONGITUDE: 13.4050° E
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-secondary-gray block">
              PORTFOLIO EDITION • ©2026 COUTURE
            </span>
          </div>
        </div>

        {/* Hero Main Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto py-8">
          {/* Left Text Block */}
          <div className="lg:col-span-6 z-20 flex flex-col items-start select-none">
            {/* Tiny label */}
            <motion.div
              className="flex items-center gap-2 mb-4"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="font-mono text-[11px] bg-electric-blue text-white px-2 py-0.5 rounded-sm">
                EDITION 01
              </span>
              <span className="font-mono text-[11px] text-secondary-gray uppercase tracking-widest">
                • 2026
              </span>
            </motion.div>

            {/* TAGLINE TITLE */}
            <motion.h2
              className="font-display font-bold text-3xl md:text-5xl lg:text-[3.2rem] leading-[1.1] tracking-tight text-rich-black dark:text-white max-w-xl mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              I'm <span className="text-electric-blue">Abhinav Raj</span>, exploring new horizons in the world of technology
            </motion.h2>

            <motion.p
              className="text-secondary-gray dark:text-secondary-gray/80 text-base md:text-lg max-w-md mb-8 leading-relaxed font-light"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              For me, technology is a space to learn, play, and create — every project is a chance to turn curiosity into something meaningful.
            </motion.p>

            {/* Interactive Call to Action buttons */}
            <div className="space-y-6">
              <motion.div
                className="flex flex-wrap items-center gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <button
                  onClick={() => setShowWhatAmIDoing(!showWhatAmIDoing)}
                  className={`group relative flex items-center gap-2 font-mono text-xs uppercase tracking-widest px-6 py-4 rounded-full transition-all duration-300 shadow-[0_4px_20px_rgba(42,59,255,0.12)] overflow-hidden ${
                    showWhatAmIDoing 
                      ? "bg-rich-black text-white dark:bg-white dark:text-rich-black ring-1 ring-electric-blue" 
                      : "bg-electric-blue hover:bg-electric-blue-hover text-white"
                  }`}
                >
                  <span className="relative z-10 flex items-center gap-1.5">
                    What Am I Doing
                    <Sparkles className={`w-3.5 h-3.5 transition-transform duration-500 ${showWhatAmIDoing ? "rotate-45 scale-110 text-yellow-500" : "group-hover:rotate-12"}`} />
                  </span>
                  <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </button>

                <button
                  onClick={() => {
                    const galleryEl = document.getElementById("gallery");
                    if (galleryEl) galleryEl.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="group flex items-center gap-2 border border-border-gray dark:border-white/10 hover:border-electric-blue px-6 py-4 rounded-full font-mono text-xs uppercase tracking-widest text-rich-black dark:text-white transition-all duration-300 hover:bg-light-gray/40 dark:hover:bg-white/5"
                >
                  <Play className="w-3.5 h-3.5 fill-rich-black dark:fill-white group-hover:fill-electric-blue transition-colors" />
                  <span>View Goals</span>
                </button>
              </motion.div>

              {/* Interactive Status Information Card */}
              <AnimatePresence>
                {showWhatAmIDoing && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, y: -10, height: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden w-full max-w-lg"
                  >
                    <div className="relative p-6 bg-light-gray/50 dark:bg-white/[0.02] border border-electric-blue/20 dark:border-white/10 rounded-2xl shadow-[0_8px_30px_rgba(42,59,255,0.04)] backdrop-blur-sm">
                      {/* Technical Accent Decors */}
                      <div className="absolute top-0 left-6 w-8 h-[1px] bg-electric-blue" />
                      <div className="absolute top-2 right-2 flex gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500/60" />
                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/60" />
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/60" />
                      </div>

                      <div className="flex items-center gap-2 mb-3">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                        <span className="font-mono text-[9px] uppercase tracking-widest text-secondary-gray font-bold">
                          Live Active Status & Focus
                        </span>
                      </div>

                      <p className="font-sans text-sm md:text-[15px] text-rich-black dark:text-white/95 leading-relaxed font-light">
                        I’m keeping myself updated with the latest technologies, exploring data science, and experimenting with ideas that connect creativity and innovation.
                      </p>

                      <div className="grid grid-cols-2 gap-3 mt-4 pt-3 border-t border-border-gray/30 dark:border-white/5">
                        <div className="p-2.5 rounded-lg bg-white/60 dark:bg-rich-black/30 border border-border-gray/30 dark:border-white/5">
                          <p className="font-mono text-[8px] text-secondary-gray uppercase tracking-wider mb-0.5">Focus Track</p>
                          <p className="font-sans font-medium text-xs text-rich-black dark:text-white">Data Science & AI Models</p>
                        </div>
                        <div className="p-2.5 rounded-lg bg-white/60 dark:bg-rich-black/30 border border-border-gray/30 dark:border-white/5">
                          <p className="font-mono text-[8px] text-secondary-gray uppercase tracking-wider mb-0.5">Philosophy</p>
                          <p className="font-sans font-medium text-xs text-rich-black dark:text-white">Creativity + Innovation</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Giant Overlay Image & Massive Name Typography */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[350px] md:min-h-[500px]">
            {/* GIANT BACKDROP TEXT "ABHINAV RAJ" */}
            <motion.div
              className="absolute font-display font-extrabold text-[9vw] md:text-[8vw] lg:text-[7vw] leading-none text-electric-blue select-none uppercase tracking-tighter barcode-font z-0"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.85 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              ABHINAV RAJ®
            </motion.div>

            {/* Overlapping Hero Image Frame */}
            <motion.div
              onClick={handleTriggerUpload}
              className="relative w-[85%] md:w-[70%] aspect-[3/4] rounded-lg overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-4 border-white dark:border-rich-black z-10 group cursor-pointer bg-transparent"
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleImageUpload}
              />
              <img
                src={portraitUrl}
                alt="Abhinav Raj Editorial Portrait"
                className="w-full h-full object-cover transition-all duration-700 ease-out scale-105 group-hover:scale-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-300" />
              
              {/* Overlay with Upload Icon */}
              <div className="absolute inset-0 bg-rich-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white gap-2 z-20">
                <Upload className="w-8 h-8 text-electric-blue animate-pulse" />
                <span className="font-mono text-[10px] uppercase tracking-widest font-bold">Upload Portrait</span>
                <span className="font-mono text-[8px] text-secondary-gray uppercase">Supports PNG (Transparent)</span>
              </div>

              {/* Bottom tag inside photo */}
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end text-white text-[10px] font-mono tracking-wider z-10">
                <div>
                  <p className="font-bold">ABHINAV RAJ</p>
                  <p className="opacity-70">FOUNDER & DIRECTOR</p>
                </div>
                <p className="opacity-70">LOC: KERALA / INDIA</p>
              </div>
            </motion.div>


          </div>
        </div>

        {/* Hero Footer Editorial Row */}
        <div className="flex justify-between items-center border-t border-border-gray/30 dark:border-white/10 pt-6">
          <div className="flex items-center gap-6">
            <div>
              <span className="font-mono text-[9px] uppercase tracking-widest text-secondary-gray block mb-1">
                Currently Located
              </span>
              <span className="text-xs font-mono font-semibold text-rich-black dark:text-white">
                KERALA / INDIA
              </span>
            </div>

          </div>

          {/* Bouncing Scroll indicator */}
          <button
            onClick={handleScrollDown}
            className="flex items-center gap-2 group cursor-pointer text-rich-black dark:text-white hover:text-electric-blue dark:hover:text-electric-blue transition-colors"
          >
            <span className="font-mono text-[10px] uppercase tracking-widest text-secondary-gray group-hover:text-electric-blue transition-colors">
              Explore Story
            </span>
            <motion.div
              className="p-2.5 rounded-full border border-border-gray dark:border-white/10 group-hover:border-electric-blue flex items-center justify-center transition-colors"
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            >
              <ArrowDown className="w-3.5 h-3.5 text-electric-blue" />
            </motion.div>
          </button>
        </div>
      </div>
    </section>
  );
}
