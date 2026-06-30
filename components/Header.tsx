'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Compass, ShoppingBag, Landmark, Sparkles, MessageSquare } from 'lucide-react';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  lang: 'ar' | 'en';
  setLang: (lang: 'ar' | 'en') => void;
}

export default function Header({ currentTab, setCurrentTab, lang, setLang }: HeaderProps) {
  const tabs = [
    { id: 'home', labelAr: 'الرئيسية', labelEn: 'Home', icon: Compass },
    { id: 'shop', labelAr: 'المتجر والسبح', labelEn: 'The Collection', icon: ShoppingBag },
    { id: 'dhikr', labelAr: 'المسبحة التفاعلية', labelEn: 'Digital Dhikr', icon: Sparkles },
    { id: 'about', labelAr: 'قصتنا وهويتنا', labelEn: 'Our Craft', icon: Landmark },
    { id: 'contact', labelAr: 'موقعنا والتواصل', labelEn: 'Location & Contact', icon: MessageSquare },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gold-900/20 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo / Brand Name */}
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/30 bg-gradient-to-br from-neutral-900 to-emerald-950 text-gold-400">
            <span className="font-serif text-lg font-bold tracking-wider">س</span>
            <div className="absolute inset-0 rounded-full bg-gold-400/5 animate-pulse" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-md font-bold tracking-wide text-gold-400 sm:text-lg">
              {lang === 'ar' ? 'سُبْحَتُك' : 'SUBHATUK TASBIH'}
            </span>
            <span className="text-[10px] tracking-widest text-neutral-400 font-jakarta uppercase">
              {lang === 'ar' ? 'سيلانجور • فخامة إسلامية' : 'Selangor • Luxury Craft'}
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 bg-neutral-950/60 p-1.5 rounded-full border border-neutral-900">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setCurrentTab(tab.id)}
                className={`relative flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all duration-300 ${
                  isActive ? 'text-amber-100' : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabGlow"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-900/40 to-amber-950/40 border border-gold-500/20 shadow-[0_0_15px_rgba(212,175,55,0.1)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon className="h-3.5 w-3.5 text-gold-400/80" />
                <span className={lang === 'ar' ? 'font-amiri text-sm font-semibold' : 'font-jakarta'}>
                  {lang === 'ar' ? tab.labelAr : tab.labelEn}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls (Language & CTA) */}
        <div className="flex items-center gap-3">
          {/* Language Toggle */}
          <button
            onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
            className="flex items-center gap-1.5 rounded-full border border-neutral-800 bg-neutral-950/40 px-3 py-1.5 text-xs text-neutral-300 hover:border-gold-500/30 hover:bg-neutral-900 transition-all duration-300"
          >
            <Globe className="h-3.5 w-3.5 text-gold-400" />
            <span className="font-semibold font-jakarta uppercase">{lang === 'ar' ? 'English' : 'العربية'}</span>
          </button>

          {/* Quick Order CTA */}
          <a
            href="https://wa.me/601128778837"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-gold-500 to-amber-600 px-4 py-2 text-xs font-bold text-black shadow-lg shadow-gold-500/10 hover:from-gold-400 hover:to-amber-500 hover:shadow-gold-500/20 active:scale-95 transition-all duration-300"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className={lang === 'ar' ? 'font-amiri text-sm font-bold' : 'font-jakarta'}>
              {lang === 'ar' ? 'اطلب الآن' : 'Order Now'}
            </span>
          </a>
        </div>
      </div>

      {/* Mobile Navigation Bar (Bottom Navigation for mobile for better UX) */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-gold-900/20 bg-black/90 backdrop-blur-md px-4 py-2">
        <div className="flex justify-around items-center">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setCurrentTab(tab.id)}
                className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all duration-300 ${
                  isActive ? 'text-gold-400 bg-emerald-950/40 border border-gold-950/10' : 'text-neutral-500'
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? 'text-gold-400' : 'text-neutral-500'}`} />
                <span className={`text-[10px] ${lang === 'ar' ? 'font-amiri font-bold' : 'font-jakarta font-medium'}`}>
                  {lang === 'ar' ? tab.labelAr : tab.labelEn}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
