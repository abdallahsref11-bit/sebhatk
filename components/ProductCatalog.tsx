'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PRODUCTS, type Product, STORE_LOCATION } from '@/src/data';
import { Card, CardContent } from '@/components/ui/card';
import { SpotlightHover } from '@/components/ui/spotlight-hover';
import { ShoppingCart, Star, Sparkles, MessageCircle, Ruler, Info, CheckCircle2 } from 'lucide-react';

interface ProductCatalogProps {
  lang: 'ar' | 'en';
}

export default function ProductCatalog({ lang }: ProductCatalogProps) {
  const isAr = lang === 'ar';
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [orderQuantity, setOrderQuantity] = useState<number>(1);
  const [successAnimation, setSuccessAnimation] = useState<boolean>(false);

  // Generate customized WhatsApp Link for a product
  const getWhatsAppLink = (product: Product, quantity: number) => {
    const textAr = `السلام عليكم ورحمة الله وبركاته، أريد شراء سبحة فاخرة من موقعكم:\n\n- النوع: ${product.nameAr}\n- اللون: ${product.colorNameAr}\n- الكمية: ${quantity} حبة\n- السعر الإجمالي: ${product.price * quantity} رينجت ماليزي\n\nأرجو تأكيد الطلب والتوصيل إلى سيلانجور بيتلنج جايا ارادمنسارا.`;
    const textEn = `Assalamu Alaikum, I would like to order a luxury Tasbih from your website:\n\n- Model: ${product.nameEn}\n- Color: ${product.colorNameEn}\n- Quantity: ${quantity}\n- Total Price: RM ${product.price * quantity}\n\nDeliver to Selangor, Petaling Jaya, Ara Damansara.`;
    
    const text = isAr ? encodeURIComponent(textAr) : encodeURIComponent(textEn);
    return `https://wa.me/601128778837?text=${text}`;
  };

  const handleQuickOrder = (product: Product) => {
    const link = getWhatsAppLink(product, 1);
    window.open(link, '_blank');
  };

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-black">
      {/* Background radial soft light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-amber-950/5 blur-[140px] pointer-events-none" />

      <div className="mx-auto max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold mb-3 block font-jakarta">
            {isAr ? 'التشكيلة الروحانية الفاخرة' : 'The Spiritual Collection'}
          </span>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6 ${isAr ? 'font-amiri font-bold' : 'font-cinzel'}`}>
            {isAr ? 'مجموعة السُّبَح الفريدة والفاخرة' : 'Our Premium Prayer Beads Collection'}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mb-6" />
          <p className={`text-neutral-400 text-sm sm:text-base ${isAr ? 'font-amiri text-lg font-medium' : 'font-jakarta'}`}>
            {isAr ? (
              'تتميز جميع السُّبَح بدقة متناهية وتفاصيل هندسية راقية من خامات فاخرة، وتتميز بـ ٣٣ خرزة مصقولة متناسقة تناسب جميع الأذواق، وبسعر موحد ومثالي هو ١٥ رينجت ماليزي فقط للقطعة.'
            ) : (
              'Every Tasbih in our series is designed with ultimate dedication. Featuring 33 balanced, comfortable beads suited for every touch. Flat-rate premium pricing of RM 15.00 for any item.'
            )}
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product, index) => {
            const badge = isAr ? product.badgeAr : product.badgeEn;
            
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative"
              >
                {/* Custom Card with Ibelick Spotlight Hover overlay */}
                <Card className="h-full flex flex-col justify-between overflow-hidden border border-neutral-900 bg-neutral-950/30 backdrop-blur-md hover:border-gold-500/20 transition-all duration-300">
                  
                  {/* SpotlightHover provides interactive mouse glow */}
                  <SpotlightHover size={180} />

                  <div className="relative">
                    {/* Badge */}
                    {badge && (
                      <span className="absolute top-3 right-3 z-20 rounded-full bg-amber-500/95 px-2.5 py-1 text-[10px] font-bold text-black font-jakarta shadow-lg">
                        {badge}
                      </span>
                    )}

                    {/* Image Area with hover zoom */}
                    <div className="aspect-square w-full overflow-hidden bg-neutral-900 relative">
                      <img
                        src={product.image}
                        alt={isAr ? product.nameAr : product.nameEn}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <div className="flex items-center gap-1 text-gold-400 mb-2">
                        <Star className="h-3.5 w-3.5 fill-gold-400 text-gold-400" />
                        <span className="text-xs font-bold font-jakarta">{product.rating}</span>
                        <span className="text-[11px] text-neutral-500 font-jakarta">({product.reviewsCount})</span>
                      </div>

                      <h3 className={`text-lg font-bold text-white group-hover:text-gold-400 transition-colors duration-300 ${isAr ? 'font-amiri text-xl font-bold' : 'font-cinzel text-md'}`}>
                        {isAr ? product.nameAr : product.nameEn}
                      </h3>
                      
                      <p className={`mt-2 text-xs text-neutral-400 line-clamp-2 h-8 ${isAr ? 'font-amiri text-sm leading-relaxed' : 'font-jakarta'}`}>
                        {isAr ? product.descriptionAr : product.descriptionEn}
                      </p>

                      {/* Specs Tags */}
                      <div className="mt-4 flex flex-wrap gap-2 text-[10px] font-jakarta">
                        <span className="rounded-full bg-emerald-950/40 border border-emerald-900/30 px-2 py-0.5 text-emerald-300 flex items-center gap-1">
                          <Ruler className="h-2.5 w-2.5" />
                          {product.beadCount} {isAr ? 'خرزة' : 'Beads'}
                        </span>
                        <span className="rounded-full bg-neutral-900/40 border border-neutral-800/50 px-2 py-0.5 text-neutral-300">
                          {isAr ? product.colorNameAr : product.colorNameEn}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Pricing and Buying Controls */}
                  <div className="p-5 pt-0 border-t border-neutral-900/50 mt-4">
                    <div className="flex items-center justify-between py-3">
                      <span className="text-xs text-neutral-400 font-jakarta">{isAr ? 'السعر الثابت' : 'Flat Price'}</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-xs text-gold-400 font-bold font-jakarta">{product.currency}</span>
                        <span className="text-2xl font-black text-white font-jakarta">{product.price.toFixed(2)}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-5 gap-2 mt-2">
                      {/* Details Info Button */}
                      <button
                        onClick={() => {
                          setSelectedProduct(product);
                          setOrderQuantity(1);
                        }}
                        className="col-span-1 flex items-center justify-center rounded-xl border border-neutral-800 bg-neutral-950/40 hover:bg-neutral-900 hover:border-neutral-700 text-neutral-400 hover:text-white transition-all duration-300 cursor-pointer"
                        title={isAr ? 'تفاصيل أكثر' : 'More Details'}
                      >
                        <Info className="h-4 w-4" />
                      </button>

                      {/* Buy Now WhatsApp Button */}
                      <button
                        onClick={() => handleQuickOrder(product)}
                        className="col-span-4 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-emerald-950/10 active:scale-95 transition-all duration-300 cursor-pointer"
                      >
                        <MessageCircle className="h-4 w-4 fill-white text-emerald-600 group-hover:text-white" />
                        <span className={isAr ? 'font-amiri text-sm font-bold' : 'font-jakarta'}>
                          {isAr ? 'طلب سريع عبر واتساب' : 'Quick Order'}
                        </span>
                      </button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Product Details & Ordering Dialog */}
        <AnimatePresence>
          {selectedProduct && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProduct(null)}
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              />

              {/* Dialog Panel */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-gold-900/30 bg-neutral-950 p-6 md:p-8 text-left shadow-2xl z-10"
              >
                {/* Glowing accents */}
                <div className="absolute top-0 right-0 h-[100px] w-[100px] rounded-full bg-gold-400/5 blur-[40px]" />

                <div className={`flex flex-col md:flex-row gap-6 ${isAr ? 'md:flex-row-reverse text-right' : 'text-left'}`}>
                  {/* Product Image preview */}
                  <div className="w-full md:w-1/2 aspect-square rounded-xl overflow-hidden border border-neutral-900 relative bg-neutral-900">
                    <img
                      src={selectedProduct.image}
                      alt={isAr ? selectedProduct.nameAr : selectedProduct.nameEn}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Details content */}
                  <div className="w-full md:w-1/2 flex flex-col justify-between">
                    <div>
                      {/* Badge / Header */}
                      <div className={`flex items-center gap-2 ${isAr ? 'justify-start flex-row-reverse' : 'justify-start'} mb-3`}>
                        <span className="rounded-full bg-gold-400/10 border border-gold-400/20 px-2.5 py-0.5 text-[10px] font-bold text-gold-400 font-jakarta">
                          Flat RM 15.00
                        </span>
                        <div className="flex items-center gap-0.5 text-gold-400">
                          <Star className="h-3 w-3 fill-gold-400" />
                          <span className="text-[11px] font-bold font-jakarta">{selectedProduct.rating}</span>
                        </div>
                      </div>

                      <h3 className={`text-2xl font-bold text-white ${isAr ? 'font-amiri text-3xl font-bold' : 'font-cinzel'}`}>
                        {isAr ? selectedProduct.nameAr : selectedProduct.nameEn}
                      </h3>

                      <p className={`mt-4 text-xs text-neutral-300 leading-relaxed ${isAr ? 'font-amiri text-base leading-relaxed' : 'font-jakarta'}`}>
                        {isAr ? selectedProduct.descriptionAr : selectedProduct.descriptionEn}
                      </p>

                      {/* Spec table */}
                      <div className="mt-5 space-y-2 text-xs border-t border-b border-neutral-900 py-4 font-jakarta">
                        <div className={`flex justify-between ${isAr ? 'flex-row-reverse' : ''}`}>
                          <span className="text-neutral-500">{isAr ? 'عدد الخرز' : 'Bead Count'}</span>
                          <span className="text-white font-semibold">{selectedProduct.beadCount} {isAr ? 'خرزة' : 'Beads'}</span>
                        </div>
                        <div className={`flex justify-between ${isAr ? 'flex-row-reverse' : ''}`}>
                          <span className="text-neutral-500">{isAr ? 'المادة المصنعة' : 'Material'}</span>
                          <span className="text-white font-semibold">{isAr ? selectedProduct.materialAr : selectedProduct.materialEn}</span>
                        </div>
                        <div className={`flex justify-between ${isAr ? 'flex-row-reverse' : ''}`}>
                          <span className="text-neutral-500">{isAr ? 'موقع المتجر' : 'Location'}</span>
                          <span className="text-white font-semibold">{isAr ? 'أرادمنسارا، سيلانجور' : 'Ara Damansara, Selangor'}</span>
                        </div>
                      </div>
                    </div>

                    {/* Quantity & Ordering actions */}
                    <div className="mt-6">
                      <div className={`flex items-center justify-between mb-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                        <span className="text-xs text-neutral-400 font-jakarta">{isAr ? 'الكمية' : 'Quantity'}</span>
                        <div className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 rounded-lg p-1">
                          <button
                            onClick={() => setOrderQuantity(Math.max(1, orderQuantity - 1))}
                            className="h-6 w-6 flex items-center justify-center text-neutral-400 hover:text-white rounded bg-neutral-950 hover:bg-neutral-800 cursor-pointer text-xs font-bold"
                          >
                            -
                          </button>
                          <span className="w-8 text-center text-xs font-bold text-white font-jakarta">{orderQuantity}</span>
                          <button
                            onClick={() => setOrderQuantity(orderQuantity + 1)}
                            className="h-6 w-6 flex items-center justify-center text-neutral-400 hover:text-white rounded bg-neutral-950 hover:bg-neutral-800 cursor-pointer text-xs font-bold"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Total */}
                      <div className={`flex items-center justify-between mb-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                        <span className="text-xs text-neutral-400 font-jakarta">{isAr ? 'المجموع الإجمالي' : 'Total Price'}</span>
                        <span className="text-lg font-black text-gold-400 font-jakarta">RM {(selectedProduct.price * orderQuantity).toFixed(2)}</span>
                      </div>

                      <div className="flex gap-2">
                        {/* Cancel Button */}
                        <button
                          onClick={() => setSelectedProduct(null)}
                          className="flex-1 py-2.5 rounded-xl border border-neutral-800 hover:bg-neutral-900 text-neutral-400 hover:text-white text-xs font-bold transition-all duration-300 cursor-pointer text-center font-jakarta"
                        >
                          {isAr ? 'إلغاء' : 'Close'}
                        </button>

                        {/* WhatsApp order link */}
                        <a
                          href={getWhatsAppLink(selectedProduct, orderQuantity)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-2 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-bold text-xs shadow-lg flex items-center justify-center gap-2 transition-all duration-300"
                        >
                          <MessageCircle className="h-4 w-4 fill-white text-emerald-600" />
                          <span className={isAr ? 'font-amiri text-sm font-bold' : 'font-jakarta'}>
                            {isAr ? 'طلب وشراء عبر واتساب' : 'Purchase on WhatsApp'}
                          </span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
