'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ProductCatalog from '@/components/ProductCatalog';
import DhikrCounter from '@/components/DhikrCounter';
import AboutUs from '@/components/AboutUs';
import ContactAndLocation from '@/components/ContactAndLocation';
import SplashScreen from '@/components/SplashScreen';
import { Landmark, Compass, Sparkles, MessageCircle, Star, Heart, MapPin } from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [isSplashActive, setIsSplashActive] = useState<boolean>(true);

  const isAr = lang === 'ar';

  return (
    <>
      {/* Animated Splash Screen */}
      <AnimatePresence mode="wait">
        {isSplashActive && (
          <motion.div
            key="splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-50"
          >
            <SplashScreen onComplete={() => setIsSplashActive(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      {!isSplashActive && (
        <div className={`min-h-screen bg-black text-neutral-100 flex flex-col justify-between selection:bg-gold-500/30 selection:text-gold-200 islamic-pattern-bg ${isAr ? 'rtl font-amiri' : 'ltr font-sans'}`}>
        
        {/* Premium Navbar Header */}
        <Header 
          currentTab={currentTab} 
          setCurrentTab={setCurrentTab} 
          lang={lang} 
          setLang={setLang} 
        />

        {/* Main Content Area with fluid slide/fade tab transitions */}
        <main className="flex-grow pb-16 lg:pb-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              {currentTab === 'home' && (
                <Hero lang={lang} onNavigate={setCurrentTab} />
              )}

              {currentTab === 'shop' && (
                <ProductCatalog lang={lang} />
              )}

              {currentTab === 'dhikr' && (
                <DhikrCounter lang={lang} />
              )}

              {currentTab === 'about' && (
                <AboutUs lang={lang} />
              )}

              {currentTab === 'contact' && (
                <ContactAndLocation lang={lang} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Luxury Page Footer */}
        <footer className="border-t border-gold-900/10 bg-neutral-950/80 py-12 px-4 sm:px-6 lg:px-8 mt-12 relative overflow-hidden">
          {/* Subtle geometric gold vector effect */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(212,175,55,0.02),transparent_60%)]" />

          <div className="mx-auto max-w-7xl relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              
              {/* Branding Column */}
              <div className={`flex flex-col ${isAr ? 'items-end text-right' : 'items-start text-left'}`}>
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-8 w-8 rounded-full border border-gold-400/20 flex items-center justify-center text-gold-400 font-serif font-bold text-sm bg-neutral-900 shadow-inner">
                    س
                  </div>
                  <span className="font-serif text-md font-bold tracking-wider text-gold-400">
                    {isAr ? 'سُبْحَتُك' : 'SUBHATUK TASBIH'}
                  </span>
                </div>
                <p className={`text-neutral-500 text-xs leading-relaxed ${isAr ? 'font-amiri text-sm' : 'font-jakarta'}`}>
                  {isAr ? (
                    'نصمم ونرعى أجود أنواع السبح الإسلامية لنكون رفيقك الأمثل في رحلتك الروحانية اليومية في بيتلنج جايا، سيلانجور، ماليزيا.'
                  ) : (
                    'Designing and curating the finest Islamic prayer beads to support your daily spiritual presence in Petaling Jaya, Selangor, Malaysia.'
                  )}
                </p>
              </div>

              {/* Quick Links Column */}
              <div className={`flex flex-col ${isAr ? 'items-end text-right' : 'items-start text-left'}`}>
                <h4 className="text-xs uppercase tracking-widest text-gold-400 font-bold mb-4 font-jakarta">
                  {isAr ? 'أقسام الموقع' : 'Navigation'}
                </h4>
                <ul className={`space-y-2 text-xs text-neutral-400 ${isAr ? 'font-amiri text-sm' : 'font-jakarta'}`}>
                  <li>
                    <button onClick={() => setCurrentTab('home')} className="hover:text-gold-400 transition">
                      {isAr ? 'الصفحة الرئيسية' : 'Home'}
                    </button>
                  </li>
                  <li>
                    <button onClick={() => setCurrentTab('shop')} className="hover:text-gold-400 transition">
                      {isAr ? 'تشكيلة السبح' : 'The Collection'}
                    </button>
                  </li>
                  <li>
                    <button onClick={() => setCurrentTab('dhikr')} className="hover:text-gold-400 transition">
                      {isAr ? 'المسبحة الإلكترونية التفاعلية' : 'Digital Tasbih Counter'}
                    </button>
                  </li>
                  <li>
                    <button onClick={() => setCurrentTab('about')} className="hover:text-gold-400 transition">
                      {isAr ? 'قصتنا وهويتنا الحرفية' : 'Our Craft & Heritage'}
                    </button>
                  </li>
                </ul>
              </div>

              {/* Location Address Column */}
              <div className={`flex flex-col ${isAr ? 'items-end text-right' : 'items-start text-left'}`}>
                <h4 className="text-xs uppercase tracking-widest text-gold-400 font-bold mb-4 font-jakarta">
                  {isAr ? 'موقع المتجر' : 'Location & Address'}
                </h4>
                <p className={`text-neutral-400 text-xs leading-relaxed mb-2 ${isAr ? 'font-amiri text-sm' : 'font-jakarta'}`}>
                  📍 {isAr ? 'الباسيفيك، أرادمنسارا، بيتالنج جايا، سيلانجور، ماليزيا' : 'Pacific Place, Ara Damansara, Petaling Jaya, Selangor, Malaysia'}
                </p>
                <span className="text-[10px] text-neutral-500 font-jakarta">
                  {isAr ? 'ساعات المعرض: ٩:٠٠ ص - ١٠:٠٠ م' : 'Showroom Hours: 9:00 AM - 10:00 PM'}
                </span>
              </div>

              {/* Pricing Stamp Column */}
              <div className={`flex flex-col ${isAr ? 'items-end text-right' : 'items-start text-left'} justify-between`}>
                <h4 className="text-xs uppercase tracking-widest text-gold-400 font-bold mb-4 font-jakarta">
                  {isAr ? 'السعر الموحد' : 'Flat-rate Price'}
                </h4>
                <div className="bg-emerald-950/30 border border-gold-400/10 rounded-2xl p-4 w-full">
                  <span className={`text-[10px] text-neutral-400 block mb-1 uppercase ${isAr ? 'font-amiri text-xs text-right' : 'font-jakarta'}`}>
                    {isAr ? 'سعر موحد لأي مسبحة' : 'Any Tasbih String'}
                  </span>
                  <span className="text-2xl font-black text-white font-jakarta">RM 15.00</span>
                  <span className={`text-[9px] text-neutral-500 block mt-1 ${isAr ? 'font-amiri text-xs text-right' : 'font-jakarta'}`}>
                    {isAr ? '• شامل الضرائب وضمان الجودة الممتد' : '• Inc. taxes & premium warranty'}
                  </span>
                </div>
              </div>

            </div>

            <div className="border-t border-neutral-900/80 pt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] text-neutral-600 font-jakarta">
              <p>© 2026 {isAr ? 'سُبْحَتُك. جميع الحقوق محفوظة.' : 'Subhatuk. All rights reserved.'}</p>
              <div className="flex gap-4 mt-4 sm:mt-0">
                <span className="flex items-center gap-1 text-neutral-500">
                  <Heart className="h-3 w-3 text-red-700 fill-red-700" />
                  {isAr ? 'صُنِع بكل تفانٍ في سيلانجور' : 'Devotedly Made in Selangor'}
                </span>
              </div>
            </div>
          </div>
        </footer>

      </div>
      )}
    </>
  );
}
