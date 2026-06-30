import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PROJECTS } from "../data";
import { Project } from "../types";
import { Filter, Calendar, MapPin, Grid } from "lucide-react";

interface PortfolioProps {
  onSelectProject: (proj: Project) => void;
}

export default function Portfolio({ onSelectProject }: PortfolioProps) {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Automotive",
    "Cinematic",
    "Art Direction",
    "Minimalist",
    "Details",
    "Fine Art"
  ];

  const filteredProjects = activeCategory === "All"
    ? PROJECTS
    : PROJECTS.filter(p => p.category.toLowerCase() === activeCategory.toLowerCase());

  // Alternate sizing rules for our beautiful magazine-inspired asymmetrical masonry grid
  const getCardSpanClass = (index: number) => {
    // Alternating grid span shapes to break monotony
    if (index === 0) return "md:col-span-8 md:row-span-2 aspect-[16/10]"; // Large prominent hero
    if (index === 1) return "md:col-span-4 aspect-[4/5]";  // Compact portrait
    if (index === 2) return "md:col-span-4 aspect-[1/1]";  // Compact square
    if (index === 3) return "md:col-span-8 aspect-[16/9]";  // Expansive horizontal
    if (index === 5) return "md:col-span-6 aspect-[4/3]";  // Symmetrical medium
    if (index === 6) return "md:col-span-6 aspect-[4/3]";  // Symmetrical medium
    return "md:col-span-4 aspect-[1/1]";                   // Standard squares
  };

  return (
    <section id="portfolio" className="relative py-24 bg-white dark:bg-rich-black">
      <div className="container mx-auto px-6 lg:px-12">
        
        {/* Header Summary */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-electric-blue mb-2 block font-semibold">
              [02] Curation & CASE STUDIES
            </span>
            <h2 className="font-display font-bold text-4xl md:text-6xl text-rich-black dark:text-white tracking-tight">
              Featured Works
            </h2>
          </div>
          <div className="max-w-xs text-secondary-gray text-xs font-mono leading-relaxed uppercase">
            A comprehensive catalog of physical prints, editorial assets, and museum campaign showcases. Click any panel to view details.
          </div>
        </div>

        {/* Filter Navigation Category Selector */}
        <div className="flex flex-wrap items-center gap-2 border-b border-border-gray/50 dark:border-white/10 pb-6 mb-12">
          <div className="flex items-center gap-1.5 text-secondary-gray mr-4">
            <Filter className="w-3.5 h-3.5" />
            <span className="font-mono text-[10px] uppercase tracking-widest">Filter Curation:</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full font-mono text-[10px] uppercase tracking-widest transition-all duration-300 border ${
                    isActive
                      ? "bg-electric-blue text-white border-electric-blue shadow-[0_4px_12px_rgba(42,59,255,0.15)]"
                      : "bg-light-gray text-secondary-gray border-border-gray dark:bg-white/[0.03] dark:border-white/5 dark:text-secondary-gray/85 hover:border-electric-blue/50"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Masonry Asymmetrical Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className={`${getCardSpanClass(idx)} relative overflow-hidden rounded-xl bg-light-gray dark:bg-white/[0.02] border border-border-gray/30 dark:border-white/5 group shadow-[0_10px_35px_rgba(0,0,0,0.01)] cursor-pointer interactive-image`}
                onClick={() => onSelectProject(project)}
                data-cursor="image"
              >
                {/* Visual Image container with subtle parallax effect */}
                <div className="w-full h-full relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-750 ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle vignette shadow gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-40 group-hover:opacity-75 transition-opacity duration-350" />
                </div>

                {/* Always-on bottom details for mobile / Minimal text overlay for desktop */}
                <div className="absolute bottom-0 left-0 w-full p-6 text-white flex flex-col justify-end h-1/2 z-10">
                  <div className="translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-electric-blue bg-white dark:bg-rich-black px-2 py-0.5 rounded-sm font-bold">
                        {project.category}
                      </span>
                      <span className="font-mono text-[10px] tracking-wider opacity-85">
                        • {project.year}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-lg md:text-2xl tracking-tight uppercase">
                      {project.title}
                    </h3>

                    {/* Reveal secondary elements on hover */}
                    <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-300 mt-2 flex justify-between items-center text-[11px] font-mono border-t border-white/20 pt-2 text-white/80">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-electric-blue" /> {project.location}
                      </span>
                      <span className="group-hover:text-electric-blue transition-colors font-bold uppercase tracking-wider">
                        View Study →
                      </span>
                    </div>
                  </div>
                </div>

                {/* Animated visual border overlay on hover */}
                <div className="absolute inset-0 border-[3px] border-transparent group-hover:border-electric-blue/40 rounded-xl pointer-events-none transition-colors duration-300" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
