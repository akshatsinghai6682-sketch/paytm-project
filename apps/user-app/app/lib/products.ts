export type Product = {
  id: string;
  name: string;
  category: "electronics" | "fashion" | "vouchers" | "essentials";
  tag: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  iconBg: string;
  icon: string;
  description: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Apple AirPods Pro (2nd Gen)",
    category: "electronics",
    tag: "Best Seller",
    price: 249,
    originalPrice: 299,
    rating: 4.9,
    reviews: 1240,
    iconBg: "from-blue-500/20 to-indigo-500/20 text-blue-600",
    icon: "🎧",
    description: "Active Noise Cancellation, Transparency mode, and Spatial Audio.",
  },
  {
    id: "p2",
    name: "Amazon Pay Gift Card ₹100",
    category: "vouchers",
    tag: "Instant Delivery",
    price: 95,
    originalPrice: 100,
    rating: 4.8,
    reviews: 8400,
    iconBg: "from-amber-500/20 to-orange-500/20 text-amber-600",
    icon: "🎁",
    description: "Instant digital voucher redeemable on Amazon.in across 10M+ products.",
  },
  {
    id: "p3",
    name: "Nike Air Zoom Pegasus 40",
    category: "fashion",
    tag: "Trending",
    price: 180,
    originalPrice: 220,
    rating: 4.7,
    reviews: 620,
    iconBg: "from-purple-500/20 to-pink-500/20 text-purple-600",
    icon: "👟",
    description: "Responsive cushioning for everyday road running and lightweight comfort.",
  },
  {
    id: "p4",
    name: "Starbucks e-Gift Voucher",
    category: "vouchers",
    tag: "Flat 10% Off",
    price: 45,
    originalPrice: 50,
    rating: 4.9,
    reviews: 3100,
    iconBg: "from-emerald-500/20 to-teal-500/20 text-emerald-600",
    icon: "☕",
    description: "Enjoy your favorite artisanal brew and bites at any Starbucks outlet.",
  },
  {
    id: "p5",
    name: "Anker 65W Fast Charger",
    category: "electronics",
    tag: "Tech Pick",
    price: 40,
    originalPrice: 55,
    rating: 4.8,
    reviews: 1890,
    iconBg: "from-cyan-500/20 to-blue-500/20 text-cyan-600",
    icon: "⚡",
    description: "High-speed GaN III charging for MacBook, iPhone, and Android devices.",
  },
  {
    id: "p6",
    name: "Cult.fit 1-Month Pass",
    category: "essentials",
    tag: "Exclusive",
    price: 75,
    originalPrice: 120,
    rating: 4.6,
    reviews: 430,
    iconBg: "from-rose-500/20 to-red-500/20 text-rose-600",
    icon: "🏋️",
    description: "Unlimited access to gym sessions, yoga classes, and premium workouts.",
  },
  {
    id: "p7",
    name: "Swiggy Gourmet Voucher ₹50",
    category: "vouchers",
    tag: "Hot Deal",
    price: 42,
    originalPrice: 50,
    rating: 4.8,
    reviews: 5200,
    iconBg: "from-orange-500/20 to-red-500/20 text-orange-600",
    icon: "🍔",
    description: "Order from top-rated restaurants and gourmet food stores with instant discount.",
  },
  {
    id: "p8",
    name: "Logitech MX Master 3S",
    category: "electronics",
    tag: "Top Rated",
    price: 110,
    originalPrice: 135,
    rating: 4.9,
    reviews: 2150,
    iconBg: "from-slate-500/20 to-gray-500/20 text-slate-700",
    icon: "🖱️",
    description: "Quiet clicks, 8K DPI sensor, and hyper-fast MagSpeed electromagnetic scroll.",
  },
];
