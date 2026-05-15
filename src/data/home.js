import {
  Code2,
  Smartphone,
  ShoppingBag,
  Wallet,
  LineChart,
  Cog,
  Shield,
  Zap,
} from "lucide-react";

export const TRUST_ITEMS = [
  { label: "Web & Mobile", icon: Code2 },
  { label: "Fintech", icon: Wallet },
  { label: "Trading Platforms", icon: LineChart },
  { label: "E-commerce", icon: ShoppingBag },
  { label: "Custom Software", icon: Cog },
  { label: "Secure & Scalable", icon: Shield },
];

export const HOME_STATS = [
  { n: "₹4,999", l: "Starting price for premium websites" },
  { n: "5 Days", l: "Average delivery for landing pages" },
  { n: "20+", l: "Digital solutions delivered" },
  { n: "24/7", l: "Technical support included" },
];

export const HOME_SERVICES = [
  {
    icon: Code2,
    title: "Web Development",
    desc: "Fast, responsive, SEO-friendly websites and SaaS apps built on modern stacks.",
    color: "from-indigo-500 to-blue-500",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "Android, iOS, and cross-platform apps with smooth performance and clean UI.",
    color: "from-violet-500 to-fuchsia-500",
  },
  {
    icon: ShoppingBag,
    title: "E-commerce Development",
    desc: "End-to-end stores with cart, checkout, payments, inventory, and admin.",
    color: "from-rose-500 to-pink-500",
  },
  {
    icon: Wallet,
    title: "Fintech & Payment Systems",
    desc: "Wallets, pay-in/pay-out, KYC, settlements — secure and admin-controlled.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: LineChart,
    title: "Trading Platform Development",
    desc: "Live charts, order flow, positions, PnL, websocket updates, admin control.",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: Cog,
    title: "Custom Software Solutions",
    desc: "CRM, ERP, dashboards, and bespoke tools that match your workflow.",
    color: "from-blue-500 to-cyan-500",
  },
];

export const VALUE_PROPS = [
  {
    icon: Wallet,
    badge: "Affordable",
    t: "Indian pricing, global quality",
    d: "Websites starting at ₹4,999. Business projects from ₹14,999. Pay 5–10× less than overseas agencies — same modern stack.",
    color: "from-emerald-500 to-teal-500",
    bg: "from-emerald-50 to-teal-50",
    border: "border-emerald-100",
  },
  {
    icon: Zap,
    badge: "Fast",
    t: "Shipped in days, not months",
    d: "Landing pages live in 3–5 days. Business websites in 7–10. E-commerce stores in 15–20. We don't believe in dragged-out timelines.",
    color: "from-amber-500 to-orange-500",
    bg: "from-amber-50 to-orange-50",
    border: "border-amber-100",
  },
  {
    icon: Shield,
    badge: "Transparent",
    t: "What we quote is what you pay",
    d: "Fixed quotes for fixed scope. No surprise invoices, no hourly trickery. One clear price, milestone-based payments.",
    color: "from-indigo-500 to-violet-500",
    bg: "from-indigo-50 to-violet-50",
    border: "border-indigo-100",
  },
];

export const PRICE_HIGHLIGHTS = [
  { k: "Landing page", v: "From ₹4,999", t: "3–5 days" },
  { k: "Business website", v: "From ₹14,999", t: "7–10 days" },
  { k: "E-commerce store", v: "From ₹29,999", t: "15–20 days" },
];

export const QUICK_PROCESS = [
  { n: "01", t: "Discovery", d: "Understand goals, users, and constraints." },
  { n: "02", t: "Design", d: "Wireframes, prototypes, brand-aligned UI." },
  { n: "03", t: "Build", d: "Clean, scalable code — sprint by sprint." },
  { n: "04", t: "Launch", d: "Test, deploy, and support post-launch." },
];
