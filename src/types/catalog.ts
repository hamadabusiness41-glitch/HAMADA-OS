export enum ProductCategory {
  ALL = "All",
  SKINCARE = "Skincare",
  FRAGRANCE = "Fragrance",
  LOUNGEWEAR = "Silk & Robes",
  ACCESSORIES = "Hair & Rituals"
}

export enum ServiceCategory {
  ALL = "All",
  FACIAL = "Facial & Glow",
  HAIR = "Hair Styling",
  HAMMAM_SPA = "Hammam & Spa",
  NAILS_HENNA = "Nails & Henna",
  BRIDAL = "Bridal Suite"
}

export enum ServiceMode {
  AT_HOME = "At-Home Concierge",
  IN_STUDIO = "Boutique Sanctuary"
}

export enum BookingStatus {
  CONFIRMED = "Confirmed",
  COMPLETED = "Completed",
  CANCELLED = "Cancelled"
}

export enum OrderStatus {
  CONFIRMED = "Confirmed",
  PREPARING = "Gift Wrapping",
  OUT_FOR_DELIVERY = "Out for Delivery"
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  description: string;
  keyNotes: string[];
  variants: string[];
  imageKey: string;
  isFeatured?: boolean;
  isBundle?: boolean;
}

export interface WomenService {
  id: string;
  name: string;
  subtitle: string;
  category: ServiceCategory;
  price: number;
  durationMinutes: number;
  rating: number;
  reviewCount: number;
  description: string;
  highlights: string[];
  supportsHomeVisit: boolean;
  supportsStudio: boolean;
  specialists: string[];
  imageKey: string;
  isSignature?: boolean;
}

export interface CartItem {
  id: number;
  productId: string;
  productName: string;
  variant: string;
  unitPrice: number;
  quantity: number;
  imageKey: string;
}

export interface Booking {
  id: number;
  serviceId: string;
  serviceName: string;
  categoryName: string;
  specialistName: string;
  serviceMode: string;
  dateLabel: string;
  timeSlot: string;
  price: number;
  durationMinutes: number;
  notes: string;
  status: BookingStatus;
  createdAt: number;
}

export interface Order {
  id: number;
  orderNumber: string;
  itemsSummary: string;
  itemCount: number;
  subtotal: number;
  discountAmount: number;
  giftWrapFee: number;
  totalAmount: number;
  promoCode: string;
  deliveryAddress: string;
  paymentMethod: string;
  giftWrapped: boolean;
  status: OrderStatus;
  createdAt: number;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  defaultAddress: string;
  pamperPoints: number;
  isDarkMode: boolean;
  notificationsEnabled: boolean;
}

export const PROMO_CODES: Record<string, number> = {
  "DALAA15": 0.15,
  "WELCOME10": 0.10,
  "GLOW20": 0.20
};

export const TIME_SLOTS = [
  "10:00 AM",
  "11:30 AM",
  "02:00 PM",
  "04:30 PM",
  "06:30 PM"
];

