import { Briefcase, ArrowUpRight } from "lucide-react";

import Reveal from "../components/common/Reveal.jsx";
import BackdropOrnaments from "../components/common/BackdropOrnaments.jsx";
import CTASection from "../components/sections/CTASection.jsx";
import ProjectPreview from "../components/previews/ProjectPreview.jsx";

import { PROJECTS } from "../data/portfolio.js";

const PortfolioPage = () => {
  return (
    <div>
      {/* Hero */}
      <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-20 px-5 sm:px-8 overflow-hidden">
        <BackdropOrnaments />
        <div className="relative max-w-7xl mx-auto">
          <Reveal>
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/60 bg-white/70 backdrop-blur px-3 py-1.5 text-xs font-medium text-indigo-700">
                <Briefcase size={12} /> Portfolio
              </div>
              <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.05]">
                Our Work &{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                  Project Capabilities
                </span>
              </h1>
              <p className="mt-6 text-lg text-slate-600 leading-relaxed">
                A snapshot of the kinds of products we build — from e-commerce
                stores to fintech wallets and trading dashboards.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Projects */}
      <section className="py-12 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.name} delay={i * 50}>
              <div className="group h-full rounded-2xl border border-slate-200 bg-white overflow-hidden hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10 hover:border-indigo-200 transition-all">
                <div
                  className={`relative h-56 bg-gradient-to-br ${p.gradient} overflow-hidden`}
                >
                  <div
                    className="absolute inset-0 opacity-15"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
                      backgroundSize: "32px 32px",
                    }}
                  />
                  <div className="absolute -bottom-16 -right-16 h-44 w-44 rounded-full bg-white/20 blur-3xl" />
                  <div className="absolute -top-10 -left-10 h-32 w-32 rounded-full bg-white/10 blur-3xl" />

                  <ProjectPreview type={p.preview} />

                  <span className="absolute top-3 left-3 z-10 text-[9px] font-semibold uppercase tracking-[0.15em] text-white/95 bg-black/20 backdrop-blur border border-white/20 px-2 py-0.5 rounded-full">
                    {p.cat}
                  </span>
                  <div className="absolute top-3 right-3 z-10 h-7 w-7 rounded-lg bg-white/20 backdrop-blur border border-white/30 flex items-center justify-center">
                    <p.icon size={13} className="text-white" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    {p.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {p.desc}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.features.slice(0, 3).map((f) => (
                      <span
                        key={f}
                        className="text-[11px] font-medium px-2 py-1 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-100"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {p.stack.slice(0, 3).map((t) => (
                        <span key={t} className="text-[11px] text-slate-500">
                          {t}
                        </span>
                      ))}
                    </div>
                    <button className="text-xs font-semibold text-indigo-700 inline-flex items-center gap-1 hover:gap-1.5 transition-all">
                      View Details <ArrowUpRight size={12} />
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection />
    </div>
  );
};

export default PortfolioPage;
