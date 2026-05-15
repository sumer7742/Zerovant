import { useNavigate } from "react-router-dom";
import {
  CheckCircle2,
  Zap,
  Shield,
  Headphones,
  Sparkles,
  Check,
  ArrowRight,
} from "lucide-react";

import Reveal from "../components/common/Reveal.jsx";
import BackdropOrnaments from "../components/common/BackdropOrnaments.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import FAQSection from "../components/sections/FAQSection.jsx";
import CTASection from "../components/sections/CTASection.jsx";

import { PRICING_PLANS } from "../data/pricing.js";

const PRICING_BADGES = [
  { icon: CheckCircle2, label: "Fixed-price quotes", color: "emerald" },
  { icon: Zap, label: "Fast delivery", color: "indigo" },
  { icon: Shield, label: "No hidden costs", color: "violet" },
  { icon: Headphones, label: "Free 30-day support", color: "amber" },
];

const BADGE_COLORS = {
  emerald: "bg-emerald-50 border-emerald-100 text-emerald-700",
  indigo: "bg-indigo-50 border-indigo-100 text-indigo-700",
  violet: "bg-violet-50 border-violet-100 text-violet-700",
  amber: "bg-amber-50 border-amber-100 text-amber-700",
};

const PricingPage = () => {
  const navigate = useNavigate();

  return (
    <div>
      <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-20 px-5 sm:px-8 overflow-hidden">
        <BackdropOrnaments />
        <div className="relative max-w-7xl mx-auto">
          <Reveal>
            <SectionHeading
              eyebrow="Pricing in INR · GST extra"
              title="India's most affordable software pricing"
              subtitle="Premium development at startup-friendly Indian rates. Fixed quotes. No hidden costs. Most projects delivered in days, not months."
            />
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {PRICING_BADGES.map((b) => (
                <span
                  key={b.label}
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold ${
                    BADGE_COLORS[b.color]
                  }`}
                >
                  <b.icon size={13} /> {b.label}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-12 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {PRICING_PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 70}>
              <div
                className={`relative h-full rounded-3xl p-7 transition-all hover:-translate-y-1 ${
                  p.featured
                    ? "bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-2xl shadow-indigo-500/30"
                    : "bg-white border border-slate-200 hover:border-indigo-200 hover:shadow-lg"
                }`}
              >
                {p.badge && (
                  <span
                    className={`absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold shadow-md ${
                      p.featured
                        ? "bg-white text-indigo-700"
                        : "bg-gradient-to-r from-amber-500 to-orange-500 text-white"
                    }`}
                  >
                    <Sparkles size={11} /> {p.badge}
                  </span>
                )}
                <h3
                  className={`font-display text-xl font-bold ${
                    p.featured ? "text-white" : "text-slate-900"
                  }`}
                >
                  {p.name}
                </h3>
                <p
                  className={`mt-1.5 text-sm leading-relaxed ${
                    p.featured ? "text-white/85" : "text-slate-600"
                  }`}
                >
                  {p.tagline}
                </p>
                <div className="mt-6 flex items-baseline gap-1.5">
                  <span
                    className={`font-display text-4xl font-bold ${
                      p.featured ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {p.price}
                  </span>
                  <span
                    className={`text-xs ${
                      p.featured ? "text-white/75" : "text-slate-500"
                    }`}
                  >
                    {p.priceLabel}
                  </span>
                </div>
                <div
                  className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                    p.featured
                      ? "bg-white/20 backdrop-blur border border-white/30 text-white"
                      : "bg-emerald-50 border border-emerald-100 text-emerald-700"
                  }`}
                >
                  <Zap
                    size={11}
                    className={p.featured ? "" : "fill-emerald-600"}
                  />
                  Delivered in {p.delivery}
                </div>
                <ul className="mt-6 space-y-2.5">
                  {p.features.map((f) => (
                    <li
                      key={f}
                      className={`flex items-start gap-2 text-sm ${
                        p.featured ? "text-white/90" : "text-slate-700"
                      }`}
                    >
                      <Check
                        size={15}
                        className={`mt-0.5 flex-shrink-0 ${
                          p.featured ? "text-white" : "text-indigo-600"
                        }`}
                      />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => navigate("/contact")}
                  className={`mt-7 w-full inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition-all ${
                    p.featured
                      ? "bg-white text-indigo-700 hover:-translate-y-0.5 shadow-md"
                      : "bg-slate-900 text-white hover:bg-indigo-600"
                  }`}
                >
                  {p.cta} <ArrowRight size={14} />
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <FAQSection />
      <CTASection />
    </div>
  );
};

export default PricingPage;
