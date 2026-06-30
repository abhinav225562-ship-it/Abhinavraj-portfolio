import { useState } from "react";
import { motion } from "motion/react";
import { Film, Youtube, Snowflake } from "lucide-react";

export default function Skills() {
  const [activeCreator, setActiveCreator] = useState<string | null>(null);

  // Curated YouTubers list with high-fidelity styled custom mock logo definitions
  const techCreators = [
    {
      id: "mkbhd",
      name: "MKBHD",
      fullName: "Marques Brownlee",
      bgStyle: "bg-neutral-900 border-red-600/50 text-red-500",
      logoLabel: "MKB",
      accentColor: "shadow-red-900/30",
      description: "Pristine cinematography & ultra-clean tech review benchmarks.",
    },
    {
      id: "mrwhoosetheboss",
      name: "MrWhoosetheboss",
      fullName: "Arun Maini",
      bgStyle: "bg-gradient-to-br from-indigo-900 to-cyan-900 border-cyan-400/50 text-cyan-400",
      logoLabel: "WB",
      accentColor: "shadow-cyan-900/30",
      description: "High-energy comparison analytics & epic tech experiments.",
    },
    {
      id: "beebom",
      name: "Beebom",
      fullName: "Beebom Tech",
      bgStyle: "bg-yellow-400 border-black text-neutral-950 font-black",
      logoLabel: "BB",
      accentColor: "shadow-yellow-900/10",
      description: "Direct, engaging, and in-depth consumer tech coverage.",
    },
    {
      id: "techwiser",
      name: "TechWiser",
      fullName: "TechWiser Team",
      bgStyle: "bg-blue-600 border-blue-400 text-white",
      logoLabel: "TW",
      accentColor: "shadow-blue-900/30",
      description: "Practical utility, cool apps, and clever hardware hacks.",
    },
    {
      id: "callmeshazamvines",
      name: "CallMeShazamVines",
      fullName: "CallMeShazam",
      bgStyle: "bg-gradient-to-tr from-fuchsia-950 to-purple-800 border-fuchsia-500 text-fuchsia-400",
      logoLabel: "CMS",
      accentColor: "shadow-fuchsia-950/40",
      description: "Insane VFX transitions, hyper-creative editing, and tech style.",
    },
    {
      id: "sillycorns",
      name: "Sillycorns",
      fullName: "Sillycorns Tech",
      bgStyle: "bg-violet-950 border-violet-400 text-violet-300",
      logoLabel: "SC",
      accentColor: "shadow-violet-900/30",
      description: "Aesthetic workspace desk setups and sleek gadget designs.",
    },
    {
      id: "trakintechenglish",
      name: "Trakin Tech English",
      fullName: "Trakin Tech",
      bgStyle: "bg-gradient-to-r from-rose-700 to-neutral-900 border-rose-500 text-rose-100",
      logoLabel: "TT",
      accentColor: "shadow-rose-950/30",
      description: "Fast-paced smartphone reviews and direct consumer advice.",
    },
  ];

  return (
    <section id="skills" className="relative py-24 bg-white dark:bg-rich-black overflow-hidden">
      {/* Visual background line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-border-gray dark:bg-white/10" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Title Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16">
          <div className="lg:col-span-6">
            <span className="font-mono text-xs uppercase tracking-widest text-electric-blue mb-2 block font-semibold">
              [04] HOBBIES & PASSIONS
            </span>
            <h2 className="font-display font-bold text-4xl md:text-6xl text-rich-black dark:text-white tracking-tight">
              Life Outside Code
            </h2>
          </div>
          <div className="lg:col-span-6 flex items-end">
            <p className="text-secondary-gray dark:text-secondary-gray/80 text-sm md:text-base leading-relaxed font-light">
              Beyond engineering data systems and neural architectures, I immerse myself in creative mediums, creator subcultures, dynamic digital streams, and frosty landscapes.
            </p>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Bento Card 1: Cinema & Filmmaking (Full column on mobile, 7 cols on lg) */}
          <div className="lg:col-span-7 bg-light-gray dark:bg-white/[0.01] border border-border-gray/50 dark:border-white/5 rounded-2xl p-8 hover:border-electric-blue/30 transition-colors flex flex-col justify-between group">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-electric-blue/10 rounded-xl text-electric-blue">
                  <Film className="w-6 h-6" />
                </div>
                <div>
                  <span className="font-mono text-[10px] text-electric-blue font-bold uppercase tracking-widest">
                    CINEMATIC STUDY
                  </span>
                  <h3 className="font-display font-bold text-xl md:text-2xl text-rich-black dark:text-white mt-0.5">
                    Cinema & Behind-The-Scenes
                  </h3>
                </div>
              </div>
              <p className="text-secondary-gray dark:text-secondary-gray/80 text-base md:text-lg leading-relaxed font-light mb-6">
                I don’t just watch movies—I study them. Knowing how filmmakers compositionally direct a scene, sculpt dynamic shadows, handle visual transitions, and engineer visual effects fuels my own creative imagination. My journey into tech was inspired by the sci-fi worlds of <span className="font-normal text-rich-black dark:text-white">The Matrix</span> and <span className="font-normal text-rich-black dark:text-white">Iron Man</span>, and that curiosity to unpack the "how" remains at the core of my lifestyle.
              </p>
            </div>

            {/* Visual element representing a camera aperture / film frame */}
            <div className="relative h-24 bg-white/50 dark:bg-white/[0.02] border border-border-gray/30 dark:border-white/5 rounded-xl overflow-hidden flex items-center justify-around px-4">
              <div className="absolute top-0 bottom-0 left-4 w-4 border-r border-dashed border-border-gray/50 dark:border-white/10" />
              <div className="absolute top-0 bottom-0 right-4 w-4 border-l border-dashed border-border-gray/50 dark:border-white/10" />
              <div className="text-center font-mono text-[11px] text-secondary-gray/50">
                SCENE: INCEPTION
              </div>
              <div className="w-12 h-12 rounded-full border border-electric-blue/30 flex items-center justify-center animate-spin-slow bg-white dark:bg-rich-black/30">
                <div className="w-8 h-8 rounded-full border-2 border-dashed border-electric-blue/60" />
              </div>
              <div className="text-center font-mono text-[11px] text-secondary-gray/50">
                CAM: RED V-RAPTOR
              </div>
            </div>
          </div>

          {/* Bento Card 2: Scrolling Through X (5 cols on lg) */}
          <div className="lg:col-span-5 bg-light-gray dark:bg-white/[0.01] border border-border-gray/50 dark:border-white/5 rounded-2xl p-8 hover:border-electric-blue/30 transition-colors flex flex-col justify-between group">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-electric-blue/10 rounded-xl text-electric-blue">
                  {/* Custom X Logo SVG */}
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </div>
                <div>
                  <span className="font-mono text-[10px] text-electric-blue font-bold uppercase tracking-widest">
                    DIGITAL STREAM
                  </span>
                  <h3 className="font-display font-bold text-xl md:text-2xl text-rich-black dark:text-white mt-0.5">
                    Scrolling Through X
                  </h3>
                </div>
              </div>
              <p className="text-secondary-gray dark:text-secondary-gray/80 text-sm md:text-base leading-relaxed font-light mb-6">
                X is my primary filter for raw information, engineering breakthrough releases, and futuristic minimalist industrial design. I spend time exploring open-source projects, AI research papers, and stunning tech aesthetics.
              </p>
            </div>

            {/* Simulated Clean Tweet layout */}
            <div className="p-4 bg-white dark:bg-neutral-950 rounded-xl border border-border-gray/30 dark:border-white/5 shadow-sm">
              <div className="flex gap-2.5 items-center mb-2">
                <div className="w-6 h-6 rounded-full bg-electric-blue flex items-center justify-center text-[10px] font-bold text-white">
                  AR
                </div>
                <div>
                  <p className="text-xs font-bold text-rich-black dark:text-white leading-none">Abhinav Raj</p>
                  <p className="text-[10px] text-secondary-gray leading-none">@abhinavraj1001 • now</p>
                </div>
              </div>
              <p className="text-xs text-rich-black dark:text-white/90 leading-normal font-light">
                Chasing tactile hardware designs and advanced data modeling. The beauty of engineering lies in physical-digital synergy. ✨
              </p>
            </div>
          </div>

          {/* Bento Card 3: Curated Tech Creators (12 cols on lg - full width) */}
          <div className="lg:col-span-12 bg-light-gray dark:bg-white/[0.01] border border-border-gray/50 dark:border-white/5 rounded-2xl p-8 hover:border-electric-blue/30 transition-colors">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-electric-blue/10 rounded-xl text-electric-blue">
                  <Youtube className="w-6 h-6" />
                </div>
                <div>
                  <span className="font-mono text-[10px] text-electric-blue font-bold uppercase tracking-widest">
                    CREATOR INSPIRATIONS
                  </span>
                  <h3 className="font-display font-bold text-xl md:text-2xl text-rich-black dark:text-white mt-0.5">
                    Watching Tech YouTubers
                  </h3>
                </div>
              </div>
              <p className="max-w-xl text-secondary-gray dark:text-secondary-gray/80 text-xs md:text-sm leading-relaxed font-light">
                Following the world's most innovative hardware reviewers, video editors, and visual directors who turn engineering reviews into beautiful cinematic storytelling.
              </p>
            </div>

            {/* YouTube Logos Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
              {techCreators.map((creator) => {
                const isActive = activeCreator === creator.id;
                return (
                  <div
                    key={creator.id}
                    className="relative group cursor-pointer"
                    onMouseEnter={() => setActiveCreator(creator.id)}
                    onMouseLeave={() => setActiveCreator(null)}
                  >
                    <div
                      className={`h-24 rounded-xl border flex flex-col items-center justify-center p-3 text-center transition-all duration-300 shadow-sm ${creator.bgStyle} ${
                        isActive ? `scale-105 ring-2 ring-electric-blue/50 ${creator.accentColor}` : ""
                      }`}
                    >
                      {/* Logo Initial Text / Designed Emblem */}
                      <span className="font-display font-black text-xl tracking-wider uppercase mb-1">
                        {creator.logoLabel}
                      </span>
                      {/* Brand Label */}
                      <span className="text-[10px] font-mono tracking-wider font-semibold opacity-90 truncate max-w-full">
                        {creator.name}
                      </span>
                    </div>

                    {/* Popover detailed info */}
                    {isActive && (
                      <div className="absolute z-20 top-full mt-2 left-1/2 -translate-x-1/2 w-48 bg-white dark:bg-neutral-900 border border-border-gray dark:border-white/10 rounded-lg p-3 shadow-xl text-left pointer-events-none">
                        <p className="text-xs font-bold text-rich-black dark:text-white leading-tight">
                          {creator.fullName}
                        </p>
                        <p className="text-[10px] text-secondary-gray mt-1 leading-snug">
                          {creator.description}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bento Card 4: Wanderlust & Winters (Full Width for dynamic layout or we can center it nicely) */}
          <div className="lg:col-span-12 bg-light-gray dark:bg-white/[0.01] border border-border-gray/50 dark:border-white/5 rounded-2xl p-8 hover:border-electric-blue/30 transition-colors flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="md:max-w-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-electric-blue/10 rounded-xl text-electric-blue">
                  <Snowflake className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <span className="font-mono text-[10px] text-electric-blue font-bold uppercase tracking-widest">
                    WANDERLUST
                  </span>
                  <h3 className="font-display font-bold text-xl md:text-2xl text-rich-black dark:text-white mt-0.5">
                    Travelling to Cold & Winter Places
                  </h3>
                </div>
              </div>
              <p className="text-secondary-gray dark:text-secondary-gray/80 text-base leading-relaxed font-light">
                While many love warm beaches, my heart belongs to frosty landscapes and serene winters. Traveling to places filled with pure ice, silent snowfall, and striking cold-climate architecture clears my mind, inspiring fresh technical ideas and quiet moments of creative reflection.
              </p>
            </div>

            {/* Winter Climate Status Mockup Card */}
            <div className="w-full md:w-64 bg-white dark:bg-neutral-950 border border-border-gray/30 dark:border-white/5 rounded-xl p-5 shadow-sm flex flex-col justify-between h-36">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-secondary-gray">CURRENT PREFERENCE</p>
                  <p className="text-sm font-bold text-rich-black dark:text-white mt-1">Alpine Sub‑Zero</p>
                </div>
                <Snowflake className="w-5 h-5 text-sky-400" />
              </div>
              
              <div className="flex items-end justify-between mt-4">
                <div className="text-3xl font-display font-light text-electric-blue tracking-tighter">
                  -5°C
                </div>
                <span className="font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 rounded bg-sky-400/10 text-sky-400">
                  Frost Peak
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
