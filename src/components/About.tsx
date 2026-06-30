import { motion } from "motion/react";
import { EXPERIENCE_TIMELINE } from "../data";
import { Award, Briefcase, Users, FolderKanban, Milestone } from "lucide-react";
import { useState, useEffect } from "react";

export default function About() {
  const [portraitUrl, setPortraitUrl] = useState<string>(
    localStorage.getItem("abhinav_portrait") || "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=80"
  );

  useEffect(() => {
    const handleStorageChange = () => {
      const stored = localStorage.getItem("abhinav_portrait");
      if (stored) {
        setPortraitUrl(stored);
      }
    };
    window.addEventListener("storage", handleStorageChange);
    const interval = setInterval(handleStorageChange, 1000);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  const stats = [
    { value: "4+", label: "Years Experience", icon: Briefcase },
    { value: "0", label: "Sartorial Projects", icon: FolderKanban },
    { value: "0", label: "Creative Awards", icon: Award },
  ];

  return (
    <section
      id="about"
      className="relative min-h-screen py-24 bg-light-gray/40 dark:bg-white/[0.01] overflow-hidden"
    >
      {/* Structural visual grid indicators */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-border-gray dark:bg-white/10" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-border-gray dark:bg-white/10" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Title */}
        <div className="mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-electric-blue mb-2 block font-semibold">
            [01] BIOGRAPHY & JOURNEY
          </span>
          <h2 className="font-display font-bold text-4xl md:text-6xl text-rich-black dark:text-white tracking-tight">
            Meet Abhinav Raj
          </h2>
        </div>

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Portrait and Stats */}
          <div className="lg:col-span-5 flex flex-col gap-10">
            {/* Elegant Portrait */}
            <div className="relative group">
              {/* Overlapping grid borders mimicking high-end magazines */}
              <div className="absolute -top-4 -left-4 w-12 h-[1px] bg-electric-blue" />
              <div className="absolute -top-4 -left-4 w-[1px] h-12 bg-electric-blue" />
              <div className="absolute -bottom-4 -right-4 w-12 h-[1px] bg-electric-blue" />
              <div className="absolute -bottom-4 -right-4 w-[1px] h-12 bg-electric-blue" />

              <div className="overflow-hidden rounded-lg bg-rich-black/5 aspect-[3/4] relative shadow-[0_15px_40px_rgba(0,0,0,0.06)]">
                <img
                  src={portraitUrl}
                  alt="Abhinav Raj Portrait"
                  className="w-full h-full object-cover transition-all duration-750 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-electric-blue/10 mix-blend-color opacity-30 group-hover:opacity-0 transition-opacity duration-300" />
              </div>

              {/* Float caption */}
              <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-rich-black/90 backdrop-blur-sm p-3 border border-border-gray/50 dark:border-white/10 rounded">
                <p className="font-mono text-[10px] text-electric-blue font-bold uppercase tracking-widest">
                  CREATIVE BUILDER
                </p>
                <p className="text-xs font-semibold text-rich-black dark:text-white mt-0.5">
                  Abhinav R. • Kerala, India
                </p>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={idx}
                    className="p-5 bg-white dark:bg-rich-black rounded-xl border border-border-gray dark:border-white/10 shadow-[0_4px_12px_rgba(0,0,0,0.01)] hover:border-electric-blue/50 dark:hover:border-electric-blue/50 transition-colors"
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-electric-blue/5 rounded-lg">
                        <Icon className="w-4 h-4 text-electric-blue" />
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-widest text-secondary-gray">
                        {stat.label.split(" ")[0]}
                      </span>
                    </div>
                    <div className="font-display text-2xl md:text-3xl font-bold text-rich-black dark:text-white">
                      {stat.value}
                    </div>
                    <div className="font-sans text-[11px] text-secondary-gray mt-1">
                      {stat.label}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Bio Narrative and Experience Timeline */}
          <div className="lg:col-span-7 flex flex-col gap-12">
            {/* Story Bio */}
            <div>
              <h3 className="font-display font-semibold text-2xl text-rich-black dark:text-white mb-6 tracking-tight">
                Curiosity, Code, and the Pursuit of Innovation
              </h3>
              <div className="space-y-4 text-secondary-gray dark:text-secondary-gray/80 text-base md:text-lg leading-relaxed font-light">
                <p>
                  i’m Abhinav, born in 2008, and my love for technology started at a young age. Movies like The Matrix and Iron Man sparked my imagination and inspired me to dive into the world of tech. By 2012, I was already fascinated with computers and laptops, spending hours exploring how they worked.
                </p>
                <p>
                  While I’ve always been average at studying theories, I found my strength in hands‑on learning. My teachers noticed this and often trusted me to handle the entire computer lab, which gave me confidence and fueled my passion even more.
                </p>
                <p className="font-normal text-rich-black dark:text-white">
                  Today, I continue to stay updated with the latest technologies, experimenting with ideas, and shaping my path toward becoming a Data Scientist.
                </p>
              </div>

              {/* CTA button */}
              <button
                onClick={() => {
                  const contactEl = document.getElementById("contact");
                  if (contactEl) contactEl.scrollIntoView({ behavior: "smooth" });
                }}
                className="group flex items-center gap-2 border-b-2 border-electric-blue hover:text-electric-blue pb-1 text-xs uppercase font-mono tracking-widest text-rich-black dark:text-white mt-8 transition-colors"
              >
                <span>Read detailed credentials & contact</span>
                <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
              </button>
            </div>

            {/* Vertical Experience Timeline */}
            <div>
              <div className="flex items-center gap-2 mb-8">
                <Milestone className="w-4 h-4 text-electric-blue" />
                <h4 className="font-mono text-xs uppercase tracking-widest text-rich-black dark:text-white font-bold">
                  Professional Milestones
                </h4>
              </div>

              <div className="relative border-l border-border-gray dark:border-white/10 pl-6 space-y-8 ml-3">
                {EXPERIENCE_TIMELINE.map((item, index) => (
                  <div key={item.id} className="relative group">
                    {/* Circle timeline pin */}
                    <div className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 rounded-full bg-border-gray dark:bg-white/20 group-hover:bg-electric-blue group-hover:scale-125 transition-all duration-300" />
                    
                    {/* Date label */}
                    <span className="font-mono text-[11px] font-bold text-electric-blue uppercase tracking-widest block mb-1">
                      {item.year}
                    </span>
                    
                    {/* Role & Company */}
                    <h5 className="font-display font-semibold text-lg text-rich-black dark:text-white tracking-tight">
                      {item.role}{item.company && (
                        <span className="text-secondary-gray text-sm font-normal">
                          {item.role === "Born" ? " in " : " at "}
                          {item.company}
                        </span>
                      )}
                    </h5>

                    {/* Brief description */}
                    <p className="text-sm text-secondary-gray dark:text-secondary-gray/80 mt-2 leading-relaxed font-light max-w-2xl">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
