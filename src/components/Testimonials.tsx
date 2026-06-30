import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TESTIMONIALS } from "../data";
import { 
  ChevronLeft, 
  ChevronRight, 
  Quote, 
  Star, 
  Plus, 
  Edit, 
  Trash2, 
  X, 
  Sparkles, 
  ShieldAlert, 
  User, 
  Briefcase, 
  Building2, 
  Image as ImageIcon 
} from "lucide-react";

interface Testimonial {
  id: string;
  quote: string;
  clientName: string;
  clientRole: string;
  company: string;
  rating: number;
  avatar: string;
}

export default function Testimonials() {
  const [list, setList] = useState<Testimonial[]>(() => {
    const saved = localStorage.getItem("abhinav_testimonials");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved testimonials, resetting to default", e);
      }
    }
    return TESTIMONIALS;
  });

  const [currentIndex, setCurrentIndex] = useState(0);

  const [isAdmin, setIsAdmin] = useState(() => {
    return sessionStorage.getItem("adminSession") === "active";
  });

  // Reactive listener to auth changes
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

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem("abhinav_testimonials", JSON.stringify(list));
  }, [list]);

  // Modals for admin creation / editing
  const [isAdding, setIsAdding] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [form, setForm] = useState({
    quote: "",
    clientName: "",
    clientRole: "",
    company: "",
    rating: 5,
    avatar: ""
  });

  const handleNext = () => {
    if (list.length === 0) return;
    setCurrentIndex((currentIndex + 1) % list.length);
  };

  const handlePrev = () => {
    if (list.length === 0) return;
    setCurrentIndex((currentIndex - 1 + list.length) % list.length);
  };

  const current = list[currentIndex];

  const brandLogos = [
    { name: "GITHUB", id: "l1" },
    { name: "DEVPOST", id: "l2" },
    { name: "KAGGLE", id: "l3" },
    { name: "HACKEREARTH", id: "l4" },
    { name: "MEDIUM", id: "l5" },
  ];

  const handleAddCompliment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) return;
    
    const newItem: Testimonial = {
      id: `comp-${Date.now()}`,
      quote: form.quote.trim(),
      clientName: form.clientName.trim(),
      clientRole: form.clientRole.trim() || "Independent Consultant",
      company: form.company.trim() || "Self-Employed",
      rating: Number(form.rating),
      avatar: form.avatar.trim() || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
    };

    const updated = [...list, newItem];
    setList(updated);
    setCurrentIndex(updated.length - 1);
    setIsAdding(false);
    
    // Reset Form
    setForm({
      quote: "",
      clientName: "",
      clientRole: "",
      company: "",
      rating: 5,
      avatar: ""
    });
  };

  const handleOpenEdit = () => {
    if (!current) return;
    setForm({
      quote: current.quote,
      clientName: current.clientName,
      clientRole: current.clientRole,
      company: current.company,
      rating: current.rating,
      avatar: current.avatar
    });
    setIsEditing(true);
  };

  const handleEditCompliment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin || !current) return;

    const updated = list.map((item, idx) => {
      if (idx === currentIndex) {
        return {
          ...item,
          quote: form.quote.trim(),
          clientName: form.clientName.trim(),
          clientRole: form.clientRole.trim(),
          company: form.company.trim(),
          rating: Number(form.rating),
          avatar: form.avatar.trim() || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
        };
      }
      return item;
    });

    setList(updated);
    setIsEditing(false);
  };

  const handleDeleteCompliment = () => {
    if (!isAdmin || list.length === 0) return;
    if (confirm("Are you sure you want to delete this compliment?")) {
      const updated = list.filter((_, idx) => idx !== currentIndex);
      setList(updated);
      setCurrentIndex(0);
    }
  };

  return (
    <section id="testimonials" className="relative py-24 bg-light-gray/40 dark:bg-white/[0.01]">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-border-gray dark:bg-white/10" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Header Title with Admin Quick Add Trigger */}
        <div className="mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-electric-blue mb-2 block font-semibold">
              [07] BEST COMPLIMENTS
            </span>
            <h2 className="font-display font-bold text-4xl md:text-6xl text-rich-black dark:text-white tracking-tight uppercase">
              Best Compliments I Receive
            </h2>
          </div>
          
          {isAdmin && (
            <button
              onClick={() => {
                setForm({
                  quote: "",
                  clientName: "",
                  clientRole: "",
                  company: "",
                  rating: 5,
                  avatar: ""
                });
                setIsAdding(true);
              }}
              className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider bg-electric-blue text-white px-5 py-3 rounded-xl hover:bg-electric-blue-hover transition-all font-bold shadow-md hover:-translate-y-0.5 active:translate-y-0"
            >
              <Plus className="w-4 h-4" />
              <span>Add Compliment</span>
            </button>
          )}
        </div>

        {/* Testimonials Slider Body */}
        <div className="max-w-4xl mx-auto bg-white dark:bg-rich-black border border-border-gray dark:border-white/10 rounded-2xl p-8 md:p-14 shadow-lg relative overflow-hidden">
          {/* Accent decoration Quote Icon */}
          <div className="absolute top-8 right-8 text-electric-blue/5">
            <Quote className="w-36 h-36 fill-current" />
          </div>

          <div className="relative z-10 min-h-[220px] flex flex-col justify-between">
            {list.length === 0 ? (
              <div className="text-center py-12 flex flex-col items-center justify-center">
                <ShieldAlert className="w-12 h-12 text-secondary-gray/50 mb-4 animate-bounce" />
                <h3 className="font-display font-bold text-xl text-rich-black dark:text-white mb-2 uppercase">
                  No Compliments Loaded
                </h3>
                <p className="text-secondary-gray text-xs font-mono mb-6 max-w-sm uppercase">
                  The compliments ledger is currently empty. Authenticated administrators can begin adding entries now.
                </p>
                {isAdmin && (
                  <button
                    onClick={() => setIsAdding(true)}
                    className="px-6 py-3 bg-electric-blue text-white font-mono text-xs uppercase tracking-wider rounded-xl hover:bg-electric-blue-hover transition-all font-bold shadow-sm"
                  >
                    Create Your First Entry
                  </button>
                )}
              </div>
            ) : (
              <>
                {/* Sliding Quote Area */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4 }}
                  >
                    {/* Visual Star Rating */}
                    <div className="flex gap-1 mb-6">
                      {[...Array(current.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-electric-blue text-electric-blue" />
                      ))}
                    </div>

                    {/* Big Italic Quote */}
                    <blockquote className="font-display italic text-lg md:text-2xl text-rich-black dark:text-white leading-relaxed font-light mb-8">
                      "{current.quote}"
                    </blockquote>

                    {/* Author Credentials */}
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full overflow-hidden border border-border-gray dark:border-white/10 bg-light-gray dark:bg-white/5 shrink-0">
                        <img
                          src={current.avatar}
                          alt={current.clientName}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-base text-rich-black dark:text-white leading-none">
                          {current.clientName}
                        </h4>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-secondary-gray mt-1">
                          {current.clientRole} • <span className="text-electric-blue font-semibold">{current.company}</span>
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Slider Navigation Dots and triggers */}
                <div className="flex justify-between items-center border-t border-border-gray/30 dark:border-white/10 pt-8 mt-10">
                  {/* Pagination Dots */}
                  <div className="flex gap-2">
                    {list.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          currentIndex === idx
                            ? "bg-electric-blue w-6"
                            : "bg-border-gray dark:bg-white/20"
                        }`}
                        aria-label={`Slide ${idx + 1}`}
                      />
                    ))}
                  </div>

                  {/* Admin inline management controls */}
                  {isAdmin && (
                    <div className="flex gap-2 bg-light-gray dark:bg-white/5 border border-border-gray/50 dark:border-white/10 py-1.5 px-3 rounded-xl">
                      <button
                        onClick={handleOpenEdit}
                        className="p-2 text-secondary-gray hover:text-electric-blue hover:bg-electric-blue/10 rounded-lg transition-colors"
                        title="Edit current Compliment"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={handleDeleteCompliment}
                        className="p-2 text-secondary-gray hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                        title="Delete current Compliment"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {/* Slider Next/Prev Arrows */}
                  <div className="flex gap-2">
                    <button
                      onClick={handlePrev}
                      className="p-3 border border-border-gray dark:border-white/10 rounded-full hover:border-electric-blue hover:bg-electric-blue hover:text-white transition-all text-rich-black dark:text-white"
                      aria-label="Previous Slide"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleNext}
                      className="p-3 border border-border-gray dark:border-white/10 rounded-full hover:border-electric-blue hover:bg-electric-blue hover:text-white transition-all text-rich-black dark:text-white"
                      aria-label="Next Slide"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Sponsor Brand Logos */}
        <div className="mt-20 border-t border-border-gray/50 dark:border-white/10 pt-12">
          <p className="text-center font-mono text-[10px] uppercase tracking-widest text-secondary-gray mb-8">
            PROUD COMMUNITY MEMBER & OPEN-SOURCE CONTRIBUTOR
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {brandLogos.map((lg) => (
              <span
                key={lg.id}
                className="font-display font-extrabold text-sm md:text-base tracking-[0.25em] text-secondary-gray/40 dark:text-secondary-gray/25 hover:text-electric-blue transition-colors select-none"
              >
                {lg.name}
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* CREATE / EDIT OVERLAY MODAL */}
      <AnimatePresence>
        {(isAdding || isEditing) && (
          <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-rich-black border border-border-gray dark:border-white/10 rounded-2xl max-w-xl w-full p-6 md:p-8 shadow-2xl relative"
            >
              <div className="absolute top-4 right-4">
                <button
                  onClick={() => {
                    setIsAdding(false);
                    setIsEditing(false);
                  }}
                  className="p-1.5 bg-light-gray dark:bg-white/5 hover:bg-light-gray/80 dark:hover:bg-white/10 rounded-full transition-all text-secondary-gray hover:text-rich-black dark:hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-electric-blue font-bold px-2.5 py-1 rounded bg-electric-blue/5 border border-electric-blue/10 mb-3 inline-block">
                    {isAdding ? "Admin Creation Panel" : "Admin Edit Panel"}
                  </span>
                  <h2 className="font-display font-bold text-2xl uppercase tracking-tight text-rich-black dark:text-white">
                    {isAdding ? "Register New Compliment" : "Modify Compliment Details"}
                  </h2>
                </div>

                <form onSubmit={isAdding ? handleAddCompliment : handleEditCompliment} className="space-y-4">
                  <div>
                    <label className="block font-mono text-[9px] uppercase tracking-widest text-secondary-gray mb-1.5 font-bold">Compliment Quote *</label>
                    <textarea
                      required
                      rows={3}
                      value={form.quote}
                      onChange={(e) => setForm({ ...form, quote: e.target.value })}
                      placeholder="e.g. Abhinav is a true visionary bridging aesthetic craft with extreme technical capabilities..."
                      className="w-full text-xs font-sans p-3 bg-light-gray dark:bg-white/5 rounded-xl border border-border-gray dark:border-white/10 text-rich-black dark:text-white focus:outline-none focus:ring-1 focus:ring-electric-blue resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[9px] uppercase tracking-widest text-secondary-gray mb-1.5 font-bold">Client Name *</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-secondary-gray" />
                        <input
                          type="text"
                          required
                          value={form.clientName}
                          onChange={(e) => setForm({ ...form, clientName: e.target.value })}
                          placeholder="Dr. Rajesh Kumar"
                          className="w-full pl-9 pr-3 py-2.5 text-xs font-sans bg-light-gray dark:bg-white/5 rounded-xl border border-border-gray dark:border-white/10 text-rich-black dark:text-white focus:outline-none focus:ring-1 focus:ring-electric-blue"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-[9px] uppercase tracking-widest text-secondary-gray mb-1.5 font-bold">Rating *</label>
                      <select
                        value={form.rating}
                        onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
                        className="w-full py-2.5 px-3 text-xs font-mono bg-light-gray dark:bg-white/5 rounded-xl border border-border-gray dark:border-white/10 text-rich-black dark:text-white focus:outline-none focus:ring-1 focus:ring-electric-blue"
                      >
                        <option value={5} className="bg-white dark:bg-rich-black text-rich-black dark:text-white">★★★★★ (5 Stars)</option>
                        <option value={4} className="bg-white dark:bg-rich-black text-rich-black dark:text-white">★★★★☆ (4 Stars)</option>
                        <option value={3} className="bg-white dark:bg-rich-black text-rich-black dark:text-white">★★★☆☆ (3 Stars)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[9px] uppercase tracking-widest text-secondary-gray mb-1.5 font-bold">Client Professional Role</label>
                      <div className="relative">
                        <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-secondary-gray" />
                        <input
                          type="text"
                          value={form.clientRole}
                          onChange={(e) => setForm({ ...form, clientRole: e.target.value })}
                          placeholder="Professor of Computer Science"
                          className="w-full pl-9 pr-3 py-2.5 text-xs font-sans bg-light-gray dark:bg-white/5 rounded-xl border border-border-gray dark:border-white/10 text-rich-black dark:text-white focus:outline-none focus:ring-1 focus:ring-electric-blue"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-[9px] uppercase tracking-widest text-secondary-gray mb-1.5 font-bold">Company / Institution</label>
                      <div className="relative">
                        <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-secondary-gray" />
                        <input
                          type="text"
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                          placeholder="Stanford University"
                          className="w-full pl-9 pr-3 py-2.5 text-xs font-sans bg-light-gray dark:bg-white/5 rounded-xl border border-border-gray dark:border-white/10 text-rich-black dark:text-white focus:outline-none focus:ring-1 focus:ring-electric-blue"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="block font-mono text-[9px] uppercase tracking-widest text-secondary-gray font-bold">Avatar Image URL</label>
                      <button
                        type="button"
                        onClick={() => {
                          const id = Math.floor(Math.random() * 100);
                          const genders = ["men", "women"];
                          const gender = genders[Math.floor(Math.random() * genders.length)];
                          setForm({ ...form, avatar: `https://randomuser.me/api/portraits/${gender}/${id}.jpg` });
                        }}
                        className="text-[9px] font-mono text-electric-blue uppercase tracking-widest hover:underline"
                      >
                        Generate Random Avatar
                      </button>
                    </div>
                    <div className="relative">
                      <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-secondary-gray" />
                      <input
                        type="url"
                        value={form.avatar}
                        onChange={(e) => setForm({ ...form, avatar: e.target.value })}
                        placeholder="https://images.unsplash.com/..."
                        className="w-full pl-9 pr-3 py-2.5 text-xs font-sans bg-light-gray dark:bg-white/5 rounded-xl border border-border-gray dark:border-white/10 text-rich-black dark:text-white focus:outline-none focus:ring-1 focus:ring-electric-blue"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 mt-6 bg-electric-blue hover:bg-electric-blue-hover text-white font-mono text-xs uppercase tracking-widest font-bold rounded-xl transition-colors shadow-md"
                  >
                    {isAdding ? "Publish Compliment" : "Apply Modifications"}
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
