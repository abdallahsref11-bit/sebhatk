'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { STORE_LOCATION, PRODUCTS } from '@/src/data';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Phone, MessageSquare, Clock, Send, CheckCircle2, Navigation } from 'lucide-react';

interface ContactAndLocationProps {
  lang: 'ar' | 'en';
}

export default function ContactAndLocation({ lang }: ContactAndLocationProps) {
  const isAr = lang === 'ar';
  
  const [formName, setFormName] = useState<string>('');
  const [formPhone, setFormPhone] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>(PRODUCTS[0].id);
  const [formMsg, setFormMsg] = useState<string>('');
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formPhone) {
      alert(isAr ? 'الرجاء إدخال الاسم ورقم الهاتف لإكمال الطلب.' : 'Please enter your name and phone number to proceed.');
      return;
    }

    const matchedProduct = PRODUCTS.find(p => p.id === selectedColor) || PRODUCTS[0];
    
    // Construct WhatsApp message based on form
    const textAr = `السلام عليكم ورحمة الله وبركاته، أريد حجز سبحة فاخرة:\n\n- الاسم: ${formName}\n- الهاتف: ${formPhone}\n- الموديل المختار: ${matchedProduct.nameAr} (${matchedProduct.colorNameAr})\n- السعر: 15 رينجت ماليزي\n- الملاحظات: ${formMsg || 'لا توجد ملاحظات'}\n\nيرجى تأكيد موعد الاستلام أو التوصيل في سيلانجور.`;
    const textEn = `Assalamu Alaikum, I would like to reserve a luxury Tasbih:\n\n- Name: ${formName}\n- Phone: ${formPhone}\n- Selected Model: ${matchedProduct.nameEn} (${matchedProduct.colorNameEn})\n- Price: RM 15.00\n- Notes: ${formMsg || 'None'}\n\nDeliver to Ara Damansara, Selangor.`;

    const text = isAr ? encodeURIComponent(textAr) : encodeURIComponent(textEn);
    const waUrl = `https://wa.me/601128778837?text=${text}`;
    
    // Show local success state
    setFormSubmitted(true);
    
    // Open WhatsApp in new tab
    setTimeout(() => {
      window.open(waUrl, '_blank');
    }, 1500);
  };

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-black">
      {/* Soft gradient spotlights */}
      <div className="absolute top-0 right-1/4 h-[300px] w-[300px] rounded-full bg-emerald-950/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 h-[300px] w-[300px] rounded-full bg-amber-950/10 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold mb-3 block font-jakarta">
            {isAr ? 'تواصل معنا وزُرنا' : 'Get in Touch'}
          </span>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6 ${isAr ? 'font-amiri font-bold' : 'font-cinzel'}`}>
            {isAr ? 'الموقع الجغرافي وحجز الطلبات' : 'Location & Custom Reservation'}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mb-6" />
          <p className={`text-neutral-400 text-sm sm:text-base ${isAr ? 'font-amiri text-lg font-medium' : 'font-jakarta'}`}>
            {isAr ? (
              'تفضل بزيارتنا في صالة العرض الخاصة بنا في سيلانجور بيتلنج جايا، أو قم بتعبئة النموذج أدناه للتواصل معنا وحجز مسبحتك وسنقوم بالتواصل الفوري معك لتأكيد التسليم.'
            ) : (
              'Visit our private showroom in Selangor, Petaling Jaya, or fill out the form below to reserve your custom Tasbih and we will guide you through delivery.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Column 1: Map & Quick Info (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            {/* Quick Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <Card className="p-5 border-neutral-900 bg-neutral-950/40 backdrop-blur-md">
                <div className={`flex gap-4 ${isAr ? 'flex-row-reverse text-right' : 'text-left'}`}>
                  <div className="h-10 w-10 shrink-0 rounded-lg bg-gold-400/10 border border-gold-400/20 flex items-center justify-center text-gold-400">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className={`text-sm font-bold text-white ${isAr ? 'font-amiri font-bold' : 'font-cinzel text-xs'}`}>
                      {isAr ? 'العنوان والموقع' : 'Our Address'}
                    </h4>
                    <p className={`text-xs text-neutral-400 leading-relaxed ${isAr ? 'font-amiri text-sm' : 'font-jakarta'}`}>
                      {isAr ? STORE_LOCATION.addressAr : STORE_LOCATION.addressEn}
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-5 border-neutral-900 bg-neutral-950/40 backdrop-blur-md">
                <div className={`flex gap-4 ${isAr ? 'flex-row-reverse text-right' : 'text-left'}`}>
                  <div className="h-10 w-10 shrink-0 rounded-lg bg-gold-400/10 border border-gold-400/20 flex items-center justify-center text-gold-400">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className={`text-sm font-bold text-white ${isAr ? 'font-amiri font-bold' : 'font-cinzel text-xs'}`}>
                      {isAr ? 'رقم الهاتف وواتساب' : 'Phone & WhatsApp'}
                    </h4>
                    <p className="text-xs text-neutral-400 font-jakarta">
                      {STORE_LOCATION.phone}
                    </p>
                    <a 
                      href={STORE_LOCATION.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] text-emerald-400 hover:underline font-bold mt-1"
                    >
                      <MessageSquare className="h-3 w-3 fill-emerald-400" />
                      {isAr ? 'مراسلة فورية' : 'Message Us Directly'}
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-5 border-neutral-900 bg-neutral-950/40 backdrop-blur-md sm:col-span-2">
                <div className={`flex gap-4 ${isAr ? 'flex-row-reverse text-right' : 'text-left'}`}>
                  <div className="h-10 w-10 shrink-0 rounded-lg bg-gold-400/10 border border-gold-400/20 flex items-center justify-center text-gold-400">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className={`text-sm font-bold text-white ${isAr ? 'font-amiri font-bold' : 'font-cinzel text-xs'}`}>
                      {isAr ? 'أوقات العمل واستقبال الزوار' : 'Showroom Operating Hours'}
                    </h4>
                    <p className={`text-xs text-neutral-400 ${isAr ? 'font-amiri text-sm' : 'font-jakarta'}`}>
                      {isAr ? STORE_LOCATION.hoursAr : STORE_LOCATION.hoursEn}
                    </p>
                    <p className={`text-[10px] text-neutral-500 font-medium ${isAr ? 'font-amiri text-xs' : 'font-jakarta'}`}>
                      {isAr ? '• يفضل التنسيق المسبق عبر واتساب قبل الزيارة' : '• Kindly arrange an appointment via WhatsApp prior to visiting.'}
                    </p>
                  </div>
                </div>
              </Card>

            </div>

            {/* Embedded Google Map */}
            <div className="rounded-2xl border border-neutral-900 overflow-hidden h-[260px] md:h-[320px] bg-neutral-900 relative">
              <iframe
                title="Pacific Place Ara Damansara Selangor Location Map"
                src={STORE_LOCATION.gmapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(110%)" }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              {/* Google Maps directions helper overlay */}
              <a 
                href="https://maps.google.com/?q=Pacific+Place+Ara+Damansara"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 right-3 bg-black/90 text-gold-400 border border-gold-400/20 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 hover:bg-gold-400 hover:text-black transition-all duration-300"
              >
                <Navigation className="h-3 w-3 fill-gold-400" />
                {isAr ? 'فتح في خرائط جوجل' : 'Navigate on Google Maps'}
              </a>
            </div>
          </div>

          {/* Column 2: Order Inquiry Form (5 cols) */}
          <div className="lg:col-span-5">
            <Card className="h-full border-neutral-900 bg-neutral-950/40 backdrop-blur-md p-6 sm:p-8 relative flex flex-col justify-between overflow-hidden">
              
              <div className="absolute top-0 right-0 w-[150px] h-[150px] rounded-full bg-emerald-400/5 blur-[50px] pointer-events-none" />
              
              <div>
                <h3 className={`text-xl font-bold text-white mb-2 ${isAr ? 'font-amiri text-2xl font-bold text-right' : 'font-cinzel text-md'}`}>
                  {isAr ? 'تخصيص وحجز سبحتك' : 'Reserve Your Tasbih'}
                </h3>
                <p className={`text-neutral-400 text-xs leading-relaxed mb-6 ${isAr ? 'font-amiri text-sm text-right' : 'font-jakarta'}`}>
                  {isAr ? (
                    'املاً هذا النموذج لتخصيص طلبك. عند الإرسال، سيتم تحويلك مباشرة للواتساب لتأكيد الحجز مجاناً والدفع عند الاستلام.'
                  ) : (
                    'Fill out this quick form. Upon submission, you will be redirected to WhatsApp to confirm your free reservation and cash on delivery.'
                  )}
                </p>

                <AnimatePresence mode="wait">
                  {!formSubmitted ? (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit}
                      className="space-y-4"
                    >
                      {/* Name input */}
                      <div className={`space-y-1 flex flex-col ${isAr ? 'items-end text-right' : 'items-start text-left'}`}>
                        <label className={`text-[11px] text-neutral-400 font-jakarta uppercase ${isAr ? 'font-amiri text-xs font-semibold' : ''}`}>
                          {isAr ? 'الاسم الكريم' : 'Your Noble Name'}
                        </label>
                        <input
                          type="text"
                          required
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          placeholder={isAr ? 'مثال: عبد الله بن فهد' : 'e.g. Abdallah bin Fahd'}
                          className={`w-full bg-neutral-900/60 border border-neutral-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold-400 transition-all ${isAr ? 'text-right' : ''}`}
                        />
                      </div>

                      {/* Phone input */}
                      <div className={`space-y-1 flex flex-col ${isAr ? 'items-end text-right' : 'items-start text-left'}`}>
                        <label className={`text-[11px] text-neutral-400 font-jakarta uppercase ${isAr ? 'font-amiri text-xs font-semibold' : ''}`}>
                          {isAr ? 'رقم الهاتف (واتساب)' : 'Phone Number (WhatsApp)'}
                        </label>
                        <input
                          type="tel"
                          required
                          value={formPhone}
                          onChange={(e) => setFormPhone(e.target.value)}
                          placeholder="e.g. +60 11-XXXX XXXX"
                          className={`w-full bg-neutral-900/60 border border-neutral-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold-400 transition-all ${isAr ? 'text-right' : ''}`}
                        />
                      </div>

                      {/* Select Color Model */}
                      <div className={`space-y-1 flex flex-col ${isAr ? 'items-end text-right' : 'items-start text-left'}`}>
                        <label className={`text-[11px] text-neutral-400 font-jakarta uppercase ${isAr ? 'font-amiri text-xs font-semibold' : ''}`}>
                          {isAr ? 'الموديل واللون المفضل' : 'Selected Model & Color'}
                        </label>
                        <select
                          value={selectedColor}
                          onChange={(e) => setSelectedColor(e.target.value)}
                          className={`w-full bg-neutral-900/60 border border-neutral-800 rounded-xl px-3 py-2.5 text-xs text-neutral-200 focus:outline-none focus:border-gold-400 transition-all ${isAr ? 'text-right' : ''}`}
                        >
                          {PRODUCTS.map((p) => (
                            <option key={p.id} value={p.id} className="bg-neutral-950">
                              {isAr ? `${p.nameAr} - RM 15` : `${p.nameEn} - RM 15`}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Custom Message / Notes */}
                      <div className={`space-y-1 flex flex-col ${isAr ? 'items-end text-right' : 'items-start text-left'}`}>
                        <label className={`text-[11px] text-neutral-400 font-jakarta uppercase ${isAr ? 'font-amiri text-xs font-semibold' : ''}`}>
                          {isAr ? 'ملاحظات خاصة وتعديلات مطلوب' : 'Special Notes / Custom Requests'}
                        </label>
                        <textarea
                          rows={3}
                          value={formMsg}
                          onChange={(e) => setFormMsg(e.target.value)}
                          placeholder={isAr ? 'مثال: تفضيل تزيين شراشيب معينة، التوصيل كهدية، إلخ...' : 'e.g. Wrap as a gift, special requests...'}
                          className={`w-full bg-neutral-900/60 border border-neutral-800 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-gold-400 transition-all ${isAr ? 'text-right font-amiri text-sm' : ''}`}
                        />
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-400 to-amber-600 hover:from-gold-300 hover:to-amber-500 py-3 text-xs font-bold text-black shadow-lg shadow-gold-500/10 active:scale-95 transition-all duration-300 cursor-pointer mt-6"
                      >
                        <Send className="h-4 w-4" />
                        <span className={isAr ? 'font-amiri text-sm font-bold' : 'font-jakarta'}>
                          {isAr ? 'إرسال وحجز عبر واتساب' : 'Submit & Open WhatsApp'}
                        </span>
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="py-12 flex flex-col items-center text-center justify-center space-y-4"
                    >
                      <div className="h-14 w-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 animate-pulse">
                        <CheckCircle2 className="h-8 w-8" />
                      </div>
                      <h4 className={`text-lg font-bold text-white ${isAr ? 'font-amiri text-2xl font-bold' : 'font-cinzel'}`}>
                        {isAr ? 'تم معالجة الطلب!' : 'Inquiry Processed!'}
                      </h4>
                      <p className={`text-xs text-neutral-400 max-w-xs ${isAr ? 'font-amiri text-sm leading-relaxed' : 'font-jakarta'}`}>
                        {isAr ? (
                          'جاري تحويلك الآن لتطبيق واتساب لتأكيد موعد التسليم والتوصيل الفوري مع مسؤول المبيعات في سيلانجور.'
                        ) : (
                          'Redirecting you to WhatsApp now to arrange instant delivery and secure your reservation.'
                        )}
                      </p>
                      <div className="flex items-center gap-1 text-[11px] text-gold-400/80 animate-bounce pt-4">
                        <span>⏳</span>
                        <span>{isAr ? 'يرجى الانتظار ثانية...' : 'Please wait a moment...'}</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Secure reservation footer */}
              <div className={`mt-8 border-t border-neutral-900/60 pt-4 flex gap-2 items-center justify-center text-[10px] text-neutral-500 font-jakarta`}>
                <span>🔒</span>
                <span>{isAr ? 'حجز آمن مجاني وموثوق بضمان سيلانجور' : 'Free & Secure Reservation with Selangor Co.'}</span>
              </div>

            </Card>
          </div>

        </div>

      </div>
    </section>
  );
}
