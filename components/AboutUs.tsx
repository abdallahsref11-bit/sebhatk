'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Landmark, Award, ShieldCheck, Heart, Sparkles, Scale } from 'lucide-react';

interface AboutUsProps {
  lang: 'ar' | 'en';
}

export default function AboutUs({ lang }: AboutUsProps) {
  const isAr = lang === 'ar';

  const values = [
    {
      icon: Award,
      titleAr: 'دقة الصّنع البالغ',
      titleEn: 'Exquisite Polishing',
      descAr: 'يتم صقل كل خرزة وتجميع المسبحة بدقة متناهية قطعة بقطعة لضمان سطح رخامي أملس مريح للغاية لليد.',
      descEn: 'Each bead is individually tumbled, smoothed, and carefully strung to guarantee a seamless, ultra-comfortable surface for deep remembrance.',
    },
    {
      icon: Scale,
      titleAr: 'سعر تيسيري ثابت',
      titleEn: 'Accessible Luxury',
      descAr: 'إيماناً منا بنشر الخير، جعلنا سعر جميع السبائح ثابتاً وميسراً وهو ١٥ رينجت ماليزي فقط، ليمثل الفخامة الحقيقية دون مبالغة.',
      descEn: 'Dedicated to community and spreading goodness, we hold a flat-rate price of RM 15.00, proving that spiritual elegance can be universally accessible.',
    },
    {
      icon: ShieldCheck,
      titleAr: 'متانة وأصالة إسلامية',
      titleEn: 'Enduring Heritage',
      descAr: 'نستخدم أقوى الخيوط المنسوجة والفضة الاسترلينية لضمان متانة مسبحتك لتدوم معك طويلاً في رحلتك الروحانية اليومية.',
      descEn: 'Utilizing premium woven threading and sterling silver knots, our tasbihs are engineered for decades of daily spiritual journeys.',
    },
  ];

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-black overflow-hidden">
      {/* Decorative background ornaments */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-emerald-950/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-amber-950/5 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl relative z-10">
        
        {/* Main Grid Layout */}
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${isAr ? 'lg:flex-row-reverse' : ''}`}>
          
          {/* Left Text Content */}
          <div className={`lg:col-span-7 ${isAr ? 'lg:text-right' : 'text-left'}`}>
            <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold mb-3 block font-jakarta">
              {isAr ? 'أصالة الحرفة والروح' : 'The Legacy of Craftsmanship'}
            </span>
            
            <h2 className={`text-3xl sm:text-4xl font-bold tracking-tight text-white mb-6 ${isAr ? 'font-amiri text-4xl' : 'font-cinzel'}`}>
              {isAr ? 'نبذة عن هويتنا وصناعتنا الفاخرة' : 'About Our Artisanal Heritage'}
            </h2>

            <div className="w-20 h-1 bg-gold-400 mb-8" />

            <div className={`space-y-6 text-neutral-300 ${isAr ? 'font-amiri text-lg font-medium leading-relaxed' : 'font-jakarta text-sm leading-relaxed'}`}>
              <p>
                {isAr ? (
                  'في "سُبْحَتُك"، نؤمن بأن التسبيح والذكر هما جوهر الطمأنينة النفسية والروحانية السامية. ومن هذا المنطلق، كرسنا جهودنا في ورشتنا المحلية الواقعة في سيلانجور، بيتالنج جايا، أرادمنسارا لتصميم وصناعة أرقى السُّبَح الإسلامية التي تجمع بين عراقة التصاميم الكلاسيكية والمعايير العصرية الفاخرة.'
                ) : (
                  'At Subhatuk, we believe that remembrance and prayer form the cornerstone of inner peace and serenity. Located at Ara Damansara, Selangor, our local workshop crafts premium prayer beads that merge traditional heritage styles with contemporary luxury finishes.'
                )}
              </p>
              <p>
                {isAr ? (
                  'مسبحتك ليست مجرد أداة لعدّ التسبيح، بل هي رفيق روحاني يرافقك في صلواتك اليومية ومجالسك المباركة. لذلك نقوم باختيار المواد وتصميم الشراشيب والقرص الفضي بعناية فائقة لتعكس روعة وعمق الفن الزخرفي الإسلامي الأندلسي والسلطاني.'
                ) : (
                  'Your Tasbih is not simply a counting tool; it is a spiritual companion accompanying your daily prayers and peaceful moments. We select materials and design our silver filigree accents carefully to reflect the depth and splendor of traditional Islamic decorative geometry.'
                )}
              </p>
            </div>

            {/* Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 pt-10 border-t border-neutral-900/60">
              {values.map((v, i) => {
                const Icon = v.icon;
                return (
                  <div key={i} className={`flex flex-col ${isAr ? 'items-end text-right' : 'items-start text-left'}`}>
                    <div className="h-10 w-10 rounded-xl bg-gold-400/10 border border-gold-400/20 flex items-center justify-center text-gold-400 mb-4 shadow-lg shadow-gold-500/5">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className={`text-sm font-bold text-white mb-2 ${isAr ? 'font-amiri text-base font-bold' : 'font-cinzel text-xs'}`}>
                      {isAr ? v.titleAr : v.titleEn}
                    </h4>
                    <p className={`text-neutral-400 text-xs leading-relaxed ${isAr ? 'font-amiri text-sm' : 'font-jakarta'}`}>
                      {isAr ? v.descAr : v.descEn}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Visual Collage */}
          <div className="lg:col-span-5 relative h-[450px] rounded-2xl border border-gold-900/15 overflow-hidden bg-gradient-to-br from-neutral-900/40 to-black/30 p-8 flex flex-col justify-between">
            
            {/* Elegant luxury ambient background photo overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.06),transparent_70%)]" />
            <div className="absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-10 mix-blend-overlay" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600')" }} />

            {/* Geometric ornament overlay representing Islamic pattern */}
            <div className="relative z-10 flex flex-col justify-between h-full">
              <div className={`flex items-start justify-between ${isAr ? 'flex-row-reverse' : ''}`}>
                <div className="h-8 w-8 text-gold-400/20">🕌</div>
                <div className="h-8 w-8 text-gold-400/20">✨</div>
              </div>

              {/* Story Highlights Quote */}
              <div className={`my-auto py-6 border-l border-gold-400/30 pl-4 ${isAr ? 'border-l-0 border-r pr-4 text-right' : ''}`}>
                <span className="text-xs text-gold-400 uppercase tracking-widest font-jakarta font-bold mb-2 block">
                  {isAr ? 'عهد الجودة' : 'Our Promise'}
                </span>
                <p className={`text-white italic ${isAr ? 'font-amiri text-xl font-semibold leading-relaxed' : 'font-playfair text-lg font-semibold'}`}>
                  {isAr ? (
                    '«مسبحة راقية، تريح أصابعك وتغذي روحك، مُصممة محلياً بكل إخلاص وتفانٍ»'
                  ) : (
                    '“A premium tasbih, designed with complete devotion, resting comfortably in your hand to feed your soul.”'
                  )}
                </p>
              </div>

              {/* Selangor Stamp */}
              <div className={`flex items-center gap-3 ${isAr ? 'flex-row-reverse' : ''}`}>
                <div className="h-12 w-12 rounded-full border border-gold-400/20 flex items-center justify-center text-[10px] text-gold-400 font-bold font-jakarta bg-neutral-950 shadow-inner">
                  {isAr ? '١٠٠٪ أصلي' : '100% Original'}
                </div>
                <div className={`flex flex-col ${isAr ? 'items-end text-right' : 'items-start text-left'}`}>
                  <span className="text-xs text-white font-bold font-jakarta">Selangor Workshop</span>
                  <span className="text-[10px] text-neutral-500 font-jakarta">Ara Damansara, Petaling Jaya</span>
                </div>
              </div>
            </div>

            {/* Ornamental Corners */}
            <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-gold-400/20 rounded-tl-sm" />
            <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-gold-400/20 rounded-tr-sm" />
            <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-gold-400/20 rounded-bl-sm" />
            <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-gold-400/20 rounded-br-sm" />
          </div>

        </div>

      </div>
    </section>
  );
}
