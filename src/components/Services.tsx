import { useState } from "react";
import { motion } from "motion/react";
import { SERVICES } from "../data";
import { Database, Film, Sliders, CheckCircle } from "lucide-react";

export default function Services() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  // Map icon strings to Lucide components
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Database":
        return <Database className="w-6 h-6 text-electric-blue" />;
      case "Film":
        return <Film className="w-6 h-6 text-electric-blue" />;
      case "Sliders":
        return <Sliders className="w-6 h-6 text-electric-blue" />;
      default:
        return <Database className="w-6 h-6 text-electric-blue" />;
    }
  };

  return (
    <section id="services" className="relative py-24 bg-light-gray/40 dark:bg-white/[0.01]">
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-electric-blue mb-2 block font-semibold">
            [03] TO DO LIST
          </span>
          <h2 className="font-display font-bold text-4xl md:text-6xl text-rich-black dark:text-white tracking-tight">
            My Future Milestones
          </h2>
        </div>

        {/* Horizontal Expandable Cards Grid - 3 items */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((srv) => {
            const isHovered = hoveredCard === srv.id;
            return (
              <motion.div
                key={srv.id}
                className="relative bg-white dark:bg-rich-black border border-border-gray dark:border-white/10 rounded-2xl p-8 flex flex-col justify-between shadow-[0_4px_30px_rgba(0,0,0,0.01)] transition-all duration-350 min-h-[380px] hover:border-electric-blue dark:hover:border-electric-blue hover:shadow-[0_15px_40px_rgba(42,59,255,0.05)] overflow-hidden cursor-pointer"
                onMouseEnter={() => setHoveredCard(srv.id)}
                onMouseLeave={() => setHoveredCard(null)}
                layout
              >
                {/* Visual Background Stripe */}
                <div className="absolute top-0 left-0 w-1 h-full bg-border-gray dark:bg-white/10 group-hover:bg-electric-blue transition-colors" />

                {/* Card Top: Icon and Title */}
                <div>
                  <div className="p-3 bg-electric-blue/5 rounded-xl w-fit mb-6">
                    {getIcon(srv.icon)}
                  </div>
                  <h3 className="font-display font-bold text-2xl text-rich-black dark:text-white mb-4 tracking-tight">
                    {srv.title}
                  </h3>
                  <p className="text-secondary-gray dark:text-secondary-gray/80 text-sm leading-relaxed font-light">
                    {srv.description}
                  </p>
                </div>

                {/* Card Bottom: Animated details on hover */}
                <div className="mt-6 border-t border-border-gray/30 dark:border-white/10 pt-4">
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                      height: isHovered ? "auto" : 0,
                      opacity: isHovered ? 1 : 0,
                    }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-widest text-electric-blue font-bold block mb-3">
                      Syllabus Details:
                    </span>
                    <ul className="space-y-2 text-xs text-secondary-gray">
                      {srv.details.map((dt, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-electric-blue shrink-0 mt-0.5" />
                          <span>{dt}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>

                  {/* Micro label indicator */}
                  <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-secondary-gray mt-2">
                    <span>Explore scope</span>
                    <span className={`text-electric-blue font-bold transition-transform duration-300 ${isHovered ? "rotate-90 scale-125" : ""}`}>
                      →
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
