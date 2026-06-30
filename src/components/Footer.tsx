import React, { useState, useRef, useEffect } from "react";
import { ArrowUp, Sparkles, Play, Pause, Music, Volume2, RotateCcw, X, Disc, Calendar, Gift, ExternalLink, CreditCard } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FooterProps {
  onOpenAdmin?: () => void;
}

export default function Footer({ onOpenAdmin }: FooterProps = {}) {
  const [clickCount, setClickCount] = useState(0);
  const [showPlayer, setShowPlayer] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [progress, setProgress] = useState(0);
  const [toastMessage, setToastMessage] = useState("");

  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerIdRef = useRef<number | null>(null);
  const stepRef = useRef<number>(0);
  const mainGainRef = useRef<GainNode | null>(null);
  
  // Real Audio Streaming elements for Sabrina Carpenter's Espresso
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const songUrl = "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/99/da/ff/99daffce-cdde-59c6-5ae0-7f922ce411a8/mzaf_5621292401829922816.plus.aac.p.m4a";

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  // Birthday Countdown & Gifting State Logic
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const target = new Date("2026-09-17T00:00:00").getTime();
    const updateCountdown = () => {
      const now = new Date().getTime();
      const diff = target - now;
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);
        setTimeLeft({ days: d, hours: h, minutes: m, seconds: s });
      }
    };
    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyNumber = () => {
    navigator.clipboard.writeText("8075351145");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // Web Audio API Synthesis Engine & Real Audio Player for "Espresso"
  const startAudio = () => {
    // 1. Play real audio track
    if (!audioRef.current) {
      audioRef.current = new Audio(songUrl);
      audioRef.current.loop = true;
      audioRef.current.volume = volume;
      
      // Sync real playback progress to UI
      audioRef.current.addEventListener("timeupdate", () => {
        if (audioRef.current && audioRef.current.duration) {
          const pct = (audioRef.current.currentTime / audioRef.current.duration) * 100;
          setProgress(pct);
        }
      });
    } else {
      audioRef.current.volume = volume;
    }

    audioRef.current.play().catch(err => {
      console.warn("Real audio playback failed, falling back to synthesis:", err);
    });

    // 2. Play synthesis loop in background for extra aesthetic depth
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const tempo = 120;
      const stepDuration = 60 / tempo / 4; // 16th note timing (0.125s)
      let nextNoteTime = ctx.currentTime;

      // Master gain node
      const mainGain = ctx.createGain();
      mainGain.gain.setValueAtTime(volume * 0.4, ctx.currentTime); // keep synthesis background level subtle
      mainGain.connect(ctx.destination);
      mainGainRef.current = mainGain;

      const playStep = () => {
        const step = stepRef.current;
        const time = nextNoteTime;

        // --- 1. KICK DRUM (Every Quarter Note) ---
        if (step % 4 === 0) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(mainGain);

          osc.frequency.setValueAtTime(150, time);
          osc.frequency.exponentialRampToValueAtTime(0.01, time + 0.1);

          gain.gain.setValueAtTime(0.6, time);
          gain.gain.exponentialRampToValueAtTime(0.01, time + 0.12);

          osc.start(time);
          osc.stop(time + 0.13);
        }

        // --- 2. SNARE DRUM (Backbeat: steps 4, 12) ---
        if (step % 8 === 4) {
          const bufferSize = ctx.sampleRate * 0.15;
          const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
          const data = buffer.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
          }

          const noise = ctx.createBufferSource();
          noise.buffer = buffer;

          const filter = ctx.createBiquadFilter();
          filter.type = "highpass";
          filter.frequency.setValueAtTime(1200, time);

          const gain = ctx.createGain();
          gain.gain.setValueAtTime(0.25, time);
          gain.gain.exponentialRampToValueAtTime(0.01, time + 0.12);

          noise.connect(filter);
          filter.connect(gain);
          gain.connect(mainGain);

          noise.start(time);
          noise.stop(time + 0.13);
        }

        // --- 3. HI-HAT (Off-beats: steps 2, 6, 10, 14) ---
        if (step % 4 === 2) {
          const bufferSize = ctx.sampleRate * 0.03;
          const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
          const data = buffer.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
          }

          const noise = ctx.createBufferSource();
          noise.buffer = buffer;

          const filter = ctx.createBiquadFilter();
          filter.type = "highpass";
          filter.frequency.setValueAtTime(8000, time);

          const gain = ctx.createGain();
          gain.gain.setValueAtTime(0.12, time);
          gain.gain.exponentialRampToValueAtTime(0.01, time + 0.03);

          noise.connect(filter);
          filter.connect(gain);
          gain.connect(mainGain);

          noise.start(time);
          noise.stop(time + 0.04);
        }

        // --- 4. GROOVY SYNTH BASS (G2 -> C3 -> A2 -> D3) ---
        const bassNotes = [
          98.00, 98.00, 98.00, 98.00,    // G2 (steps 0-3)
          130.81, 130.81, 130.81, 130.81, // C3 (steps 4-7)
          110.00, 110.00, 110.00, 110.00, // A2 (steps 8-11)
          146.83, 146.83, 146.83, 146.83  // D3 (steps 12-15)
        ];

        const bassActiveSteps = [0, 2, 3, 5, 6, 8, 10, 11, 13, 14];
        if (bassActiveSteps.includes(step)) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const filter = ctx.createBiquadFilter();

          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(bassNotes[step], time);

          filter.type = "lowpass";
          filter.frequency.setValueAtTime(280, time);
          filter.frequency.exponentialRampToValueAtTime(90, time + 0.2);

          gain.gain.setValueAtTime(0.2, time);
          gain.gain.exponentialRampToValueAtTime(0.01, time + 0.22);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(mainGain);

          osc.start(time);
          osc.stop(time + 0.23);
        }

        // --- 5. ESPRESSO HOOK MELODY ---
        const melodyNotes: { [key: number]: number } = {
          0: 493.88, // B4
          2: 440.00, // A4
          3: 392.00, // G4
          5: 392.00, // G4
          6: 440.00, // A4
          8: 493.88, // B4
          10: 440.00, // A4
          11: 392.00, // G4
          13: 392.00, // G4
          14: 493.88, // B4
        };

        if (melodyNotes[step] !== undefined) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const delay = ctx.createDelay();
          const feedback = ctx.createGain();

          osc.type = "triangle";
          osc.frequency.setValueAtTime(melodyNotes[step], time);

          gain.gain.setValueAtTime(0.08, time);
          gain.gain.exponentialRampToValueAtTime(0.01, time + 0.3);

          // Retro space echo delay
          delay.delayTime.value = 0.15;
          feedback.gain.value = 0.25;

          osc.connect(gain);
          gain.connect(mainGain);

          gain.connect(delay);
          delay.connect(feedback);
          feedback.connect(delay);
          delay.connect(mainGain);

          osc.start(time);
          osc.stop(time + 0.35);
        }

        stepRef.current = (step + 1) % 16;
      };

      const schedule = () => {
        while (nextNoteTime < ctx.currentTime + 0.1) {
          playStep();
          nextNoteTime += stepDuration;
        }
        timerIdRef.current = window.setTimeout(schedule, 25);
      };

      schedule();
    } catch (err) {
      console.error("Audio Synthesis Failed:", err);
    }
  };

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (timerIdRef.current) {
      clearTimeout(timerIdRef.current);
      timerIdRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().then(() => {
        audioCtxRef.current = null;
        mainGainRef.current = null;
      });
    }
  };

  const handlePlayToggle = () => {
    if (isPlaying) {
      stopAudio();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      startAudio();
    }
  };

  const handleReset = () => {
    stopAudio();
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
    }
    stepRef.current = 0;
    setProgress(0);
    if (isPlaying) {
      startAudio();
    }
  };

  const handleLogoClick = () => {
    const nextCount = clickCount + 1;
    setClickCount(nextCount);

    if (nextCount === 1) {
      setToastMessage("🎸 3 clicks left for sweet espresso vibes...");
    } else if (nextCount === 2) {
      setToastMessage("☕ 2 clicks left! Brewing...");
    } else if (nextCount === 3) {
      setToastMessage("✨ Just 1 more click!");
    } else if (nextCount >= 4) {
      setToastMessage("🎵 Espresso Single Active!");
      setShowPlayer(true);
      setIsPlaying(true);
      setTimeout(() => startAudio(), 100);
      setClickCount(0);
    }

    setTimeout(() => {
      setToastMessage("");
    }, 2500);
  };

  const handleClosePlayer = () => {
    stopAudio();
    setIsPlaying(false);
    setShowPlayer(false);
    setProgress(0);
  };

  // Keep volume gain nodes synced dynamically on adjust
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (audioRef.current) {
      audioRef.current.volume = val;
    }
    if (mainGainRef.current && audioCtxRef.current) {
      mainGainRef.current.gain.setValueAtTime(val * 0.4, audioCtxRef.current.currentTime);
    }
  };

  // Cleanup audio context on unmount
  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, []);

  return (
    <footer className="relative bg-rich-black text-white pt-24 pb-12 overflow-hidden border-t border-white/5">
      {/* Decorative Blueprint Lines */}
      <div className="absolute inset-0 grid grid-cols-4 md:grid-cols-12 gap-0 pointer-events-none opacity-5">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="border-r border-white h-full" />
        ))}
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Contact and address header rows */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pb-16 border-b border-white/10 items-start">
          
          {/* Direct inquiries */}
          <div className="flex flex-col">
            <span className="font-mono text-xs uppercase tracking-widest text-electric-blue flex items-center gap-1.5 font-bold mb-4">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" /> START THE CAMPAIGN
            </span>
            <div className="space-y-2">
              <a
                href="mailto:abhinav225562@gmail.com"
                className="block font-display font-bold text-3xl md:text-4xl tracking-tight hover:text-electric-blue transition-colors uppercase -ml-[23px] mt-0"
              >
                abhinav225562@gmail.com
              </a>
              <a
                href="tel:+918075351145"
                className="block font-display font-semibold text-2xl md:text-3xl text-secondary-gray hover:text-white transition-colors"
              >
                +91 80753 51145
              </a>
            </div>
          </div>

          {/* Location / HQ Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 font-mono text-xs text-secondary-gray leading-relaxed uppercase">
            <div className="flex flex-col">
              <p className="font-bold text-white mb-4 tracking-widest">PALAKKAD HOME / STUDIO</p>
              <div className="space-y-1">
                <p>Palakkad</p>
                <p>Kerala, India</p>
                <p className="mt-2 text-[10px] text-electric-blue">LAT: 10.7267° N • LON: 76.5588° E</p>
              </div>
            </div>
            <div className="flex flex-col">
              <p className="font-bold text-white mb-4 tracking-widest">ONLINE RADAR</p>
              <div className="space-y-1">
                <p>Available for Worldwide</p>
                <p>Remote Projects & Consultations</p>
                <p className="mt-2 text-[10px] text-electric-blue">ZONE: GMT+5:30 (IST)</p>
              </div>
            </div>
          </div>

        </div>

        {/* Lower footer row with Birthday, Gifting & Payment Widget */}
        <div className="flex flex-col gap-10 pt-12 pb-16 border-t border-white/10">
          
          {/* THE WIDGET */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left: Birthday Countdown Panel */}
            <div className="lg:col-span-7 bg-white/[0.02] border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group hover:border-electric-blue/40 hover:bg-white/[0.04] transition-all duration-300">
              {/* Radial subtle grid glow */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,149,255,0.08),transparent_50%)] pointer-events-none" />
              
              <div className="relative z-10 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 bg-electric-blue/10 text-electric-blue rounded-lg">
                    <Calendar className="w-4 h-4" />
                  </span>
                  <p className="font-mono text-[10px] tracking-widest text-electric-blue uppercase font-bold">
                    Next Celestial Event / Birthday
                  </p>
                </div>
                
                <h3 className="font-display font-extrabold text-2xl md:text-3xl text-white tracking-tight uppercase">
                  September 17, 2026
                </h3>
                
                <p className="font-sans text-xs text-secondary-gray leading-relaxed max-w-md">
                  Count down with the stars. Mark your calendar to toast Abhinav Raj on his special day.
                </p>
              </div>

              {/* Live Ticker Clock */}
              <div className="grid grid-cols-4 gap-2 md:gap-4 pt-6 relative z-10">
                <div className="bg-white/5 border border-white/5 rounded-xl p-3 text-center group-hover:border-white/10 transition-colors">
                  <div className="font-display font-extrabold text-xl md:text-3xl text-white tracking-tight font-mono">
                    {String(timeLeft.days).padStart(2, '0')}
                  </div>
                  <div className="font-mono text-[9px] text-secondary-gray uppercase tracking-wider mt-1">Days</div>
                </div>
                <div className="bg-white/5 border border-white/5 rounded-xl p-3 text-center group-hover:border-white/10 transition-colors">
                  <div className="font-display font-extrabold text-xl md:text-3xl text-white tracking-tight font-mono">
                    {String(timeLeft.hours).padStart(2, '0')}
                  </div>
                  <div className="font-mono text-[9px] text-secondary-gray uppercase tracking-wider mt-1">Hours</div>
                </div>
                <div className="bg-white/5 border border-white/5 rounded-xl p-3 text-center group-hover:border-white/10 transition-colors">
                  <div className="font-display font-extrabold text-xl md:text-3xl text-white tracking-tight font-mono">
                    {String(timeLeft.minutes).padStart(2, '0')}
                  </div>
                  <div className="font-mono text-[9px] text-secondary-gray uppercase tracking-wider mt-1">Mins</div>
                </div>
                <div className="bg-white/5 border border-white/5 rounded-xl p-3 text-center group-hover:border-white/10 transition-colors">
                  <div className="font-display font-extrabold text-xl md:text-3xl text-electric-blue tracking-tight font-mono animate-pulse">
                    {String(timeLeft.seconds).padStart(2, '0')}
                  </div>
                  <div className="font-mono text-[9px] text-secondary-gray uppercase tracking-wider mt-1">Secs</div>
                </div>
              </div>
            </div>

            {/* Right: Patronage / Gifting Actions Panel */}
            <div className="lg:col-span-5 bg-white/[0.02] border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group hover:border-pink-500/30 hover:bg-white/[0.04] transition-all duration-300">
              {/* Radial subtle grid glow */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(236,72,153,0.06),transparent_50%)] pointer-events-none" />

              <div className="relative z-10 space-y-4 mb-6">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 bg-pink-500/10 text-pink-400 rounded-lg">
                    <Gift className="w-4 h-4" />
                  </span>
                  <p className="font-mono text-[10px] tracking-widest text-pink-400 uppercase font-bold">
                    PATRONAGE & CELEBRATION
                  </p>
                </div>
                
                <h3 className="font-display font-extrabold text-xl md:text-2xl text-white tracking-tight uppercase">
                  Toast the Creator
                </h3>
                
                <p className="font-sans text-xs text-secondary-gray leading-relaxed">
                  Support Abhinav Raj by purchasing his curated hair-care routine or sending a direct token of appreciation.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 relative z-10">
                {/* Gift Button */}
                <a
                  href="https://moxiebeauty.in/products/the-moxie-curly-travel-routine"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-between gap-3 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-mono text-xs uppercase tracking-wider font-bold py-3.5 px-5 rounded-xl transition-all duration-300 shadow-lg shadow-pink-900/20 active:scale-[0.98] group/btn"
                >
                  <span className="flex items-center gap-2">
                    <Gift className="w-4 h-4 animate-bounce" />
                    Buy gifts for Abhinav Raj
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-0.5 transition-transform" />
                </a>

                {/* Pay Him Button */}
                <button
                  onClick={handleCopyNumber}
                  className="w-full flex items-center justify-between gap-3 bg-white/5 border border-white/10 hover:border-white/20 text-white font-mono text-xs uppercase tracking-wider font-semibold py-3.5 px-5 rounded-xl transition-all duration-300 active:scale-[0.98] relative overflow-hidden group/pay"
                >
                  <span className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-electric-blue" />
                    {copied ? (
                      <span className="text-emerald-400">Number Copied!</span>
                    ) : (
                      <span>Pay Him: +91 80753 51145</span>
                    )}
                  </span>
                  <span className="font-mono text-[9px] bg-electric-blue/10 text-electric-blue px-2 py-0.5 rounded border border-electric-blue/20 group-hover/pay:bg-electric-blue/20 transition-all">
                    {copied ? "SUCCESS" : "COPY & PAY"}
                  </span>
                </button>
              </div>
            </div>

          </div>

          {/* Socials and Scroll to Top Row */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pt-4">
            <div className="flex flex-wrap gap-8 font-mono text-xs text-secondary-gray uppercase">
              <a href="https://www.instagram.com/aabhinavrajj/" target="_blank" rel="noreferrer" className="hover:text-electric-blue transition-colors">INSTAGRAM</a>
              <a href="https://x.com/Abhinavraj1001" target="_blank" rel="noreferrer" className="hover:text-electric-blue transition-colors">X / TWITTER</a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-electric-blue transition-colors">LINKEDIN</a>
            </div>

            {/* Scroll back to top */}
            <button
              onClick={handleScrollToTop}
              className="group flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-white hover:text-electric-blue transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <div className="p-3 border border-white/10 group-hover:border-electric-blue rounded-full flex items-center justify-center transition-all bg-white/5">
                <ArrowUp className="w-4 h-4 text-electric-blue group-hover:-translate-y-1.5 transition-transform" />
              </div>
            </button>
          </div>

        </div>

        {/* Easter Egg Click Toast Messages */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-center font-mono text-[11px] text-electric-blue mb-4 uppercase tracking-wider font-semibold"
            >
              {toastMessage}
            </motion.div>
          )}
        </AnimatePresence>

        {/* CONDITIONAL RENDER: TYPOGRAPHY HEADER vs MUSIC WIDGET */}
        <div className="relative border-t border-white/5 pt-6 select-none overflow-hidden min-h-[140px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {!showPlayer ? (
              <motion.div
                key="massive-logo"
                initial={{ opacity: 0, filter: "blur(4px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, filter: "blur(4px)" }}
                className="w-full"
              >
                <h1 
                  onClick={handleLogoClick}
                  className="font-display font-extrabold text-[10vw] leading-none text-white tracking-tighter text-center uppercase cursor-pointer hover:text-electric-blue transition-colors duration-300 active:scale-[0.99] select-none"
                  title="Click 4 times to brew espresso!"
                >
                  ABHINAV RAJ<span className="text-electric-blue text-2xl md:text-4xl lg:text-5xl">®</span>
                </h1>
              </motion.div>
            ) : (
              <motion.div
                key="music-widget"
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="w-full max-w-xl mx-auto bg-white/5 dark:bg-rich-black/40 border border-white/10 rounded-2xl p-5 md:p-6 backdrop-blur-md shadow-2xl relative flex flex-col sm:flex-row items-center gap-6"
              >
                {/* Close Button */}
                <button
                  onClick={handleClosePlayer}
                  className="absolute top-3 right-3 text-secondary-gray hover:text-white hover:rotate-90 transition-all p-1.5 rounded-full bg-white/5 border border-white/5 hover:border-white/10"
                  aria-label="Close Player"
                >
                  <X className="w-3.5 h-3.5" />
                </button>

                {/* Spinning Vinyl Record Player */}
                <div className="relative flex-shrink-0 group/vinyl cursor-pointer">
                  <div 
                    onClick={handlePlayToggle}
                    className={`w-28 h-28 rounded-full bg-neutral-900 border-4 border-neutral-800 flex items-center justify-center relative shadow-2xl overflow-hidden transition-transform active:scale-95 duration-500 ${
                      isPlaying ? "animate-spin [animation-duration:10s]" : ""
                    }`}
                  >
                    {/* Vinyl grooves styling */}
                    <div className="absolute inset-0 border-8 border-transparent rounded-full opacity-30 mix-blend-overlay border-t-white border-b-white" />
                    <div className="absolute inset-2 border border-neutral-700/60 rounded-full" />
                    <div className="absolute inset-4 border border-neutral-700/60 rounded-full" />
                    <div className="absolute inset-6 border border-neutral-700/60 rounded-full" />
                    
                    {/* Inner Label / Album Art Cover */}
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-neutral-800 border-2 border-neutral-950 flex items-center justify-center relative z-10">
                      <img
                        src="https://upload.wikimedia.org/wikipedia/en/a/a5/Sabrina_Carpenter_-_Espresso.png"
                        alt="Sabrina Carpenter Espresso Cover Art"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          // Fail-safe gradient design if wikipedia restricts loading
                          (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=120&auto=format&fit=crop";
                        }}
                      />
                      {/* Spin hole */}
                      <div className="absolute w-2 h-2 rounded-full bg-neutral-900 border border-neutral-700" />
                    </div>
                  </div>

                  {/* Aesthetic Tonearm needle overlays */}
                  <div className={`absolute top-0 right-0 w-8 h-12 origin-top-right transition-transform duration-500 pointer-events-none ${
                    isPlaying ? "rotate-[12deg]" : "rotate-0"
                  }`}>
                    <svg viewBox="0 0 40 60" className="w-full h-full fill-none stroke-neutral-400 stroke-2">
                      <path d="M 35 10 Q 25 15 20 25 L 20 45 L 14 48" />
                      <rect x="10" y="45" width="8" height="6" fill="#666" rx="1" />
                    </svg>
                  </div>
                </div>

                {/* Song Meta, Controls and Seek Info */}
                <div className="flex-1 w-full space-y-3">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-electric-blue font-bold flex items-center gap-1">
                        <Music className="w-3 h-3 animate-pulse" /> NOW STREAMING
                      </span>
                      <span className="font-mono text-[9px] text-secondary-gray">120 BPM</span>
                    </div>
                    <h3 className="font-display font-extrabold text-xl tracking-tight text-white uppercase mt-0.5">
                      ESPRESSO
                    </h3>
                    <p className="text-xs text-secondary-gray leading-none">
                      Sabrina Carpenter
                    </p>
                  </div>

                  {/* Simple Simulated Seek Bar */}
                  <div className="space-y-1">
                    <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden relative">
                      <div 
                        className="h-full bg-gradient-to-r from-electric-blue via-pink-500 to-purple-600 rounded-full transition-all duration-1000 ease-linear"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <div className="flex justify-between items-center text-[9px] font-mono text-secondary-gray">
                      <span>0:{Math.floor((progress * 30) / 100).toString().padStart(2, "0")}</span>
                      <span>0:30</span>
                    </div>
                  </div>

                  {/* Player Controls */}
                  <div className="flex items-center justify-between gap-4 pt-1">
                    <div className="flex items-center gap-3">
                      {/* Play / Pause */}
                      <button
                        onClick={handlePlayToggle}
                        className="p-2.5 bg-electric-blue text-white rounded-full hover:scale-105 active:scale-95 transition-transform flex items-center justify-center shadow-lg"
                        title={isPlaying ? "Pause" : "Play"}
                      >
                        {isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white translate-x-0.5" />}
                      </button>

                      {/* Reset track */}
                      <button
                        onClick={handleReset}
                        className="p-2 bg-white/5 border border-white/5 hover:border-white/10 hover:text-white text-secondary-gray rounded-full transition-all flex items-center justify-center"
                        title="Reset Track"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Animated Visualizer Bars */}
                    <div className="flex gap-0.5 h-6 items-end">
                      {[...Array(10)].map((_, i) => (
                        <motion.div
                          key={i}
                          animate={isPlaying ? {
                            height: [
                              "4px",
                              `${Math.floor(Math.random() * 20) + 8}px`,
                              "4px"
                            ]
                          } : { height: "4px" }}
                          transition={{
                            repeat: Infinity,
                            duration: 0.4 + (i * 0.08),
                            ease: "easeInOut"
                          }}
                          className="w-1 bg-electric-blue rounded-full"
                        />
                      ))}
                    </div>

                    {/* Volume Bar */}
                    <div className="flex items-center gap-1.5 group/vol">
                      <Volume2 className="w-3.5 h-3.5 text-secondary-gray group-hover/vol:text-white transition-colors" />
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.05"
                        value={volume}
                        onChange={handleVolumeChange}
                        className="w-16 h-1 accent-electric-blue bg-white/10 rounded-full appearance-none cursor-pointer"
                        title={`Volume: ${Math.round(volume * 100)}%`}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sub copyright block */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-center sm:text-left gap-4 pt-8 text-[11px] font-mono text-secondary-gray uppercase tracking-wider">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
            <span>© {currentYear} Abhinav Raj Studio. All Rights Secured.</span>
            {onOpenAdmin && (
              <>
                <span className="text-white/20 select-none">•</span>
                <button
                  onClick={onOpenAdmin}
                  className="hover:text-electric-blue text-secondary-gray transition-colors cursor-pointer font-bold uppercase focus:outline-none"
                >
                  Admin Portal
                </button>
              </>
            )}
          </div>
          <p>
            Curated by <span className="text-white font-bold">OBYS</span> Campaign Guild
          </p>
        </div>

      </div>
    </footer>
  );
}

