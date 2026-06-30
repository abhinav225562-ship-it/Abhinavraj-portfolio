import { useEffect } from "react";
import { motion } from "motion/react";
import { X, Calendar, MapPin, Tag, Briefcase, Cpu, CheckCircle } from "lucide-react";
import { Project } from "../types";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  // Prevent body scrolling when detail overlay is open
  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [project]);

  if (!project) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[2000] overflow-y-auto bg-white dark:bg-rich-black flex flex-col"
      initial={{ y: "100%", opacity: 0.9 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: "100%", opacity: 0.9 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Editorial Grid Lines in Modal */}
      <div className="absolute inset-0 grid grid-cols-4 md:grid-cols-12 gap-0 pointer-events-none opacity-[0.02] dark:opacity-[0.04]">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="border-r border-rich-black dark:border-white h-full" />
        ))}
      </div>

      {/* Floating Close Button */}
      <div className="sticky top-6 right-6 self-end z-[2100] pr-6">
        <button
          onClick={onClose}
          className="group flex items-center gap-2 bg-rich-black hover:bg-electric-blue text-white dark:bg-white dark:text-rich-black dark:hover:bg-electric-blue dark:hover:text-white px-5 py-3 rounded-full font-mono text-xs uppercase tracking-widest transition-all duration-300 shadow-xl"
        >
          <X className="w-3.5 h-3.5" />
          <span>Close Project</span>
        </button>
      </div>

      {/* Main Container */}
      <div className="container mx-auto px-6 lg:px-12 py-12 relative z-10 max-w-6xl flex-grow">
        
        {/* Editorial Subheader */}
        <div className="border-b border-border-gray/50 dark:border-white/10 pb-4 mb-8 flex justify-between items-center text-secondary-gray">
          <span className="font-mono text-xs uppercase tracking-widest text-electric-blue font-bold">
            [{project.year}] ARCHIVAL CASE STUDY
          </span>
          <span className="font-mono text-xs uppercase tracking-widest">
            {project.location}
          </span>
        </div>

        {/* Big Project Title */}
        <h1 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl text-rich-black dark:text-white tracking-tight leading-none mb-10 uppercase">
          {project.title}
        </h1>

        {/* Metadata Sidebar + Main image layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
          {/* Main Large Image - Left Side */}
          <div className="lg:col-span-8 overflow-hidden rounded-xl aspect-[16/10] bg-light-gray shadow-md">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Quick Specifications list - Right Side */}
          <div className="lg:col-span-4 bg-light-gray dark:bg-white/[0.03] p-8 rounded-xl border border-border-gray dark:border-white/10 space-y-6">
            <h3 className="font-display font-bold text-lg text-rich-black dark:text-white border-b border-border-gray dark:border-white/10 pb-3">
              Case Metadata
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Tag className="w-4 h-4 text-electric-blue" />
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-wider text-secondary-gray leading-none">Category</p>
                  <p className="text-sm font-semibold text-rich-black dark:text-white mt-0.5">{project.category}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-electric-blue" />
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-wider text-secondary-gray leading-none">Year</p>
                  <p className="text-sm font-semibold text-rich-black dark:text-white mt-0.5">{project.year}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Briefcase className="w-4 h-4 text-electric-blue" />
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-wider text-secondary-gray leading-none">Client</p>
                  <p className="text-sm font-semibold text-rich-black dark:text-white mt-0.5">{project.client}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-electric-blue" />
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-wider text-secondary-gray leading-none">Location</p>
                  <p className="text-sm font-semibold text-rich-black dark:text-white mt-0.5">{project.location}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Written Editorial Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 border-t border-border-gray/50 dark:border-white/10 pt-12 mb-16">
          {/* Description narrative (Left) */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-electric-blue font-semibold mb-2 block">
                [01] THE CONCEPT
              </span>
              <p className="text-secondary-gray dark:text-secondary-gray/80 text-lg leading-relaxed font-light">
                {project.description}
              </p>
            </div>

            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-electric-blue font-semibold mb-2 block">
                [02] CREATIVE PROCESS
              </span>
              <p className="text-secondary-gray dark:text-secondary-gray/80 text-base leading-relaxed font-light">
                {project.creativeProcess}
              </p>
            </div>

            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-electric-blue font-semibold mb-2 block">
                [03] THE RESULTS
              </span>
              <p className="text-secondary-gray dark:text-secondary-gray/80 text-base leading-relaxed font-light">
                {project.results}
              </p>
            </div>
          </div>

          {/* Technical Specifications & secondary gear (Right) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-electric-blue/[0.02] border border-electric-blue/10 p-8 rounded-xl">
              <div className="flex items-center gap-2 mb-4">
                <Cpu className="w-4 h-4 text-electric-blue" />
                <h4 className="font-mono text-xs uppercase tracking-widest text-rich-black dark:text-white font-bold">
                  STUDIO MANIFEST & GEAR
                </h4>
              </div>
              <ul className="space-y-3 font-mono text-xs text-secondary-gray">
                {project.technologies.map((tech, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-electric-blue rounded-full" />
                    <span className="font-semibold text-rich-black dark:text-white">{tech}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-light-gray dark:bg-white/[0.01] border border-border-gray dark:border-white/10 p-8 rounded-xl">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <h4 className="font-mono text-xs uppercase tracking-widest text-rich-black dark:text-white font-bold">
                  DELIVERABLES SECURED
                </h4>
              </div>
              <ul className="space-y-3 font-sans text-xs text-secondary-gray">
                <li className="flex items-center gap-2">✔ 150MP TIFF Master Archival Files</li>
                <li className="flex items-center gap-2">✔ Premium Editorial 3-Spread Curation</li>
                <li className="flex items-center gap-2">✔ High-Gloss Large Format Fine Art Prints</li>
                <li className="flex items-center gap-2">✔ Multi-Channel Digital Media Campaign Package</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Close-Up Photographic Study (Masonry Gallery) */}
        <div>
          <h3 className="font-mono text-xs uppercase tracking-widest text-electric-blue font-bold mb-8">
            [04] PHOTOGRAPHIC CLOSE-UPS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.secondaryImages.map((imgUrl, index) => (
              <motion.div
                key={index}
                className="overflow-hidden rounded-xl aspect-[4/3] bg-light-gray cursor-pointer shadow-sm group"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
              >
                <img
                  src={imgUrl}
                  alt={`Close up detail ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-750 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Footer in Modal */}
        <div className="border-t border-border-gray/50 dark:border-white/10 mt-16 pt-8 flex justify-between items-center">
          <span className="font-display font-bold text-rich-black dark:text-white">ABHINAV RAJ® STUDIO</span>
          <button
            onClick={onClose}
            className="font-mono text-xs text-secondary-gray hover:text-electric-blue font-bold uppercase tracking-widest"
          >
            ← Return to projects
          </button>
        </div>

      </div>
    </motion.div>
  );
}
