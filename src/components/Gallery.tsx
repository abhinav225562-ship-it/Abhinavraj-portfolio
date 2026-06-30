import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  BookOpen, 
  Plus, 
  Check, 
  Trash2, 
  Sparkles, 
  Trophy, 
  Target, 
  ChevronDown, 
  ChevronUp, 
  BookOpenCheck,
  Calendar,
  Flame,
  ArrowUpRight
} from "lucide-react";

interface Milestone {
  id: string;
  text: string;
  completed: boolean;
}

interface Dream {
  id: string;
  title: string;
  description: string;
  category: string;
  targetYear: string;
  milestones: Milestone[];
  isExpanded?: boolean;
}

const DEFAULT_DREAMS: Dream[] = [
  {
    id: "online-bookstore",
    title: "Start an Online Bookstore",
    description: "Launch a curated, high-end online book store specializing in technology, rare indie zines, design, and vintage computing publications.",
    category: "Entrepreneurship",
    targetYear: "2026",
    milestones: [
      { id: "bs-1", text: "Curate a catalog of first 100 rare design and tech books", completed: true },
      { id: "bs-2", text: "Secure publishing agreements & vintage distributors", completed: false },
      { id: "bs-3", text: "Design high-fidelity custom e-commerce interface", completed: false },
      { id: "bs-4", text: "Set up automated inventory management & shipping logistics", completed: false },
      { id: "bs-5", text: "Launch private beta to initial 200 tech curators", completed: false }
    ]
  },
  {
    id: "ai-tool",
    title: "Launch an Open-Source Dev Tool",
    description: "Build and launch a developer utility focused on streamlining TypeScript bundling and asset optimization.",
    category: "Technology",
    targetYear: "2026",
    milestones: [
      { id: "ai-1", text: "Write core bundler engine and CLI utility", completed: true },
      { id: "ai-2", text: "Build documentation site and interactive playground", completed: true },
      { id: "ai-3", text: "Write extensive unit tests and perform benchmarking", completed: false },
      { id: "ai-4", text: "Publish package to npm & announce on Product Hunt", completed: false }
    ]
  },
  {
    id: "classic-car",
    title: "Acquire a Vintage Classic Automobile",
    description: "A lifelong dream of finding and restoring a mid-century mechanical masterpiece, captured through visual journals.",
    category: "Lifestyle",
    targetYear: "2027",
    milestones: [
      { id: "cc-1", text: "Research perfect 1970s chassis & engineering blueprints", completed: true },
      { id: "cc-2", text: "Connect with specialist automotive restorers in the area", completed: false },
      { id: "cc-3", text: "Acquire storage garage with custom lighting", completed: false }
    ]
  }
];

