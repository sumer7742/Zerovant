import { useNavigate } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Star, Clock } from "lucide-react";

import Reveal from "../components/common/Reveal.jsx";
import Button from "../components/common/Button.jsx";
import BackdropOrnaments from "../components/common/BackdropOrnaments.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import HeroVisual from "../components/sections/HeroVisual.jsx";
import CTASection from "../components/sections/CTASection.jsx";

import {
  TRUST_ITEMS,
  HOME_STATS,
  HOME_SERVICES,
  VALUE_PROPS,
  PRICE_HIGHLIGHTS,
  QUICK_PROCESS,
} from "../data/home.js";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 px-5 sm:px-8 overflow-hidden">
        <BackdropOrnaments />
        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/60 bg-white/70 backdrop-blur px-3 py-1.5 text-xs font-medium text-indigo-700 shadow-sm">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inset-0 rounded-full bg-indigo-500 animate-ping opacity-75" />
                    <span className="relative h-1.5 w-1.5 rounded-full bg-indigo-600" />
                  </span>
                  Starting at ₹4,999
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/70 bg-emerald-50/80 backdrop-blur px-3 py-1.5 text-xs font-semibold text-emerald-700 shadow-sm">
                  <Star size={11} className="fill-emerald-600 text-emerald-600" />
                  Delivered in 5–15 days
                </div>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[68px] font-bold tracking-tight text-slate-900 leading-[1.05]">
                Build{" "}
                <span className="relative inline-block">
                  <span className="relative bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-600 bg-clip-text text-transparent">
                    Scalable
                  </span>
                  <svg
                    className="absolute -bottom-2 left-0 w-full"
                    viewBox="0 0 200 8"
                    fill="none"
                  >
                    <path
                      d="M2 5 C 50 1, 150 1, 198 5"
                      stroke="url(#u1)"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="u1" x1="0" x2="1">
                        <stop offset="0%" stopColor="#6366f1" />
                        <stop offset="100%" stopColor="#3b82f6" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>{" "}
                Digital Products for Your Business
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                India's go-to development partner for{" "}
                <span className="font-semibold text-slate-900">affordable</span>{" "}
                websites, mobile apps, fintech, trading, and e-commerce
                solutions. Premium quality at startup-friendly prices — most
                projects delivered in{" "}
                <span className="font-semibold text-slate-900">5–15 days</span>.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  variant="primary"
                  size="lg"
                  icon={ArrowRight}
                  onClick={() => navigate("/contact")}
                >
                  Get a Free Consultation
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  icon={ArrowUpRight}
                  onClick={() => navigate("/services")}
                >
                  View Our Services
                </Button>
              </div>
            </Reveal>
            <Reveal delay={320}>
              <div className="mt-10 flex items-center gap-5">
                <div className="flex -space-x-2">
                  {[
                    "from-indigo-400 to-violet-500",
                    "from-blue-400 to-indigo-500",
                    "from-violet-400 to-fuchsia-500",
                    "from-emerald-400 to-teal-500",
                  ].map((c, i) => (
                    <div
                      key={i}
                      className={`h-9 w-9 rounded-full bg-gradient-to-br ${c} ring-2 ring-white`}
                    />
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={13} fill="currentColor" />
                    ))}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Trusted by founders & growth teams
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <Reveal delay={200}>
              <HeroVisual />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="relative py-12 px-5 sm:px-8 border-y border-slate-200/70 bg-gradient-to-r from-slate-50 via-white to-slate-50">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-xs uppercase tracking-[0.2em] text-slate-500 font-semibold">
            What we engineer
          </p>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {TRUST_ITEMS.map((it, i) => (
              <Reveal key={it.label} delay={i * 60}>
                <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 hover:border-indigo-300 hover:shadow-sm transition-all">
                  <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center">
                    <it.icon size={16} className="text-indigo-600" />
                  </div>
                  <span className="text-xs font-semibold text-slate-700">
                    {it.label}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 sm:py-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200/70 rounded-3xl overflow-hidden border border-slate-200">
            {HOME_STATS.map((s, i) => (
              <Reveal key={s.l} delay={i * 80}>
                <div className="bg-white p-7 sm:p-8 hover:bg-gradient-to-br hover:from-indigo-50/40 hover:to-white transition-all h-full">
                  <p className="font-display text-4xl sm:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                    {s.n}
                  </p>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {s.l}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Value Banner */}
      <section className="py-20 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <SectionHeading
              eyebrow="Built for Indian businesses"
              title="Premium quality. Honest prices. Fast delivery."
              subtitle="No agency markup. No hidden fees. No 6-month timelines. Just clean, scalable software shipped at startup-friendly Indian pricing."
            />
          </Reveal>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {VALUE_PROPS.map((v, i) => (
              <Reveal key={v.t} delay={i * 80}>
                <div
                  className={`relative h-full rounded-2xl bg-gradient-to-br ${v.bg} ${v.border} border p-7 hover:-translate-y-1 hover:shadow-lg transition-all overflow-hidden`}
                >
                  <div
                    className={`absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gradient-to-br ${v.color} opacity-15 blur-2xl`}
                  />
                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <div
                        className={`h-12 w-12 rounded-xl bg-gradient-to-br ${v.color} flex items-center justify-center shadow-lg shadow-indigo-500/15`}
                      >
                        <v.icon size={22} className="text-white" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] bg-white/70 backdrop-blur border border-white/80 text-slate-700 px-2.5 py-1 rounded-full">
                        {v.badge}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-slate-900 leading-tight">
                      {v.t}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {v.d}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={240}>
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 grid sm:grid-cols-3 gap-6 sm:divide-x sm:divide-slate-200">
              {PRICE_HIGHLIGHTS.map((item, i) => (
                <div key={item.k} className={`${i > 0 ? "sm:pl-6" : ""}`}>
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">
                    {item.k}
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold text-slate-900">
                    {item.v}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                    <Clock size={11} /> {item.t}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Featured services */}
      <section className="relative py-24 px-5 sm:px-8 bg-gradient-to-b from-white to-indigo-50/30">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <SectionHeading
              eyebrow="What we do"
              title="Services that move your business forward"
              subtitle="From a marketing site to a full fintech back-office — we ship products that perform, scale, and earn trust."
            />
          </Reveal>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {HOME_SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 70}>
                <div className="group relative h-full rounded-2xl border border-slate-200 bg-white p-7 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10 hover:border-indigo-200 transition-all overflow-hidden">
                  <div
                    className={`absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gradient-to-br ${s.color} opacity-0 group-hover:opacity-15 blur-2xl transition-opacity`}
                  />
                  <div
                    className={`relative h-12 w-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center shadow-lg shadow-indigo-500/15`}
                  >
                    <s.icon size={22} className="text-white" />
                  </div>
                  <h3 className="relative mt-5 font-display text-xl font-bold text-slate-900">
                    {s.title}
                  </h3>
                  <p className="relative mt-2 text-sm text-slate-600 leading-relaxed">
                    {s.desc}
                  </p>
                  <button
                    onClick={() => navigate("/services")}
                    className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-700 hover:gap-2.5 transition-all"
                  >
                    Explore Service
                    <ArrowRight size={14} />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button
              variant="secondary"
              size="lg"
              icon={ArrowRight}
              onClick={() => navigate("/services")}
            >
              Browse all services
            </Button>
          </div>
        </div>
      </section>

      {/* Process mini */}
      <section className="py-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading
                center={false}
                eyebrow="Our process"
                title="A clear path from idea to launch"
                subtitle="No vague timelines. We scope, design, build, test, and ship — with your team in the loop at every step."
              />
              <div className="mt-7">
                <Button
                  variant="primary"
                  size="md"
                  icon={ArrowRight}
                  onClick={() => navigate("/services")}
                >
                  See full process
                </Button>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <div className="grid sm:grid-cols-2 gap-4">
              {QUICK_PROCESS.map((p, i) => (
                <Reveal key={p.n} delay={i * 80}>
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 h-full hover:border-indigo-200 transition-colors">
                    <span className="font-mono text-sm font-bold text-indigo-600">
                      {p.n}
                    </span>
                    <h4 className="mt-2 font-display text-lg font-bold text-slate-900">
                      {p.t}
                    </h4>
                    <p className="mt-1.5 text-sm text-slate-600">{p.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};

export default HomePage;
