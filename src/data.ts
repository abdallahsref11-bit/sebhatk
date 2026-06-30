export interface Product {
  id: string;
  nameAr: string;
  nameEn: string;
  color: string;
  colorNameAr: string;
  colorNameEn: string;
  price: number;
  currency: string;
  image: string;
  descriptionAr: string;
  descriptionEn: string;
  beadCount: number;
  materialAr: string;
  materialEn: string;
  rating: number;
  reviewsCount: number;
  badgeAr?: string;
  badgeEn?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "red-sultani",
    nameAr: "سبحة العقيق القرمزي - سلطاني",
    nameEn: "Sultani Crimson Red Tasbih",
    color: "red",
    colorNameAr: "أحمر قرمزي شفاف",
    colorNameEn: "Crimson Red Translucent",
    price: 15.00,
    currency: "RM",
    image: "/src/assets/images/beads_red_1782837697427.jpg",
    descriptionAr: "خرز عقيق قرمزي شفاف ومصقول بعناية، يعكس الضوء بنعومة بالغة ومزين بقرص وعقدة فضية تقليدية لضمان أقصى درجات الفخامة والراحة أثناء الذكر.",
    descriptionEn: "Hand-polished translucent crimson red beads with subtle light refraction, adorned with a traditional silver filigree knot tassel for unparalleled luxury and tactile comfort.",
    beadCount: 33,
    materialAr: "أكريليك كريستالي معالج وفضة استرلينية",
    materialEn: "Premium Treated Acrylic & Sterling Silver",
    rating: 4.9,
    reviewsCount: 124,
    badgeAr: "الأكثر مبيعاً",
    badgeEn: "Best Seller"
  },
  {
    id: "white-nura",
    nameAr: "سبحة اللؤلؤ الأبيض - النورانية",
    nameEn: "Nura Pearl White Tasbih",
    color: "white",
    colorNameAr: "أبيض لؤلؤي رخامي",
    colorNameEn: "Milky Pearl White",
    price: 15.00,
    currency: "RM",
    image: "/src/assets/images/beads_white_1782837712116.jpg",
    descriptionAr: "خرز أبيض لؤلؤي ناصع يرمز للنقاء والصفاء، مصقول بشكل دائري متناسق تماماً ومزين بشراشيب فضية منقوشة بأرقى الرموز الإسلامية الفخمة.",
    descriptionEn: "Lustrous, pure white beads with a subtle marble-like glaze symbolizing peace and purity, meticulously aligned and finished with an ornate silver tassel.",
    beadCount: 33,
    materialAr: "أكريليك لؤلؤي مصقول وفضة استرلينية",
    materialEn: "Polished Pearl Resin & Sterling Silver",
    rating: 4.8,
    reviewsCount: 98,
    badgeAr: "الأكثر طلباً",
    badgeEn: "Most Requested"
  },
  {
    id: "brown-andalus",
    nameAr: "سبحة الكهرمان العسلي - الأندلسية",
    nameEn: "Andalus Amber Brown Tasbih",
    color: "brown",
    colorNameAr: "بني كهرماني عسلي",
    colorNameEn: "Amber Honey Brown",
    price: 15.00,
    currency: "RM",
    image: "/src/assets/images/beads_brown_1782837762782.jpg",
    descriptionAr: "سبحة من راتنج الكهرمان الفخم باللون البني العسلي الدافئ، تمنحك شعوراً بالدفء العضوي والأصالة التاريخية بفضل بريقها العميق وتصميمها الكلاسيكي المتقن.",
    descriptionEn: "Deep, honey-tinted amber resin beads providing a warm organic weight and heritage-rich aesthetic, reflecting centuries of Islamic artistic excellence.",
    beadCount: 33,
    materialAr: "راتنج كهرماني مصفى وفضة معالجة",
    materialEn: "Refined Amber Resin & Sterling Silver",
    rating: 5.0,
    reviewsCount: 81,
    badgeAr: "موصى به",
    badgeEn: "Highly Recommended"
  },
  {
    id: "coffee-ruh",
    nameAr: "سبحة المرمر الرخامي - الروحانية",
    nameEn: "Al-Ruh Coffee Gray Tasbih",
    color: "coffee",
    colorNameAr: "رمادي رخامي متموج",
    colorNameEn: "Marbled Coffee Gray",
    price: 15.00,
    currency: "RM",
    image: "/src/assets/images/beads_coffee_lux_1782838873888.jpg",
    descriptionAr: "سبحة استثنائية بلون القهوة الرمادي المتموج بنقوش رخامية دخانية فريدة من نوعها، تجمع بين الطابع العصري الأنيق والروحانية السامية.",
    descriptionEn: "An exceptional coffee-grey bead set featuring unique marbleized charcoal swirls, presenting a sophisticated, contemporary look while maintaining traditional spiritual values.",
    beadCount: 33,
    materialAr: "حجر مرمر معالج وفضة استرلينية",
    materialEn: "Processed Marbled Stone & Sterling Silver",
    rating: 4.9,
    reviewsCount: 112,
    badgeAr: "جديد",
    badgeEn: "New Arrival"
  }
];

export interface Dhikr {
  id: string;
  arabic: string;
  english: string;
  meaningAr: string;
  meaningEn: string;
}

export const DHIKR_LIST: Dhikr[] = [
  {
    id: "subhanallah",
    arabic: "سُبْحَانَ اللَّهِ",
    english: "Subhan'Allah",
    meaningAr: "تنزيهاً لله وتقديساً له عن كل نقص",
    meaningEn: "Glory be to Allah (Free is He of all imperfections)"
  },
  {
    id: "alhamdulillah",
    arabic: "الْحَمْدُ لِلَّهِ",
    english: "Alhamdulillah",
    meaningAr: "ثناءً على الله بنعمه الظاهرة والباطنة",
    meaningEn: "Praise be to Allah (All gratitude belongs to Him)"
  },
  {
    id: "allahuakbar",
    arabic: "اللَّهُ أَكْبَرُ",
    english: "Allahu Akbar",
    meaningAr: "إقراراً بعظمة الخالق وأنه أكبر من كل شيء",
    meaningEn: "Allah is the Greatest (Greater than any worry or thing)"
  },
  {
    id: "astaghfirullah",
    arabic: "أَسْتَغْفِرُ اللَّهَ",
    english: "Astaghfirullah",
    meaningAr: "طلباً للمغفرة والرحمة والصفح الجميل",
    meaningEn: "I seek forgiveness from Allah"
  }
];

export const STORE_LOCATION = {
  addressAr: "المحيط الهادئ (الباسيفيك)، أرادمنسارا، بيتالنج جايا، سيلانجور، ماليزيا",
  addressEn: "The Pacific, Ara Damansara, Petaling Jaya, Selangor, Malaysia",
  gmapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.9482705139474!2d101.5714316!3d3.1083984!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc4dbfe728a071%3A0x9584749f7e8a4a51!2sPacific%20Place%20%40%20Ara%20Damansara!5e0!3m2!1sen!2smy!4v1719741289352!5m2!1sen!2smy",
  phone: "+60 11-2877 8837",
  whatsapp: "https://wa.me/601128778837?text=السلام%20عليكم%2C%20أريد%20طلب%20سبحة%20فاخرة%20من%20موقعكم%20بقيمة%2015%20رينجت",
  hoursAr: "الأحد - السبت: 9:00 صباحاً - 10:00 مساءً",
  hoursEn: "Sunday - Saturday: 9:00 AM - 10:00 PM"
};
