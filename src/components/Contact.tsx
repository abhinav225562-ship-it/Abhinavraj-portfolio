import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Instagram, Linkedin, Twitter, Send, Compass, Sparkles, CheckCircle } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    shootType: "To build a website",
    message: "",
    newsletter: true,
  });

  const [activeStudio, setActiveStudio] = useState<"la" | "berlin">("la");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const studios = {
    la: {
      address: "Palakkad, Kerala, India",
      coords: "LAT: 10.7267° N • LON: 76.5588° E",
      phone: "+91 80753 51145",
      time: "IST Timezone (GMT+5:30)",
      mapUrl: "https://maps.app.goo.gl/f1XwotfTsfaS4DQi8",
    },
    berlin: {
      address: "Brutalist Allee 84, 10115 Berlin, Germany",
      coords: "LAT: 52.5200° N • LON: 13.4050° E",
      phone: "+49 (30) 555-9812",
      time: "CET Timezone (GMT+1)",
      mapUrl: "https://maps.google.com",
    },
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, newsletter: e.target.checked }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please complete all required fields.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // Lazy load the Supabase client to prevent startup failures
      const { supabase } = await import("../lib/supabase");

      // Standard snake_case payload
      const basePayload = {
        name: formData.name,
        email: formData.email,
        shoot_type: formData.shootType,
        message: formData.message,
        newsletter: formData.newsletter,
        created_at: new Date().toISOString()
      };

      const tryInsert = async (table: string) => {
        // 1. Try clean snake_case payload
        const { error } = await supabase.from(table).insert([basePayload]);
        if (!error) return { success: true };

        const errorMsg = error.message || "";
        const isColumnError = errorMsg.includes("column") || 
                              errorMsg.includes("parameter") || 
                              error.code === "42703" ||
                              errorMsg.includes("schema cache");

        if (isColumnError) {
          console.warn(`Table '${table}' has column mismatches. Retrying with camelCase payload...`);
          // 2. Try camelCase payload
          const camelPayload = {
            name: formData.name,
            email: formData.email,
            shootType: formData.shootType,
            message: formData.message,
            newsletter: formData.newsletter,
            created_at: basePayload.created_at
          };
          const { error: camelError } = await supabase.from(table).insert([camelPayload]);
          if (!camelError) return { success: true };

          console.warn(`Table '${table}' camelCase failed. Retrying with universal minimal payload...`);
          // 3. Try universal minimal payload (name, email, message)
          const minimalPayload = {
            name: formData.name,
            email: formData.email,
            message: formData.message
          };
          const { error: minimalError } = await supabase.from(table).insert([minimalPayload]);
          if (!minimalError) return { success: true };

          return { success: false, error: minimalError };
        }

        return { success: false, error };
      };

      // Try inserting to standard table names in sequence
      const tablesToTry = ["appointments", "bookings", "contacts", "inquiries"];
      let lastError: any = null;
      let inserted = false;

      for (const table of tablesToTry) {
        console.log(`Attempting to save submission to table '${table}'...`);
        const result = await tryInsert(table);
        if (result.success) {
          console.log(`Successfully saved appointment submission to table '${table}'!`);
          inserted = true;
          break;
        } else {
          lastError = result.error;
        }
      }

      if (!inserted) {
        throw new Error(
          `Could not save details to Supabase. Please ensure at least one of these tables ('appointments', 'bookings', 'contacts', or 'inquiries') exists in your database and that it allows inserting 'name', 'email', and 'message'. Details: ${lastError?.message || "Unknown schema mismatch"}`
        );
      }

      setFormSubmitted(true);
    } catch (err: any) {
      console.error("Error saving to Supabase:", err);
      setSubmitError(err.message || "An error occurred while transmitting your request.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 bg-light-gray/40 dark:bg-white/[0.01] overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-border-gray dark:bg-white/10" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Title */}
        <div className="mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-electric-blue mb-2 block font-semibold">
            [09] INQUIRIES & COLLABORATIONS
          </span>
          <h2 className="font-display font-bold text-4xl md:text-6xl text-rich-black dark:text-white tracking-tight">
            Contact Me
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Form / Success view */}
          <div className="lg:col-span-7 bg-white dark:bg-rich-black border border-border-gray dark:border-white/10 p-8 md:p-12 rounded-2xl shadow-lg relative">
            <AnimatePresence mode="wait">
              {!formSubmitted ? (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <h3 className="font-display font-bold text-2xl text-rich-black dark:text-white mb-6">
                    Let's collaborate
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="flex flex-col">
                      <label className="font-mono text-[10px] uppercase tracking-widest text-secondary-gray dark:text-secondary-gray/90 mb-2 font-bold">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="p-4 rounded-xl border border-border-gray dark:border-white/20 bg-light-gray/50 dark:bg-white/5 text-sm text-rich-black dark:text-white placeholder-secondary-gray/50 dark:placeholder-white/30 focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue/30 transition-all duration-250"
                        placeholder="e.g. Marcus Vance"
                      />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col">
                      <label className="font-mono text-[10px] uppercase tracking-widest text-secondary-gray dark:text-secondary-gray/90 mb-2 font-bold">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="p-4 rounded-xl border border-border-gray dark:border-white/20 bg-light-gray/50 dark:bg-white/5 text-sm text-rich-black dark:text-white placeholder-secondary-gray/50 dark:placeholder-white/30 focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue/30 transition-all duration-250"
                        placeholder="e.g. marcus@museum.org"
                      />
                    </div>
                  </div>

                  {/* Shoot Type dropdown */}
                  <div className="flex flex-col">
                    <label className="font-mono text-[10px] uppercase tracking-widest text-secondary-gray dark:text-secondary-gray/90 mb-2 font-bold">
                      Reason of contacting
                    </label>
                    <select
                      name="shootType"
                      value={formData.shootType}
                      onChange={handleInputChange}
                      className="p-4 rounded-xl border border-border-gray dark:border-white/20 bg-light-gray/50 dark:bg-white/5 text-sm text-rich-black dark:text-white focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue/30 transition-all duration-250 cursor-pointer"
                    >
                      <option className="bg-white dark:bg-rich-black text-rich-black dark:text-white" value="To build a website">To build a website</option>
                      <option className="bg-white dark:bg-rich-black text-rich-black dark:text-white" value="To collab in my work">To collab in my work</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col">
                    <label className="font-mono text-[10px] uppercase tracking-widest text-secondary-gray dark:text-secondary-gray/90 mb-2 font-bold">
                      About work *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="p-4 rounded-xl border border-border-gray dark:border-white/20 bg-light-gray/50 dark:bg-white/5 text-sm text-rich-black dark:text-white placeholder-secondary-gray/50 dark:placeholder-white/30 focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue/30 transition-all duration-250 resize-none"
                      placeholder="Briefly describe your project ideas, goals, or collaboration context..."
                    />
                  </div>

                  {/* Newsletter Checkbox */}
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="newsletter"
                      checked={formData.newsletter}
                      onChange={handleCheckboxChange}
                      className="w-4 h-4 text-electric-blue border-border-gray dark:border-white/10 rounded focus:ring-0 focus:ring-offset-0"
                    />
                    <label htmlFor="newsletter" className="font-sans text-xs text-secondary-gray dark:text-secondary-gray/80 select-none cursor-pointer">
                      Subscribe to 'Spokes and Shadows' monthly editorial digest.
                    </label>
                  </div>

                  {/* Error Alert if any */}
                  {submitError && (
                    <div className="p-4 bg-red-500/10 border border-red-500/30 text-red-500 text-xs rounded-xl font-mono leading-relaxed">
                      ⚠️ {submitError}
                    </div>
                  )}

                  {/* Submit Trigger */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full group relative flex items-center justify-center gap-2 bg-electric-blue hover:bg-electric-blue-hover text-white font-mono text-xs uppercase tracking-widest py-4 rounded-xl transition-all duration-300 shadow-[0_4px_20px_rgba(42,59,255,0.15)] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Transmitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Transmit Message</span>
                        <Send className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-form"
                  className="flex flex-col items-center justify-center py-16 text-center relative overflow-visible"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Google Pay Success Animation Engine */}
                  <div className="relative w-36 h-36 flex items-center justify-center mb-8 select-none">
                    {/* Ripple Wave 1 */}
                    <motion.div
                      className="absolute inset-0 rounded-full bg-electric-blue/15 dark:bg-electric-blue/10"
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 2.2, opacity: [0, 0.8, 0] }}
                      transition={{
                        duration: 1.8,
                        ease: "easeOut",
                        repeat: Infinity,
                        repeatDelay: 0.5
                      }}
                    />

                    {/* Ripple Wave 2 */}
                    <motion.div
                      className="absolute inset-0 rounded-full bg-electric-blue/10 dark:bg-electric-blue/5"
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 3.0, opacity: [0, 0.5, 0] }}
                      transition={{
                        duration: 2.2,
                        ease: "easeOut",
                        repeat: Infinity,
                        repeatDelay: 0.3,
                        delay: 0.6
                      }}
                    />

                    {/* Ripple Wave 3 */}
                    <motion.div
                      className="absolute inset-0 rounded-full bg-emerald-500/10 dark:bg-emerald-500/5"
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1.6, opacity: [0, 0.6, 0] }}
                      transition={{
                        duration: 1.5,
                        ease: "easeOut",
                        repeat: Infinity,
                        repeatDelay: 0.8,
                        delay: 0.3
                      }}
                    />

                    {/* Confetti Explosion Burst */}
                    {[
                      { x: -75, y: -75, color: "bg-[#4285F4]", size: "w-3.5 h-3.5", delay: 0.15 },
                      { x: 75, y: -75, color: "bg-[#34A853]", size: "w-3 h-3", delay: 0.2 },
                      { x: -95, y: 15, color: "bg-[#FBBC05]", size: "w-4 h-4", delay: 0.1 },
                      { x: 95, y: 15, color: "bg-[#EA4335]", size: "w-3.5 h-3.5", delay: 0.25 },
                      { x: -55, y: 80, color: "bg-[#4285F4]", size: "w-2.5 h-2.5", delay: 0.3 },
                      { x: 55, y: 80, color: "bg-[#34A853]", size: "w-4 h-4", delay: 0.05 },
                      { x: 0, y: -105, color: "bg-[#EA4335]", size: "w-3 h-3", delay: 0.18 },
                      { x: -110, y: -35, color: "bg-[#FBBC05]", size: "w-2.5 h-2.5", delay: 0.22 },
                      { x: 110, y: -35, color: "bg-[#4285F4]", size: "w-3.5 h-3.5", delay: 0.12 },
                      { x: -35, y: -95, color: "bg-[#34A853]", size: "w-3 h-3", delay: 0.28 },
                      { x: 35, y: -95, color: "bg-[#FBBC05]", size: "w-4 h-4", delay: 0.24 },
                      { x: 0, y: 105, color: "bg-[#EA4335]", size: "w-3.5 h-3.5", delay: 0.08 },
                    ].map((dot, index) => (
                      <motion.div
                        key={index}
                        className={`absolute rounded-full ${dot.color} ${dot.size} shadow-sm`}
                        initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                        animate={{ x: dot.x, y: dot.y, scale: [0, 1.2, 0.8, 0], opacity: [0, 1, 1, 0] }}
                        transition={{
                          delay: dot.delay,
                          duration: 1.6,
                          ease: [0.19, 1, 0.22, 1]
                        }}
                      />
                    ))}

                    {/* Central GPay Success Circle */}
                    <motion.div
                      className="relative w-24 h-24 rounded-full bg-gradient-to-tr from-[#0F9D58] to-[#34A853] dark:from-[#137333] dark:to-[#34A853] flex items-center justify-center shadow-[0_12px_40px_rgba(52,168,83,0.35)] dark:shadow-[0_12px_40px_rgba(52,168,83,0.15)] z-10"
                      initial={{ scale: 0, rotate: -15 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 160,
                        damping: 12,
                        delay: 0.05
                      }}
                    >
                      {/* Inner Ring Glow */}
                      <div className="absolute inset-1 rounded-full border border-white/20 animate-pulse" />

                      {/* Animated Drawing Checkmark */}
                      <svg
                        width="44"
                        height="44"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-white drop-shadow-md"
                      >
                        <motion.path
                          d="M20 6L9 17L4 12"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{
                            delay: 0.35,
                            type: "spring",
                            stiffness: 90,
                            damping: 11
                          }}
                        />
                      </svg>
                    </motion.div>
                  </div>

                  {/* Text Details with beautiful cascade */}
                  <motion.h3
                    className="font-display font-bold text-3xl text-rich-black dark:text-white mb-2 uppercase tracking-wide"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45, duration: 0.5, ease: "easeOut" }}
                  >
                    request sent
                  </motion.h3>

                  <motion.p
                    className="text-secondary-gray dark:text-secondary-gray/85 max-w-sm text-sm leading-relaxed mb-8"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.55, duration: 0.5, ease: "easeOut" }}
                  >
                    you valuable request has been sented this will be read by abhinav raj and give you reply
                  </motion.p>

                  <motion.button
                    onClick={() => {
                      setFormData({ name: "", email: "", shootType: "To build a website", message: "", newsletter: true });
                      setFormSubmitted(false);
                    }}
                    className="font-mono text-xs uppercase tracking-widest text-electric-blue hover:text-electric-blue-hover border-b-2 border-electric-blue hover:border-electric-blue-hover pb-0.5 transition-colors focus:outline-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.4 }}
                  >
                    sent another request
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Studio Map & Contacts */}
          <div className="lg:col-span-5 flex flex-col gap-10">
            {/* Custom Interactive Blueprint Map Card */}
            <div className="bg-white dark:bg-rich-black border border-border-gray dark:border-white/10 rounded-2xl p-6 shadow-sm flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <span className="font-mono text-[9px] uppercase tracking-widest text-electric-blue font-bold flex items-center gap-1">
                  <Compass className="w-3 h-3 animate-spin-slow" /> GEOMETRIC RADAR
                </span>
                <span className="font-mono text-[9px] text-secondary-gray">
                  {studios[activeStudio].time}
                </span>
              </div>

              {/* Graphic Blueprint Map Mockup */}
              <div className="aspect-[16/10] bg-light-gray dark:bg-white/[0.02] border border-border-gray dark:border-white/5 rounded-xl relative overflow-hidden flex items-center justify-center p-4">
                {/* Simulated radar target circles */}
                <div className="absolute w-40 h-40 rounded-full border border-electric-blue/10 animate-ping duration-3000" />
                <div className="absolute w-24 h-24 rounded-full border border-electric-blue/20" />
                <div className="absolute w-12 h-12 rounded-full border border-electric-blue/30" />

                {/* Grid coordinates */}
                <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 pointer-events-none opacity-10">
                  {[...Array(24)].map((_, idx) => (
                    <div key={idx} className="border-r border-b border-rich-black dark:border-white" />
                  ))}
                </div>

                {/* Dynamic Location Marker */}
                <motion.div
                  key={activeStudio}
                  className="flex flex-col items-center z-10"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <MapPin className="w-8 h-8 text-electric-blue fill-electric-blue/10 animate-bounce" />
                  <span className="font-mono text-[9px] font-bold text-white bg-rich-black px-2 py-0.5 rounded shadow mt-1">
                    {activeStudio === "la" ? "HOME" : "BERLIN HQ"}
                  </span>
                </motion.div>
              </div>

              {/* Coordinates info - Made clickable for high-fidelity navigation */}
              <a 
                href={studios[activeStudio].mapUrl} 
                target="_blank" 
                rel="noreferrer" 
                className="mt-4 border-t border-border-gray/30 dark:border-white/10 pt-4 space-y-2 block hover:opacity-80 transition-opacity"
              >
                <div className="flex justify-between items-center">
                  <p className="font-mono text-[10px] text-electric-blue uppercase leading-none font-semibold">
                    {studios[activeStudio].coords}
                  </p>
                  <span className="text-[10px] text-electric-blue font-mono">View Map ↗</span>
                </div>
                <p className="text-sm font-semibold text-rich-black dark:text-white">
                  {studios[activeStudio].address}
                </p>
                <p className="text-xs text-secondary-gray">
                  Inquiries: <span className="font-mono font-bold text-rich-black dark:text-white">{studios[activeStudio].phone}</span>
                </p>
              </a>
            </div>

            {/* Direct Contact links & Social Handles */}
            <div className="space-y-4">
              <span className="font-mono text-[10px] uppercase tracking-widest text-secondary-gray font-bold block">
                DIRECT SECURE CONNECTIVITY
              </span>
              <div className="flex flex-wrap gap-4">
                <a
                  href="mailto:abhinav225562@gmail.com"
                  className="flex items-center gap-2 p-3 bg-white dark:bg-rich-black rounded-xl border border-border-gray dark:border-white/10 hover:border-electric-blue transition-colors font-mono text-xs text-rich-black dark:text-white"
                >
                  <Mail className="w-3.5 h-3.5 text-electric-blue" />
                  <span>abhinav225562@gmail.com</span>
                </a>
                <a
                  href="tel:+918075351145"
                  className="flex items-center gap-2 p-3 bg-white dark:bg-rich-black rounded-xl border border-border-gray dark:border-white/10 hover:border-electric-blue transition-colors font-mono text-xs text-rich-black dark:text-white"
                >
                  <Phone className="w-3.5 h-3.5 text-electric-blue" />
                  <span>+91 80753 51145</span>
                </a>
              </div>

              {/* Social links */}
              <div className="space-y-3 pt-4">
                <span className="font-mono text-[10px] uppercase tracking-widest text-secondary-gray font-bold block">
                  SOCIAL PORTALS (PROFILE WIDGETS)
                </span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Instagram Widget */}
                  <a
                    href="https://www.instagram.com/aabhinavrajj/"
                    target="_blank"
                    rel="noreferrer"
                    className="group relative overflow-hidden p-5 bg-white dark:bg-rich-black border border-border-gray dark:border-white/10 rounded-2xl hover:border-pink-500/50 dark:hover:border-pink-500/40 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between"
                  >
                    {/* Gradient highlight on hover */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/5 via-purple-500/0 to-orange-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="relative p-0.5 rounded-full bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600">
                            <div className="p-1.5 bg-white dark:bg-rich-black rounded-full text-rich-black dark:text-white">
                              <Instagram className="w-4 h-4 text-pink-600 dark:text-pink-500" />
                            </div>
                          </div>
                          <div>
                            <h4 className="text-xs font-semibold text-rich-black dark:text-white flex items-center gap-1">
                              Abhinav Raj
                              <span className="inline-block w-3 h-3 bg-blue-500 text-white rounded-full flex items-center justify-center text-[7px]" title="Verified">✓</span>
                            </h4>
                            <p className="font-mono text-[10px] text-secondary-gray">@aabhinavrajj</p>
                          </div>
                        </div>
                        <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 bg-pink-500/10 text-pink-600 dark:text-pink-400 rounded-md font-semibold">
                          Instagram
                        </span>
                      </div>
                      
                      <p className="text-xs text-secondary-gray dark:text-gray-400 line-clamp-2 mb-3">
                        Visual Creator & Developer. Capturing light, metal, industrial aesthetics, and elegant minimalist front-ends.
                      </p>
                    </div>

                    <div className="relative z-10 flex items-center justify-between border-t border-border-gray/30 dark:border-white/5 pt-2.5 mt-1">
                      <span className="font-mono text-[9px] text-secondary-gray group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors uppercase tracking-wider">
                        Visual Grid Portfolio
                      </span>
                      <span className="font-mono text-[10px] text-electric-blue flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                        Explore ↗
                      </span>
                    </div>
                  </a>

                  {/* X (Twitter) Widget */}
                  <a
                    href="https://x.com/Abhinavraj1001"
                    target="_blank"
                    rel="noreferrer"
                    className="group relative overflow-hidden p-5 bg-white dark:bg-rich-black border border-border-gray dark:border-white/10 rounded-2xl hover:border-rich-black/30 dark:hover:border-white/20 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between"
                  >
                    {/* Gradient highlight on hover */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-electric-blue/5 via-blue-500/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-rich-black text-white dark:bg-white dark:text-rich-black rounded-full">
                            <Twitter className="w-4 h-4 text-white dark:text-rich-black" />
                          </div>
                          <div>
                            <h4 className="text-xs font-semibold text-rich-black dark:text-white flex items-center gap-1">
                              Abhinav Raj
                            </h4>
                            <p className="font-mono text-[10px] text-secondary-gray">@Abhinavraj1001</p>
                          </div>
                        </div>
                        <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 bg-rich-black/10 dark:bg-white/10 text-rich-black dark:text-white rounded-md font-semibold">
                          X / Twitter
                        </span>
                      </div>
                      
                      <p className="text-xs text-secondary-gray dark:text-gray-400 line-clamp-2 mb-3">
                        Software Engineer. Crafting lightning-fast web applications, data models, and clean user interfaces.
                      </p>
                    </div>

                    <div className="relative z-10 flex items-center justify-between border-t border-border-gray/30 dark:border-white/5 pt-2.5 mt-1">
                      <span className="font-mono text-[9px] text-secondary-gray group-hover:text-rich-black dark:group-hover:text-white transition-colors uppercase tracking-wider">
                        Tech Logs & Updates
                      </span>
                      <span className="font-mono text-[10px] text-electric-blue flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                        Follow ↗
                      </span>
                    </div>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
