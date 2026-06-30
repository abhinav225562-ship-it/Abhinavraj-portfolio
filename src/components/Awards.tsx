import { motion } from "motion/react";
import { Quote, Sparkles } from "lucide-react";

export default function Awards() {
  return (
    <section id="awards" className="relative py-24 bg-white dark:bg-rich-black overflow-hidden">
      {/* Structural accent border lines */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-border-gray dark:bg-white/10" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Title Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16">
          <div className="lg:col-span-6">
            <span className="font-mono text-xs uppercase tracking-widest text-electric-blue mb-2 block font-semibold">
              [06] VISION & MILESTONES
            </span>
            <h2 className="font-display font-bold text-4xl md:text-6xl text-rich-black dark:text-white tracking-tight">
              Awards & Recognition
            </h2>
          </div>
          <div className="lg:col-span-6 flex items-end">
            <p className="text-secondary-gray dark:text-secondary-gray/80 text-sm leading-relaxed font-light">
              The journey is just beginning. Rather than collecting accolades of the past, my energy is fully invested in building, designing, and researching the breakthrough technologies of tomorrow.
            </p>
          </div>
        </div>

        {/* Beautiful Inspirational Quote Card */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="relative overflow-hidden bg-light-gray dark:bg-white/[0.01] border border-border-gray/50 dark:border-white/5 rounded-2xl p-8 md:p-12 hover:border-electric-blue/30 dark:hover:border-electric-blue/30 transition-colors group flex flex-col items-center text-center"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Ambient visual background glow */}
            <div className="absolute -right-24 -bottom-24 w-48 h-48 bg-electric-blue/5 rounded-full blur-2xl group-hover:bg-electric-blue/10 transition-all duration-500 pointer-events-none" />
            <div className="absolute -left-24 -top-24 w-48 h-48 bg-electric-blue/5 rounded-full blur-2xl group-hover:bg-electric-blue/10 transition-all duration-500 pointer-events-none" />

            {/* Icon decoration */}
            <div className="p-4 bg-electric-blue/5 text-electric-blue rounded-full mb-6 relative z-10">
              <Quote className="w-8 h-8" />
            </div>

            {/* Quote Text */}
            <blockquote className="relative z-10 max-w-2xl">
              <p className="font-display italic text-lg md:text-2xl text-rich-black dark:text-white leading-relaxed tracking-wide font-light">
                "The best way to predict the future is to invent it."
              </p>
              <cite className="block mt-4 font-mono text-xs uppercase tracking-widest text-electric-blue font-bold not-italic">
                — Alan Kay
              </cite>
            </blockquote>

            {/* Micro mark decorator */}
            <div className="mt-8 flex items-center gap-2 text-secondary-gray/40 font-mono text-[10px] tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5 text-electric-blue/50 animate-spin-slow" />
              <span>STAY CURIOUS • KEEP BUILDING</span>
              <Sparkles className="w-3.5 h-3.5 text-electric-blue/50 animate-spin-slow" />
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