export const SEED_PRODUCTS: Product[] = [
  {
    id: "prod_rose_saffron_serum",
    name: "Damask Rose & Saffron Elixir",
    subtitle: "Illuminating Botanical Facial Oil",
    category: ProductCategory.SKINCARE,
    price: 68.0,
    originalPrice: 82.0,
    rating: 4.9,
    reviewCount: 318,
    description: "Cold-pressed Taif & Damask rosehip oil infused with Kashmiri saffron threads to visibly brighten, deeply nourish, and restore dewy radiance overnight.",
    keyNotes: ["Damask Rose", "Saffron Threads", "Squalane", "Vitamin E"],
    variants: ["30 ml", "50 ml"],
    imageKey: "product_skincare",
    isFeatured: true
  },
  {
    id: "prod_blush_silk_robe",
    name: "Mulberry Silk Atelier Robe",
    subtitle: "22-Momme Blush Loungewear Kimono",
    category: ProductCategory.LOUNGEWEAR,
    price: 145.0,
    originalPrice: 175.0,
    rating: 4.9,
    reviewCount: 194,
    description: "Fluid, breathable Grade-6A mulberry silk kimono tailored with French seams, wide draped sleeves, and a detachable waist tie for effortless mornings.",
    keyNotes: ["100% Mulberry Silk", "French Seams", "Hypoallergenic"],
    variants: ["S / M", "M / L", "L / XL"],
    imageKey: "product_fashion",
    isFeatured: true
  },
  {
    id: "prod_oud_velvet_mist",
    name: "Velvet Rose & White Musk Mist",
    subtitle: "Alcohol-Free Hair & Body Parfum",
    category: ProductCategory.FRAGRANCE,
    price: 54.0,
    rating: 4.8,
    reviewCount: 247,
    description: "A lingering veil of crushed peony, warm amberwood, and soft white musk crafted to scent skin and hair without drying.",
    keyNotes: ["Peony", "Amberwood", "White Musk", "Silk Protein"],
    variants: ["50 ml", "100 ml"],
    imageKey: "hero_pamper",
    isFeatured: true
  },
  {
    id: "prod_pearl_hair_clip",
    name: "Freshwater Pearl Blossom Pin",
    subtitle: "Hand-Wired Gold Brass Hair Clip",
    category: ProductCategory.ACCESSORIES,
    price: 38.0,
    rating: 4.9,
    reviewCount: 128,
    description: "Delicate baroque freshwater pearls woven onto 18k gold-plated brass wire—adds luminous elegance to soft waves or sleek chignons.",
    keyNotes: ["Freshwater Pearls", "18k Gold Plate", "Tarnish Resistant"],
    variants: ["Ivory Pearl", "Rose Tint"],
    imageKey: "product_fashion"
  },
  {
    id: "prod_hammam_ritual_set",
    name: "Evening Dalaa Ritual Box",
    subtitle: "Serum, Silk Scarf & Rose Soy Candle",
    category: ProductCategory.SKINCARE,
    price: 124.0,
    originalPrice: 152.0,
    rating: 5.0,
    reviewCount: 165,
    description: "Our signature three-piece self-care gift curation featuring the 30 ml Saffron Elixir, a pure blush silk headband scarf, and hand-poured Damascus rose candle.",
    keyNotes: ["3-Piece Set", "Gift Box Included", "Save 18%"],
    variants: ["Classic Rose", "Amber Oud"],
    imageKey: "hero_pamper",
    isFeatured: true,
    isBundle: true
  },
  {
    id: "prod_orange_blossom_toner",
    name: "Neroli & Rosewater Dew Mist",
    subtitle: "Soothing Hydrating Essence",
    category: ProductCategory.SKINCARE,
    price: 36.0,
    rating: 4.7,
    reviewCount: 203,
    description: "Steam-distilled Moroccan orange blossom and Damask rose hydrosol enriched with panthenol to calm redness and prep skin for serums.",
    keyNotes: ["Neroli Hydrosol", "Panthenol B5", "Zero Alcohol"],
    variants: ["100 ml", "200 ml"],
    imageKey: "product_skincare"
  },
  {
    id: "prod_silk_sleep_set",
    name: "Silk Pillowcase & Eye Mask Duo",
    subtitle: "Anti-Frizz & Crease-Free Beauty Sleep",
    category: ProductCategory.LOUNGEWEAR,
    price: 79.0,
    rating: 4.8,
    reviewCount: 289,
    description: "Reduces overnight friction on curls and delicate eye skin while locking in evening skincare.",
    keyNotes: ["22-Momme Silk", "Hidden Zipper", "Gift Pouch"],
    variants: ["Rose Quartz", "Champagne"],
    imageKey: "product_fashion",
    isBundle: true
  },
  {
    id: "prod_cardamom_vanilla_oil",
    name: "Warm Cardamom & Vanilla Body Oil",
    subtitle: "Satin-Finish Dry Shimmer Oil",
    category: ProductCategory.FRAGRANCE,
    price: 58.0,
    rating: 4.9,
    reviewCount: 142,
    description: "Lightweight sweet almond and argan dry oil scented with spiced green cardamom, Madagascar vanilla bean, and warm sandalwood.",
    keyNotes: ["Sweet Almond", "Argan", "Cardamom", "Vanilla"],
    variants: ["100 ml"],
    imageKey: "product_skincare"
  }
];

