'use client';
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [showLogo, setShowLogo] = useState(false);
  const [showText, setShowText] = useState(false);
  const [showTagline, setShowTagline] = useState(false);

  useEffect(() => {
    // Stage-based animation timings
    const timer1 = setTimeout(() => setShowLogo(true), 400);
    const timer2 = setTimeout(() => setShowText(true), 1100);
    const timer3 = setTimeout(() => setShowTagline(true), 1800);
    const timer4 = setTimeout(() => {
      onComplete();
    }, 3200); // Overall splash duration

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black overflow-hidden select-none">
      {/* Immersive Islamic Geometric Background with custom low-opacity arabesque overlay */}
      <div className="absolute inset-0 bg-cover bg-center opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600')" }} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.06),transparent_80%)]" />

      {/* Decorative Ornate Frame Borders */}
      <div className="absolute inset-6 border border-gold-400/5 rounded-2xl pointer-events-none" />
      <div className="absolute inset-8 border border-gold-400/10 rounded-2xl pointer-events-none" />
      <div className="absolute top-10 left-10 w-6 h-6 border-t border-l border-gold-400/30 rounded-tl-md" />
      <div className="absolute top-10 right-10 w-6 h-6 border-t border-r border-gold-400/30 rounded-tr-md" />
      <div className="absolute bottom-10 left-10 w-6 h-6 border-b border-l border-gold-400/30 rounded-bl-md" />
      <div className="absolute bottom-10 right-10 w-6 h-6 border-b border-r border-gold-400/30 rounded-br-md" />

      {/* Main Animated Branding Content */}
      <div className="flex flex-col items-center text-center max-w-md px-6 relative z-10">
        
        {/* Animated Islamic Mandala/Logo */}
        <AnimatePresence>
          {showLogo && (
            <motion.div
              initial={{ opacity: 0, scale: 0.6, rotate: -45 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotate: 45 }}
              transition={{ 
                duration: 1.2, 
                type: "spring",
                bounce: 0.2
              }}
              className="relative w-28 h-28 flex items-center justify-center mb-8"
            >
              {/* Spinning geometric circles */}
              <div className="absolute inset-0 rounded-full border border-dashed border-gold-400/20 animate-[spin_40s_linear_infinite]" />
              <div className="absolute inset-2 rounded-full border border-gold-400/10 animate-[spin_20s_linear_infinite_reverse]" />
              
              {/* Outer 8-Pointed Islamic Star (Overlayed SVG) */}
              <svg viewBox="0 0 100 100" className="w-full h-full text-gold-400 fill-none stroke-current stroke-[1.2]">
                {/* Square 1 */}
                <rect x="20" y="20" width="60" height="60" rx="1" transform="rotate(0 50 50)" className="opacity-30" />
                {/* Square 2 rotated 45deg to form 8-point star */}
                <rect x="20" y="20" width="60" height="60" rx="1" transform="rotate(45 50 50)" className="opacity-60" />
                {/* Intersecting star lines */}
                <path d="M 50 10 L 50 90 M 10 50 L 90 50 M 21.7 21.7 L 78.3 78.3 M 21.7 78.3 L 78.3 21.7" className="opacity-25" strokeDasharray="3,3" />
                {/* Inner beautiful geometric flower */}
                <circle cx="50" cy="50" r="14" className="stroke-gold-400/40" />
                <path d="M 50 36 C 45 42, 45 48, 50 50 C 55 48, 55 42, 50 36 Z" fill="url(#gold-glow)" />
                <path d="M 50 64 C 45 58, 45 52, 50 50 C 55 52, 55 58, 50 64 Z" fill="url(#gold-glow)" />
                <path d="M 36 50 C 42 45, 48 45, 50 50 C 48 55, 42 55, 36 50 Z" fill="url(#gold-glow)" />
                <path d="M 64 50 C 58 45, 52 45, 50 50 C 52 55, 58 55, 64 50 Z" fill="url(#gold-glow)" />
                
                <defs>
                  <linearGradient id="gold-glow" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f4eabe" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#d4af37" stopOpacity="0.8" />
                  </linearGradient>
                </defs>
              </svg>
              
              {/* Inner Glow Center */}
              <div className="absolute h-4 w-4 rounded-full bg-gradient-to-br from-gold-300 to-amber-500 shadow-lg shadow-gold-500/50 animate-pulse" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Animated Brand Name "سُبْحَتُك" */}
        <AnimatePresence>
          {showText && (
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="font-amiri text-5xl font-bold tracking-widest text-gradient bg-clip-text text-transparent bg-gradient-to-r from-gold-200 via-gold-400 to-amber-200 mb-4"
            >
              سُبْحَتُك
            </motion.h1>
          )}
        </AnimatePresence>

        {/* Subtitle / Tagline */}
        <AnimatePresence>
          {showTagline && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center"
            >
              <p className="font-amiri text-base text-neutral-400 tracking-wider mb-2">
                سُبْحَتُك الفَاخِرَة
              </p>
              <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-gold-400/40 to-transparent" />
              <p className="font-jakarta text-[10px] tracking-[0.25em] text-gold-400/40 uppercase mt-2">
                SUBHATUK PREMIUM TASBIH
              </p>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Loading bottom bar indicator */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-32 h-[1px] bg-neutral-900 overflow-hidden rounded-full">
        <motion.div 
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ duration: 2.2, ease: "easeInOut", repeat: 0 }}
          className="w-full h-full bg-gradient-to-r from-transparent via-gold-400 to-transparent"
        />
      </div>
    </div>
  );
}
