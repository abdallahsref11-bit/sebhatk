'use client';
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DHIKR_LIST, type Dhikr } from '@/src/data';
import { Card } from '@/components/ui/card';
import { Volume2, VolumeX, RotateCcw, Award, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';

interface DhikrCounterProps {
  lang: 'ar' | 'en';
}

export default function DhikrCounter({ lang }: DhikrCounterProps) {
  const isAr = lang === 'ar';
  
  const [selectedDhikr, setSelectedDhikr] = useState<Dhikr>(DHIKR_LIST[0]);
  const [count, setCount] = useState<number>(0);
  const [rounds, setRounds] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [showRoundsCelebration, setShowRoundsCelebration] = useState<boolean>(false);
  
  const counterBtnRef = useRef<HTMLButtonElement>(null);

  // Play synthesized wooden/metallic click sound via Web Audio API
  const playSynthesizedClick = () => {
    if (!soundEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      // Beautiful soft prayer bead drop sound
      osc.type = 'sine';
      osc.frequency.setValueAtTime(650, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.12);
      
      gainNode.gain.setValueAtTime(0.12, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.13);
    } catch (e) {
      console.warn("AudioContext failed or blocked by browser gesture", e);
    }
  };

  // Play synthesized bell celebration sound on round completion
  const playCelebrationSound = () => {
    if (!soundEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      
      // Multi-tonal soft chime
      const tones = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      tones.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();
        
        osc.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + index * 0.05);
        
        gainNode.gain.setValueAtTime(0.08, ctx.currentTime + index * 0.05);
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4 + index * 0.05);
        
        osc.start(ctx.currentTime + index * 0.05);
        osc.stop(ctx.currentTime + 0.5 + index * 0.05);
      });
    } catch (e) {
      // Ignored
    }
  };

  // Handle Incrementation
  const handleIncrement = (e?: React.MouseEvent<HTMLButtonElement>) => {
    playSynthesizedClick();
    
    // Create ripple in clicking button
    if (e && counterBtnRef.current) {
      const btn = counterBtnRef.current;
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const ripple = document.createElement('span');
      ripple.className = 'ripple-effect';
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    }

    setCount((prev) => {
      const next = prev + 1;
      if (next === 33) {
        setRounds((r) => r + 1);
        setShowRoundsCelebration(true);
        playCelebrationSound();
        setTimeout(() => setShowRoundsCelebration(false), 2000);
        return 0; // reset to 0 after completing a round of 33
      }
      return next;
    });
  };

  // Listen to keyboard spacebar press for accessibility
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code === 'Space') {
        event.preventDefault(); // prevent scrolling the page
        handleIncrement();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [soundEnabled]);

  const handleReset = () => {
    if (window.confirm(isAr ? "هل تريد تصفير العداد والقرية الحالية؟" : "Are you sure you want to reset your current session?")) {
      setCount(0);
      setRounds(0);
    }
  };

  // Calculate percentage of 33
  const percentageOf33 = (count / 33) * 100;
  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentageOf33 / 100) * circumference;

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-black">
      {/* Decorative stars and lights */}
      <div className="absolute top-1/10 left-1/10 h-72 w-72 bg-emerald-950/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/10 right-1/10 h-80 w-80 bg-amber-950/5 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-4xl relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold mb-3 block font-jakarta">
            {isAr ? 'الرّوضة الرّوحانية المفتوحة' : 'Sacred Interactive Haven'}
          </span>
          <h2 className={`text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4 ${isAr ? 'font-amiri font-bold text-4xl' : 'font-cinzel'}`}>
            {isAr ? 'المسبحة الإلكترونية الفاخرة' : 'Digital Tasbih & Dhikr Tracker'}
          </h2>
          <p className={`text-neutral-400 text-xs sm:text-sm ${isAr ? 'font-amiri text-lg font-medium' : 'font-jakarta'}`}>
            {isAr ? (
              'اختر الذكر السامي وقم بالضغط على المسبحة الدائرية أو اضغط على (زر المسافة Spacebar) في لوحة المفاتيح للتسبيح.'
            ) : (
              'Choose a sacred remembrance, then tap the medallion or press the SPACEBAR on your keyboard to count.'
            )}
          </p>
        </div>

        {/* Multi-Dhikr selection tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {DHIKR_LIST.map((dhikr) => {
            const isSelected = selectedDhikr.id === dhikr.id;
            return (
              <button
                key={dhikr.id}
                onClick={() => {
                  setSelectedDhikr(dhikr);
                  setCount(0); // Optional: reset count when switching dhikr
                }}
                className={`relative px-5 py-3 rounded-2xl border text-center transition-all duration-300 cursor-pointer ${
                  isSelected 
                    ? 'border-gold-500 bg-gold-950/20 shadow-[0_0_15px_rgba(212,175,55,0.06)]' 
                    : 'border-neutral-900 bg-neutral-950/40 hover:border-neutral-800 text-neutral-400'
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="activeDhikrBg"
                    className="absolute inset-0 rounded-2xl border border-gold-400/20 bg-gradient-to-br from-emerald-950/10 to-amber-950/10"
                    transition={{ duration: 0.3 }}
                  />
                )}
                <div className="relative z-10">
                  <div className="font-amiri text-lg font-black text-amber-100">{dhikr.arabic}</div>
                  <div className="text-[10px] tracking-wider font-jakarta text-neutral-400 mt-1 uppercase">{dhikr.english}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Counter Display and Controls Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Quick info or meaning of selected Dhikr */}
          <div className="md:col-span-4 space-y-6">
            <Card className="p-6 border-neutral-900 bg-neutral-950/40 backdrop-blur-md">
              <h4 className="text-xs uppercase tracking-widest text-gold-400/80 font-bold mb-3 font-jakarta">
                {isAr ? 'دلالة الذكر ومعناه' : 'Meaning & Virtue'}
              </h4>
              <p className={`text-white leading-relaxed ${isAr ? 'font-amiri text-lg font-semibold' : 'font-playfair font-semibold text-md'}`}>
                "{isAr ? selectedDhikr.arabic : selectedDhikr.english}"
              </p>
              <p className={`mt-3 text-neutral-400 text-xs leading-relaxed ${isAr ? 'font-amiri text-base' : 'font-jakarta'}`}>
                {isAr ? selectedDhikr.meaningAr : selectedDhikr.meaningEn}
              </p>
            </Card>

            <Card className="p-6 border-neutral-900 bg-neutral-950/40 backdrop-blur-md space-y-4">
              <div className={`flex justify-between items-center ${isAr ? 'flex-row-reverse' : ''}`}>
                <span className="text-xs text-neutral-400 font-jakarta">{isAr ? 'صوت النقرة' : 'Click sound'}</span>
                <button
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  className={`p-2 rounded-xl transition-all duration-300 cursor-pointer ${
                    soundEnabled ? 'bg-gold-500/10 text-gold-400' : 'bg-neutral-900 text-neutral-500'
                  }`}
                >
                  {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                </button>
              </div>

              <div className={`flex justify-between items-center ${isAr ? 'flex-row-reverse' : ''}`}>
                <span className="text-xs text-neutral-400 font-jakarta">{isAr ? 'تصفير المسبحة' : 'Reset Counter'}</span>
                <button
                  onClick={handleReset}
                  className="p-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white transition-all duration-300 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>
            </Card>
          </div>

          {/* Core Interactive Circular Medallion (Center counter) */}
          <div className="md:col-span-8 flex flex-col items-center">
            
            {/* Rounds Complete banner */}
            <div className="h-10 mb-2">
              <AnimatePresence>
                {showRoundsCelebration && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex items-center gap-2 rounded-full bg-gold-400 text-black px-4 py-1 text-xs font-bold font-jakarta shadow-lg shadow-gold-500/25"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{isAr ? 'أتممتَ ٣٣ تسبيحة! تقبل الله.' : 'Round of 33 Complete!'}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Medallion Ring & Button */}
            <div className="relative h-[260px] w-[260px] sm:h-[290px] sm:w-[290px] flex items-center justify-center">
              
              {/* SVG Glowing Ring displaying 0-33 progress */}
              <svg className="absolute inset-0 h-full w-full rotate-[-90deg]">
                {/* Track circle */}
                <circle
                  cx="50%"
                  cy="50%"
                  r={radius}
                  className="stroke-neutral-900"
                  strokeWidth="6"
                  fill="transparent"
                />
                {/* Animated active golden glow circle */}
                <motion.circle
                  cx="50%"
                  cy="50%"
                  r={radius}
                  className="stroke-gold-400"
                  strokeWidth="6"
                  fill="transparent"
                  strokeDasharray={circumference}
                  animate={{ strokeDashoffset }}
                  transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                  strokeLinecap="round"
                />
              </svg>

              {/* Central Interactive Click Medallion */}
              <button
                ref={counterBtnRef}
                onClick={handleIncrement}
                className="relative h-[160px] w-[160px] sm:h-[180px] sm:w-[180px] rounded-full flex flex-col items-center justify-center bg-gradient-to-br from-neutral-900 via-stone-900 to-amber-950 border-2 border-gold-400/30 text-white shadow-2xl hover:border-gold-400 hover:shadow-[0_0_35px_rgba(212,175,55,0.15)] focus:outline-none transition-all duration-300 cursor-pointer overflow-hidden group select-none"
              >
                {/* Subtle engraving pattern on background */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(0,0,0,0.8)_100%)] opacity-80" />
                <div className="absolute inset-4 rounded-full border border-gold-400/10 pointer-events-none group-hover:border-gold-400/20 transition-all duration-300" />
                
                {/* Visual state numbers */}
                <div className="relative z-10 flex flex-col items-center">
                  <span className="text-4xl sm:text-5xl font-black text-amber-100 font-jakarta tracking-tighter">
                    {count}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-gold-400 mt-2 font-bold font-jakarta">
                    {isAr ? 'تَسْبِيحَة' : 'TASBIH'}
                  </span>
                  <span className="text-[9px] text-neutral-500 font-jakarta mt-1">
                    {count}/33
                  </span>
                </div>

                {/* Micro ornament */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-4 h-1 border-b border-gold-400/20" />
              </button>

              {/* Floating subtle micro ring dots for decorative charm */}
              <div className="absolute inset-0 rounded-full border border-gold-500/5 animate-spin-slow pointer-events-none" />
            </div>

            {/* Rounds Complete Count */}
            <div className={`mt-8 flex items-center gap-3 bg-neutral-950/50 rounded-2xl border border-neutral-900 px-6 py-3 ${isAr ? 'flex-row-reverse' : ''}`}>
              <Award className="h-5 w-5 text-gold-400" />
              <div className="flex flex-col">
                <span className={`text-[10px] text-neutral-400 ${isAr ? 'font-amiri text-sm' : 'font-jakarta'}`}>
                  {isAr ? 'الأشواط المكتملة (مجموعات ٣٣)' : 'Completed Rounds (Sets of 33)'}
                </span>
                <span className="text-md font-bold text-white font-jakarta">
                  {rounds} <span className="text-xs text-neutral-500 font-medium">({rounds * 33} {isAr ? 'ذِكر' : 'total'})</span>
                </span>
              </div>
            </div>

            <div className="mt-4 text-[11px] text-neutral-500 font-jakarta text-center">
              ⌨️ {isAr ? 'ملاحظة: يمكنك الضغط على زر المسافة (Spacebar) للتسبيح من الحاسوب.' : 'Tip: Press the Spacebar on your keyboard to count.'}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