export const SEED_SERVICES: WomenService[] = [
  {
    id: "svc_royal_hammam",
    name: "Royal Rose & Rhassoul Hammam",
    subtitle: "75-min Purifying Steam & Silk Exfoliation",
    category: ServiceCategory.HAMMAM_SPA,
    price: 135.0,
    durationMinutes: 75,
    rating: 4.9,
    reviewCount: 412,
    description: "Traditional eucalyptus black soap cleanse, kessa glove exfoliation, mineral-rich Atlas rhassoul clay wrap, and warm rosewater drench.",
    highlights: ["Organic Black Soap", "Atlas Clay Mask", "Rose Tea Service"],
    supportsHomeVisit: false,
    supportsStudio: true,
    specialists: ["Noura Haddad", "Hana Al-Suwaidi"],
    imageKey: "service_spa",
    isSignature: true
  },
  {
    id: "svc_saffron_glow_facial",
    name: "Saffron Glass-Skin Sculpt Facial",
    subtitle: "60-min Lymphatic Gua Sha & Botanical Lift",
    category: ServiceCategory.FACIAL,
    price: 115.0,
    durationMinutes: 60,
    rating: 5.0,
    reviewCount: 298,
    description: "Deep double cleanse, enzyme peel, rose-quartz lymphatic facial sculpting, and concentrated saffron-peptide infusion for instant luminosity.",
    highlights: ["Buccal & Gua Sha", "LED Red Light", "Zero Downtime"],
    supportsHomeVisit: true,
    supportsStudio: true,
    specialists: ["Layla Al-Mansour", "Maha Al-Khatib"],
    imageKey: "product_skincare",
    isSignature: true
  },
  {
    id: "svc_silk_blowout",
    name: "Signature Silk Blowout & Gloss",
    subtitle: "50-min Botanical Mask & Voluminous Style",
    category: ServiceCategory.HAIR,
    price: 72.0,
    durationMinutes: 50,
    rating: 4.8,
    reviewCount: 356,
    description: "Argan scalp massage, warm keratin-silk hair mask, and bouncy salon-grade round-brush blowout finished with pearl shine mist.",
    highlights: ["Scalp Massage", "Heat Protection", "Long-Hold Finish"],
    supportsHomeVisit: true,
    supportsStudio: true,
    specialists: ["Salma Kareem", "Dina Farouk"],
    imageKey: "service_spa",
    isSignature: true
  },
  {
    id: "svc_russian_manicure",
    name: "Velvet Rose Gel Mani & Pedi",
    subtitle: "70-min Precision Cuticle Care & Spa Soak",
    category: ServiceCategory.NAILS_HENNA,
    price: 84.0,
    durationMinutes: 70,
    rating: 4.9,
    reviewCount: 264,
    description: "E-file cuticle refinement, rose-petal foot soak, shea butter hand wrap, and sheer blush builder gel for weeks of chip-free gloss.",
    highlights: ["HEMA-Free Gel", "Rose Petal Soak", "Sterile Tools"],
    supportsHomeVisit: true,
    supportsStudio: true,
    specialists: ["Yasmine Darwish", "Rana Nabil"],
    imageKey: "hero_pamper"
  },
  {
    id: "svc_bridal_henna_prep",
    name: "Bridal Dalaa Pamper Suite",
    subtitle: "150-min Full Head-to-Toe Pre-Event Ritual",
    category: ServiceCategory.BRIDAL,
    price: 285.0,
    durationMinutes: 150,
    rating: 5.0,
    reviewCount: 119,
    description: "Private suite indulgence combining our Saffron Sculpt Facial, Velvet Mani-Pedi, Silk Hair Gloss, and champagne-tea hospitality.",
    highlights: ["Private Suite", "2 Specialists", "Complimentary Gift Box"],
    supportsHomeVisit: true,
    supportsStudio: true,
    specialists: ["Layla Al-Mansour", "Salma Kareem", "Yasmine Darwish"],
    imageKey: "service_spa",
    isSignature: true
  },
  {
    id: "svc_aromatherapy_massage",
    name: "Warm Candle Aromatherapy Massage",
    subtitle: "60-min Deep Restorative Women-Only Ritual",
    category: ServiceCategory.HAMMAM_SPA,
    price: 105.0,
    durationMinutes: 60,
    rating: 4.9,
    reviewCount: 221,
    description: "Melted botanical shea & neroli massage oil poured warm along tense shoulders and back for deep nervous-system calm.",
    highlights: ["Female Therapists Only", "Warm Shea Oil", "Heated Bed"],
    supportsHomeVisit: true,
    supportsStudio: true,
    specialists: ["Noura Haddad", "Hana Al-Suwaidi"],
    imageKey: "hero_pamper"
  }
];

export function getImageUrl(imageKey: string): string {
  switch (imageKey) {
    case "hero_pamper":
      return "/images/img_hero_pamper.jpg";
    case "product_skincare":
      return "/images/img_product_skincare.jpg";
    case "product_fashion":
      return "/images/img_product_fashion.jpg";
    case "service_spa":
      return "/images/img_service_spa.jpg";
    default:
      return "/images/img_product_skincare.jpg";
  }
}