export default function Gallery() {
  const [dreams, setDreams] = useState<Dream[]>(() => {
    const saved = localStorage.getItem("abhinav_dreams");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved dreams, resetting to default", e);
      }
    }
    return DEFAULT_DREAMS;
  });

  const [isAdmin, setIsAdmin] = useState(() => {
    return sessionStorage.getItem("adminSession") === "active";
  });

  useEffect(() => {
    const handleAuthChange = () => {
      setIsAdmin(sessionStorage.getItem("adminSession") === "active");
    };
    window.addEventListener("admin-auth-change", handleAuthChange);
    const interval = setInterval(handleAuthChange, 1000);
    return () => {
      window.removeEventListener("admin-auth-change", handleAuthChange);
      clearInterval(interval);
    };
  }, []);

  const [expandedId, setExpandedId] = useState<string | null>("online-bookstore");
  
  // States for new dream form
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newCategory, setNewCategory] = useState("Technology");
  const [newYear, setNewYear] = useState("2026");
  const [milestoneInputs, setMilestoneInputs] = useState<string[]>(["", ""]);

  // Sync with localStorage
  useEffect(() => {
    localStorage.setItem("abhinav_dreams", JSON.stringify(dreams));
  }, [dreams]);

  const toggleMilestone = (dreamId: string, milestoneId: string) => {
    if (!isAdmin) return;
    setDreams(prevDreams => 
      prevDreams.map(dream => {
        if (dream.id === dreamId) {
          const updatedMilestones = dream.milestones.map(m => 
            m.id === milestoneId ? { ...m, completed: !m.completed } : m
          );
          return {
            ...dream,
            milestones: updatedMilestones
          };
        }
        return dream;
      })
    );
  };

  const calculateProgress = (dream: Dream) => {
    if (dream.milestones.length === 0) return 0;
    const completedCount = dream.milestones.filter(m => m.completed).length;
    return Math.round((completedCount / dream.milestones.length) * 100);
  };

  const handleAddMilestoneInput = () => {
    setMilestoneInputs([...milestoneInputs, ""]);
  };

  const handleRemoveMilestoneInput = (index: number) => {
    const next = [...milestoneInputs];
    next.splice(index, 1);
    setMilestoneInputs(next);
  };

  const handleMilestoneInputChange = (index: number, val: string) => {
    const next = [...milestoneInputs];
    next[index] = val;
    setMilestoneInputs(next);
  };

  const handleCreateDream = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) return;
    if (!newTitle.trim()) return;

    const milestones: Milestone[] = milestoneInputs
      .filter(m => m.trim() !== "")
      .map((text, i) => ({
        id: `custom-ms-${Date.now()}-${i}`,
        text: text.trim(),
        completed: false
      }));

    const newDream: Dream = {
      id: `dream-${Date.now()}`,
      title: newTitle.trim(),
      description: newDesc.trim() || "No description provided.",
      category: newCategory,
      targetYear: newYear,
      milestones
    };

    setDreams([newDream, ...dreams]);
    setExpandedId(newDream.id);
    
    // Reset Form
    setNewTitle("");
    setNewDesc("");
    setNewCategory("Technology");
    setNewYear("2026");
    setMilestoneInputs(["", ""]);
    setIsAdding(false);
  };

  const handleDeleteDream = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isAdmin) return;
    if (confirm("Are you sure you want to delete this dream roadmap?")) {
      setDreams(prev => prev.filter(d => d.id !== id));
      if (expandedId === id) {
        setExpandedId(null);
      }
    }
  };

  // Calculate overall stats
  const totalMilestones = dreams.reduce((acc, curr) => acc + curr.milestones.length, 0);
  const completedMilestones = dreams.reduce((acc, curr) => acc + curr.milestones.filter(m => m.completed).length, 0);
  const overallProgress = totalMilestones > 0 ? Math.round((completedMilestones / totalMilestones) * 100) : 0;
  const fullyAchieved = dreams.filter(d => d.milestones.length > 0 && d.milestones.every(m => m.completed)).length;

  return (
    <section id="gallery" className="relative py-24 bg-light-gray/40 dark:bg-white/[0.01] transition-colors duration-500 overflow-hidden">
      {/* Decorative subtle visual meshes */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-electric-blue/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-electric-blue/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Title row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16 border-b border-border-gray/50 dark:border-white/10 pb-10">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-electric-blue mb-2 block font-semibold">
              [05] ROADMAP OF AMBITIONS
            </span>
            <h2 className="font-display font-bold text-4xl md:text-6xl text-rich-black dark:text-white tracking-tight">
              Progress of My Dreams
            </h2>
          </div>
          <div className="max-w-md text-secondary-gray text-xs font-mono leading-relaxed uppercase">
            An interactive roadmap tracking creative endeavors, startup blueprints, and technical milestones. Explore the progress, toggle milestones, or formulate a new path.
          </div>
        </div>

        {/* Dynamic Global Stats Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Progress Card */}
          <div className="bg-white dark:bg-rich-black border border-border-gray dark:border-white/10 rounded-xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex items-center justify-between">
            <div>
              <p className="font-mono text-[10px] text-secondary-gray uppercase tracking-widest mb-1">Overall Completion</p>
              <p className="font-display font-bold text-4xl text-electric-blue">{overallProgress}%</p>
              <p className="font-mono text-[9px] text-secondary-gray/80 mt-1 uppercase">Across all milestones</p>
            </div>
            <div className="p-4 bg-electric-blue/5 rounded-full text-electric-blue">
              <Target className="w-6 h-6 animate-pulse" />
            </div>
          </div>

          {/* Achievements Card */}
          <div className="bg-white dark:bg-rich-black border border-border-gray dark:border-white/10 rounded-xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex items-center justify-between">
            <div>
              <p className="font-mono text-[10px] text-secondary-gray uppercase tracking-widest mb-1">Fully Achieved</p>
              <p className="font-display font-bold text-4xl text-rich-black dark:text-white">{fullyAchieved}</p>
              <p className="font-mono text-[9px] text-secondary-gray/80 mt-1 uppercase">Dreams 100% completed</p>
            </div>
            <div className="p-4 bg-yellow-500/10 rounded-full text-yellow-500">
              <Trophy className="w-6 h-6" />
            </div>
          </div>

          {/* Active Milestones Card */}
          <div className="bg-white dark:bg-rich-black border border-border-gray dark:border-white/10 rounded-xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex items-center justify-between">
            <div>
              <p className="font-mono text-[10px] text-secondary-gray uppercase tracking-widest mb-1">Milestones Remaining</p>
              <p className="font-display font-bold text-4xl text-rich-black dark:text-white">
                {totalMilestones - completedMilestones}
              </p>
              <p className="font-mono text-[9px] text-secondary-gray/80 mt-1 uppercase">Tasks left in queue</p>
            </div>
            <div className="p-4 bg-emerald-500/10 rounded-full text-emerald-500">
              <Flame className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Main interactive grid and sidebar controls */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          
          {/* Left / Center: Interactive Roadmap List */}
          <div className="lg:col-span-2 space-y-4">
            
            <div className="flex justify-between items-center pb-2">
              <h3 className="font-display font-bold text-lg uppercase text-rich-black dark:text-white tracking-wider flex items-center gap-2">
                <span>Active Ambitions Roadmap</span>
                <span className="font-mono text-xs py-0.5 px-1.5 bg-electric-blue/10 text-electric-blue rounded-full">
                  {dreams.length}
                </span>
              </h3>

              {!isAdding && isAdmin && (
                <button
                  onClick={() => setIsAdding(true)}
                  className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest bg-electric-blue text-white px-4 py-2 rounded-full hover:bg-electric-blue-hover transition-all font-bold shadow-[0_4px_15px_rgba(42,59,255,0.15)] hover:shadow-[0_4px_20px_rgba(42,59,255,0.3)] hover:-translate-y-0.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Draft New Dream</span>
                </button>
              )}
            </div>

            {dreams.length === 0 ? (
              <div className="bg-white dark:bg-rich-black border border-dashed border-border-gray dark:border-white/10 rounded-xl p-12 text-center">
                <Sparkles className="w-10 h-10 text-secondary-gray/50 mx-auto mb-4" />
                <p className="font-display font-semibold text-lg text-rich-black dark:text-white mb-1">Your roadmap is clear</p>
                <p className="text-secondary-gray text-xs font-mono max-w-sm mx-auto uppercase mb-6">
                  {isAdmin 
                    ? "Create a bespoke roadmap to track your personal dreams and startup achievements."
                    : "No dreams are currently formulated. Only the administrator can draft active dreams."}
                </p>
                {isAdmin && (
                  <button
                    onClick={() => setIsAdding(true)}
                    className="px-6 py-2 bg-electric-blue text-white font-mono text-xs uppercase tracking-wider rounded-full hover:bg-electric-blue-hover transition-colors"
                  >
                    Create Your First Dream
                  </button>
                )}
              </div>
            ) : (
              dreams.map((dream) => {
                const progress = calculateProgress(dream);
                const isExpanded = expandedId === dream.id;
                const isCompleted = progress === 100;

                return (
                  <motion.div
                    key={dream.id}
                    layout="position"
                    className={`bg-white dark:bg-rich-black border rounded-xl overflow-hidden shadow-sm transition-all duration-300 ${
                      isExpanded 
                        ? "border-electric-blue/80 dark:border-electric-blue/80 shadow-[0_8px_30px_rgba(42,59,255,0.04)] ring-1 ring-electric-blue/20" 
                        : "border-border-gray dark:border-white/10 hover:border-electric-blue/30"
                    }`}
                  >
                    {/* Header bar click expands details */}
                    <div 
                      onClick={() => setExpandedId(isExpanded ? null : dream.id)}
                      className="p-6 cursor-pointer flex flex-col md:flex-row justify-between items-start md:items-center gap-4 select-none"
                    >
                      <div className="space-y-1.5 flex-1 pr-4">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-[8px] uppercase tracking-widest bg-light-gray dark:bg-white/5 border border-border-gray dark:border-white/10 px-2 py-0.5 rounded text-secondary-gray dark:text-secondary-gray">
                            {dream.category}
                          </span>
                          <span className="font-mono text-[8px] uppercase tracking-widest bg-electric-blue/5 text-electric-blue px-2 py-0.5 rounded font-bold flex items-center gap-1">
                            <Calendar className="w-2.5 h-2.5" />
                            Target {dream.targetYear}
                          </span>
                          {isCompleted && (
                            <span className="font-mono text-[8px] uppercase tracking-widest bg-emerald-500/10 text-emerald-500 px-2 py-0.5 rounded font-bold flex items-center gap-1 animate-pulse">
                              <BookOpenCheck className="w-2.5 h-2.5" />
                              Achieved
                            </span>
                          )}
                        </div>
                        <h4 className="font-display font-bold text-xl text-rich-black dark:text-white tracking-tight flex items-center gap-2">
                          {dream.id === "online-bookstore" && (
                            <BookOpen className="w-5 h-5 text-electric-blue shrink-0" />
                          )}
                          <span>{dream.title}</span>
                        </h4>
                      </div>

                      {/* Right elements: Progress display & action indicators */}
                      <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end shrink-0 border-t border-border-gray/30 dark:border-white/5 pt-4 md:pt-0 md:border-0">
                        <div className="text-left md:text-right">
                          <p className="font-mono text-[9px] uppercase tracking-widest text-secondary-gray">Progress Bar</p>
                          <p className="font-display font-bold text-lg text-electric-blue">{progress}%</p>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {isAdmin && (
                            <button
                              onClick={(e) => handleDeleteDream(dream.id, e)}
                              className="p-2 text-secondary-gray/60 hover:text-red-500 hover:bg-red-500/5 rounded-full transition-colors"
                              title="Delete Dream"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                          
                          <div className="p-1 bg-light-gray dark:bg-white/5 rounded-full border border-border-gray/60 dark:border-white/10 text-secondary-gray">
                            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Progress Fill bar (Visual preview of actual status) */}
                    <div className="h-1 bg-border-gray dark:bg-white/5 w-full relative">
                      <motion.div 
                        className={`h-full absolute left-0 top-0 transition-all duration-500 ${
                          isCompleted ? "bg-emerald-500" : "bg-electric-blue"
                        }`}
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                      />
                    </div>

                    {/* Detailed Milestones View */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="p-6 bg-light-gray/20 dark:bg-white/[0.01] border-t border-border-gray/50 dark:border-white/5 space-y-4">
                            <p className="text-secondary-gray text-xs font-mono uppercase tracking-wide leading-relaxed">
                              {dream.description}
                            </p>

                            <div className="space-y-2.5 pt-2">
                              <p className="font-mono text-[9px] uppercase tracking-widest text-secondary-gray/80 font-bold">Milestones checklist ({dream.milestones.filter(m => m.completed).length} of {dream.milestones.length} completed):</p>
                              
                              <div className="space-y-2">
                                {dream.milestones.map((milestone) => (
                                  <div
                                    key={milestone.id}
                                    onClick={() => toggleMilestone(dream.id, milestone.id)}
                                    className={`flex items-start gap-3 p-3 rounded-lg border transition-all select-none ${
                                      isAdmin ? "cursor-pointer hover:border-electric-blue/40 hover:shadow-sm" : "cursor-default"
                                    } ${
                                      milestone.completed
                                        ? "bg-emerald-500/[0.02] border-emerald-500/20 dark:border-emerald-500/10 text-secondary-gray line-through decoration-emerald-500/20"
                                        : "bg-white dark:bg-rich-black border-border-gray dark:border-white/10"
                                    }`}
                                  >
                                    <div className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center transition-all shrink-0 ${
                                      milestone.completed
                                        ? "bg-emerald-500 border-emerald-500 text-white"
                                        : "border-border-gray dark:border-white/20"
                                    }`}>
                                      {milestone.completed && <Check className="w-3 h-3 stroke-[3]" />}
                                    </div>
                                    <span className="font-sans text-xs text-rich-black dark:text-white/90 leading-tight">
                                      {milestone.text}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })
            )}
          </div>

          {/* Right sidebar: Add Custom Dream Form or Interactive Inspiration Panel */}
          <div className="space-y-6">
            
            {/* Conditional Render of creation Form */}
            <AnimatePresence mode="wait">
              {isAdding && isAdmin ? (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="bg-white dark:bg-rich-black border border-electric-blue/50 rounded-xl p-6 shadow-md relative"
                >
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-display font-bold text-base uppercase text-rich-black dark:text-white tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-electric-blue animate-pulse" />
                      <span>Draft New Dream</span>
                    </h3>
                    <button
                      onClick={() => setIsAdding(false)}
                      className="font-mono text-[9px] uppercase tracking-widest text-secondary-gray hover:text-rich-black dark:hover:text-white"
                    >
                      Cancel
                    </button>
                  </div>

                  <form onSubmit={handleCreateDream} className="space-y-4">
                    <div>
                      <label className="block font-mono text-[9px] uppercase tracking-widest text-secondary-gray mb-1.5 font-bold">Dream Goal Title *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Start an Online Bookstore"
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        className="w-full text-xs font-sans p-3 bg-light-gray dark:bg-white/5 rounded-lg border border-border-gray dark:border-white/10 text-rich-black dark:text-white focus:outline-none focus:ring-1 focus:ring-electric-blue"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[9px] uppercase tracking-widest text-secondary-gray mb-1.5 font-bold">Brief Narrative</label>
                      <textarea
                        rows={2}
                        placeholder="Sartorial vision details, motivation guidelines..."
                        value={newDesc}
                        onChange={(e) => setNewDesc(e.target.value)}
                        className="w-full text-xs font-sans p-3 bg-light-gray dark:bg-white/5 rounded-lg border border-border-gray dark:border-white/10 text-rich-black dark:text-white focus:outline-none focus:ring-1 focus:ring-electric-blue resize-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block font-mono text-[9px] uppercase tracking-widest text-secondary-gray mb-1.5 font-bold">Category</label>
                        <select
                          value={newCategory}
                          onChange={(e) => setNewCategory(e.target.value)}
                          className="w-full text-xs font-mono p-2.5 bg-light-gray dark:bg-white/5 rounded-lg border border-border-gray dark:border-white/10 text-rich-black dark:text-white focus:outline-none"
                        >
                          <option value="Technology">Technology</option>
                          <option value="Entrepreneurship">Business</option>
                          <option value="Creative">Creative</option>
                          <option value="Lifestyle">Lifestyle</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-mono text-[9px] uppercase tracking-widest text-secondary-gray mb-1.5 font-bold">Target Year</label>
                        <input
                          type="text"
                          placeholder="2026"
                          value={newYear}
                          onChange={(e) => setNewYear(e.target.value)}
                          className="w-full text-xs font-mono p-2.5 bg-light-gray dark:bg-white/5 rounded-lg border border-border-gray dark:border-white/10 text-rich-black dark:text-white focus:outline-none focus:ring-1 focus:ring-electric-blue"
                        />
                      </div>
                    </div>

                    {/* Milestones dynamic list inside Form */}
                    <div className="space-y-2 pt-2">
                      <div className="flex justify-between items-center">
                        <label className="block font-mono text-[9px] uppercase tracking-widest text-secondary-gray font-bold">Milestones List</label>
                        <button
                          type="button"
                          onClick={handleAddMilestoneInput}
                          className="text-[9px] font-mono text-electric-blue uppercase tracking-widest hover:underline"
                        >
                          + Add Row
                        </button>
                      </div>

                      <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                        {milestoneInputs.map((input, idx) => (
                          <div key={idx} className="flex gap-2 items-center">
                            <span className="font-mono text-[10px] text-secondary-gray shrink-0 w-3">{idx + 1}.</span>
                            <input
                              type="text"
                              placeholder={`Step ${idx + 1} milestone text`}
                              value={input}
                              required={idx < 2}
                              onChange={(e) => handleMilestoneInputChange(idx, e.target.value)}
                              className="flex-1 text-xs font-sans p-2 bg-light-gray dark:bg-white/5 rounded border border-border-gray dark:border-white/10 text-rich-black dark:text-white focus:outline-none"
                            />
                            {milestoneInputs.length > 2 && (
                              <button
                                type="button"
                                onClick={() => handleRemoveMilestoneInput(idx)}
                                className="text-secondary-gray hover:text-red-500"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 mt-2 bg-electric-blue text-white font-mono text-xs uppercase tracking-widest rounded-lg hover:bg-electric-blue-hover transition-colors font-bold shadow-md"
                    >
                      Envision Ambition
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white dark:bg-rich-black border border-border-gray dark:border-white/10 rounded-xl p-6 shadow-sm"
                >
                  <span className="p-1.5 bg-electric-blue/10 text-electric-blue rounded inline-block mb-3">
                    <BookOpenCheck className="w-4 h-4 animate-bounce" />
                  </span>
                  <h4 className="font-display font-bold text-base uppercase text-rich-black dark:text-white tracking-wider mb-2">
                    Curated Curricula
                  </h4>
                  <p className="text-secondary-gray text-xs font-mono uppercase tracking-wide leading-relaxed mb-4">
                    “An ambition is an architectural blueprint. A milestone is the mechanical assembly. Without both, progress remains a draft.”
                  </p>
                  
                  <div className="border-t border-border-gray/50 dark:border-white/10 pt-4 space-y-3">
                    <div className="flex gap-3 items-center text-xs">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0" />
                      <span className="font-sans text-secondary-gray uppercase font-medium text-[10px] tracking-wider">Start Online Bookstore (Requested)</span>
                    </div>
                    <div className="flex gap-3 items-center text-xs">
                      <span className="w-1.5 h-1.5 bg-electric-blue rounded-full shrink-0 animate-ping" />
                      <span className="font-sans text-secondary-gray uppercase font-medium text-[10px] tracking-wider">Customize and check off tasks live!</span>
                    </div>
                    <div className="flex gap-3 items-center text-xs">
                      <span className="w-1.5 h-1.5 bg-purple-500 rounded-full shrink-0" />
                      <span className="font-sans text-secondary-gray uppercase font-medium text-[10px] tracking-wider">Data saved to localStorage</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Quote of the Day / Personal Inspiration card */}
            <div className="p-6 bg-electric-blue/5 border border-electric-blue/10 rounded-xl">
              <span className="font-mono text-[8px] uppercase tracking-widest font-bold text-electric-blue bg-white dark:bg-rich-black px-2 py-0.5 rounded-sm mb-3 inline-block">
                Curator Insight
              </span>
              <p className="font-sans text-xs italic text-rich-black dark:text-white/95 leading-relaxed">
                &ldquo;Starting my curated online bookstore is not just about sales—it's about creating a digital haven for raw code snippets, architectural patterns, and design artifacts that inspire generation.&rdquo;
              </p>
              <div className="flex justify-between items-center border-t border-electric-blue/10 pt-3 mt-4 text-electric-blue">
                <span className="font-mono text-[9px] uppercase tracking-wider font-bold">ABHINAV RAJ</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
