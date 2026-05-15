import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Cog, ArrowRight, ChevronRight } from "lucide-react";

import Reveal from "../components/common/Reveal.jsx";
import Button from "../components/common/Button.jsx";
import BackdropOrnaments from "../components/common/BackdropOrnaments.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import CTASection from "../components/sections/CTASection.jsx";

import {
  SERVICES,
  SERVICE_CATEGORIES,
  PROCESS_STEPS,
} from "../data/services.js";
import { TECH_STACK } from "../data/techStack.js";

const ServicesPage = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All" ? SERVICES : SERVICES.filter((s) => s.cat === filter);

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-20 px-5 sm:px-8 overflow-hidden">
        <BackdropOrnaments />
        <div className="relative max-w-7xl mx-auto">
          <Reveal>
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/60 bg-white/70 backdrop-blur px-3 py-1.5 text-xs font-medium text-indigo-700">
                <Cog size={12} /> Services
              </div>
              <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.05]">
                Our Software{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                  Development
                </span>{" "}
                Services
              </h1>
              <p className="mt-6 text-lg text-slate-600 leading-relaxed">
                From business websites to advanced fintech and trading systems,
                Zerovant Technologies delivers complete digital solutions
                tailored to your business needs.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-10 flex flex-wrap gap-2">
              {SERVICE_CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setFilter(c)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all ${
                    filter === c
                      ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white border-transparent shadow-md shadow-indigo-500/25"
                      : "bg-white text-slate-700 border-slate-200 hover:border-indigo-300"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services list */}
      <section className="py-12 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-5">
          {filtered.map((s, idx) => (
            <Reveal key={s.id} delay={idx * 40}>
              <div className="group relative rounded-3xl border border-slate-200 bg-white overflow-hidden hover:shadow-xl hover:shadow-indigo-500/10 hover:border-indigo-200 transition-all">
                <div className="grid lg:grid-cols-12 gap-0">
                  <div className="lg:col-span-5 p-7 sm:p-10 relative overflow-hidden border-b lg:border-b-0 lg:border-r border-slate-100">
                    <div
                      className={`absolute -top-16 -left-16 h-48 w-48 rounded-full bg-gradient-to-br ${s.color} opacity-10 blur-3xl`}
                    />
                    <div className="relative">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                        {s.cat}
                      </span>
                      <div
                        className={`mt-3 h-14 w-14 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center shadow-lg shadow-indigo-500/15`}
                      >
                        <s.icon size={26} className="text-white" />
                      </div>
                      <h3 className="mt-5 font-display text-2xl sm:text-3xl font-bold text-slate-900">
                        {s.title}
                      </h3>
                      <p className="mt-3 text-slate-600 leading-relaxed">
                        {s.desc}
                      </p>
                      {s.note && (
                        <p className="mt-4 rounded-xl bg-amber-50 border border-amber-100 p-3 text-xs text-amber-800 leading-relaxed">
                          <strong>Note:</strong> {s.note}
                        </p>
                      )}
                      <div className="mt-6">
                        <Button
                          variant="primary"
                          size="sm"
                          icon={ArrowRight}
                          onClick={() => navigate("/contact")}
                        >
                          Request Service
                        </Button>
                      </div>
                    </div>
                  </div>
                  <div className="lg:col-span-7 p-7 sm:p-10 bg-gradient-to-br from-slate-50/50 to-white">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                      What's included
                    </p>
                    <ul className="mt-4 grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
                      {s.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-start gap-2.5 text-sm text-slate-700"
                        >
                          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="py-24 px-5 sm:px-8 bg-gradient-to-b from-white to-indigo-50/30">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <SectionHeading
              eyebrow="Our process"
              title="How we deliver your project"
              subtitle="A predictable, transparent path from kickoff to launch — and beyond."
            />
          </Reveal>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((p, i) => (
              <Reveal key={p.n} delay={i * 60}>
                <div className="relative h-full rounded-2xl border border-slate-200 bg-white p-7 hover:border-indigo-200 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-2xl font-bold bg-gradient-to-br from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                      {p.n}
                    </span>
                    <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center">
                      <ChevronRight size={16} className="text-indigo-600" />
                    </div>
                  </div>
                  <h4 className="mt-5 font-display text-lg font-bold text-slate-900">
                    {p.t}
                  </h4>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {p.d}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tech stack */}
      <section className="py-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <SectionHeading
              eyebrow="Tech stack"
              title="Built on a modern, battle-tested foundation"
              subtitle="We pick tools that are reliable, well-supported, and easy for your team to maintain."
            />
          </Reveal>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {TECH_STACK.map((s, i) => (
              <Reveal key={s.cat} delay={i * 60}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-7 hover:border-indigo-200 transition-colors">
                  <div
                    className={`h-12 w-12 rounded-xl bg-gradient-to-br ${s.c} flex items-center justify-center shadow-md`}
                  >
                    <s.icon size={20} className="text-white" />
                  </div>
                  <h4 className="mt-4 font-display text-lg font-bold text-slate-900">
                    {s.cat}
                  </h4>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {s.items.map((it) => (
                      <span
                        key={it}
                        className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200"
                      >
                        {it}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};

export default ServicesPage;
