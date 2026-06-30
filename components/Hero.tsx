'use client';
import React from 'react';
import { motion } from 'motion/react';
import { Spotlight } from '@/components/ui/spotlight';
import { Compass, Sparkles, ShieldCheck, HeartHandshake } from 'lucide-react';

interface HeroProps {
  lang: 'ar' | 'en';
  onNavigate: (tab: string) => void;
}

export default function Hero({ lang, onNavigate }: HeroProps) {
  const isAr = lang === 'ar';

  return (
    <section className="relative min-h-[90vh] w-full overflow-hidden bg-black flex items-center pt-8 pb-16 lg:py-0">
      {/* Premium Aceternity Spotlight from top-center */}
      <Spotlight
        className="-top-40 left-0 md:left-1/3 md:-top-20 opacity-80"
        fill="#d4af37"
      />

      {/* Decorative ambient background blur */}
      <div className="absolute top-1/4 left-1/10 h-[300px] w-[300px] rounded-full bg-emerald-950/10 blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/10 h-[350px] w-[350px] rounded-full bg-amber-950/10 blur-[130px]" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`flex flex-col gap-12 lg:gap-8 items-center ${isAr ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
          
          {/* Content Block */}
          <div className={`flex-1 text-center ${isAr ? 'lg:text-right' : 'lg:text-left'} flex flex-col justify-center`}>
            {/* Soft decorative badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={`inline-flex items-center gap-1.5 self-center ${isAr ? 'lg:self-end' : 'lg:self-start'} rounded-full border border-gold-400/20 bg-emerald-950/30 px-3 py-1.5 text-xs text-gold-400 font-medium mb-6`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span className={isAr ? 'font-amiri font-bold text-sm' : 'font-jakarta tracking-wide'}>
                {isAr ? 'سُبحة راقية بقيمة ١٥ رينجت فقط' : 'Premium Luxury — All At RM 15'}
              </span>
            </motion.div>

            {/* Main Catchy Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className={`text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.2] ${isAr ? 'font-amiri font-bold' : 'font-cinzel'}`}
            >
              {isAr ? (
                <>
                  الفن الإسلامي <span className="text-gradient bg-clip-text text-transparent bg-gradient-to-r from-gold-300 via-gold-400 to-amber-200">الراقي والصفاء</span> في تفاصيل مسبحتك
                </>
              ) : (
                <>
                  The Sacred Art of <span className="bg-clip-text text-transparent bg-gradient-to-r from-gold-300 via-gold-400 to-amber-200">Remembrance</span>
                </>
              )}
            </motion.h1>

            {/* Luxurious Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className={`mt-6 text-base sm:text-lg text-neutral-300 max-w-xl leading-relaxed ${isAr ? 'font-amiri text-lg font-medium lg:mr-0 lg:ml-auto' : 'font-jakarta lg:ml-0 lg:mr-auto'}`}
            >
              {isAr ? (
                'اكتشف مجموعتنا الحصرية والفاخرة من السُبَح الإسلامية والمصممة خصيصاً في سيلانجور، بيتالنج جايا، أرادمنسارا البسيفك. كل قطعة تجسّد النقاء والراحة وتأتي بسعر استثنائي ثابت وموحد وهو ١٥ رينجت ماليزي فقط.'
              ) : (
                'Explore our exclusive, masterfully curated collection of Islamic prayer beads (Tasbih) designed in Selangor, Petaling Jaya, Ara Damansara Pacific. Every item balances tactile spiritual resonance and design elegance, priced at a flat RM 15.'
              )}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className={`mt-10 flex flex-wrap gap-4 justify-center ${isAr ? 'lg:justify-start lg:flex-row-reverse' : 'lg:justify-start'}`}
            >
              {/* Primary: Shop Collection */}
              <button
                onClick={() => onNavigate('shop')}
                className="flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-8 py-3.5 text-sm font-bold text-black shadow-lg shadow-gold-500/10 hover:from-gold-300 hover:to-gold-500 hover:shadow-gold-500/25 active:scale-95 transition-all duration-300 cursor-pointer"
              >
                <Compass className="h-4 w-4" />
                <span className={isAr ? 'font-amiri text-base font-bold' : 'font-jakarta'}>
                  {isAr ? 'تصفح تشكيلة السبح' : 'Explore Collection'}
                </span>
              </button>

              {/* Secondary: Try Interactive Dhikr */}
              <button
                onClick={() => onNavigate('dhikr')}
                className="flex items-center gap-2 rounded-full border border-gold-400/20 bg-neutral-950/40 px-6 py-3.5 text-sm font-bold text-gold-400 hover:bg-neutral-900 hover:border-gold-400/40 active:scale-95 transition-all duration-300 cursor-pointer"
              >
                <Sparkles className="h-4 w-4 text-gold-400" />
                <span className={isAr ? 'font-amiri text-base font-bold' : 'font-jakarta'}>
                  {isAr ? 'جرّب المسبحة الإلكترونية' : 'Digital Tasbih Counter'}
                </span>
              </button>
            </motion.div>

            {/* Elegant trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className={`mt-12 pt-8 border-t border-neutral-900/60 flex flex-wrap gap-6 justify-center ${isAr ? 'lg:justify-start lg:flex-row-reverse' : 'lg:justify-start'} text-xs text-neutral-400`}
            >
              <div className="flex items-center gap-2">
                <HeartHandshake className="h-4 w-4 text-gold-400/80" />
                <span className={isAr ? 'font-amiri text-sm font-semibold' : 'font-jakarta'}>
                  {isAr ? 'التسليم والدفع الآمن بسيلانجور' : 'Secure Delivery in Selangor'}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Interactive Hero Image Showcase with Islamic Designs */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 w-full lg:max-w-[500px] xl:max-w-[550px] relative h-[400px] sm:h-[450px] lg:h-[500px] flex items-center justify-center rounded-2xl bg-gradient-to-b from-neutral-900/30 to-black/30 border border-gold-900/15 overflow-hidden shadow-inner group"
          >
            {/* Golden Ornamental Frame Accents */}
            <div className="absolute top-4 left-4 h-8 w-8 border-t border-l border-gold-400/30 rounded-tl-lg pointer-events-none z-10" />
            <div className="absolute top-4 right-4 h-8 w-8 border-t border-r border-gold-400/30 rounded-tr-lg pointer-events-none z-10" />
            <div className="absolute bottom-4 left-4 h-8 w-8 border-b border-l border-gold-400/30 rounded-bl-lg pointer-events-none z-10" />
            <div className="absolute bottom-4 right-4 h-8 w-8 border-b border-r border-gold-400/30 rounded-br-lg pointer-events-none z-10" />
            
            {/* Islamic Star Mandala Overlay (Spinning) */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.05] scale-125 z-0">
              <svg viewBox="0 0 100 100" className="w-96 h-96 text-gold-400 fill-none stroke-current stroke-[0.5] animate-[spin_60s_linear_infinite]">
                <rect x="20" y="20" width="60" height="60" transform="rotate(0 50 50)" />
                <rect x="20" y="20" width="60" height="60" transform="rotate(45 50 50)" />
                <circle cx="50" cy="50" r="15" />
              </svg>
            </div>

            {/* Image Showcase Container */}
            <div className="absolute inset-2 rounded-xl overflow-hidden bg-neutral-950/20 backdrop-blur-sm z-0">
              <img
                src="/src/assets/images/hero_tasbih_showcase_1782839046060.jpg"
                alt="Al-Asr Premium Tasbih"
                className="w-full h-full object-cover transition-transform duration-[4000ms] ease-out group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
            </div>

            {/* Premium tag overlay */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-black/80 backdrop-blur-md px-5 py-2 text-[11px] tracking-wider text-gold-400/90 border border-gold-400/20 pointer-events-none font-jakarta shadow-lg flex items-center gap-2 z-10">
              <Sparkles className="h-3 w-3 text-gold-400 animate-pulse" />
              <span className={isAr ? 'font-amiri text-sm font-semibold' : ''}>
                {isAr ? 'سُبْحَتُك الفَاخِرَة • تصميم إسلامي عريق' : 'Subhatuk Tasbih • Premium Heritage Design'}
              </span>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
