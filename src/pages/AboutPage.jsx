import { Users, Target, Eye } from "lucide-react";

import Reveal from "../components/common/Reveal.jsx";
import BackdropOrnaments from "../components/common/BackdropOrnaments.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import CTASection from "../components/sections/CTASection.jsx";

import { WHY_CHOOSE_US, COMMITMENTS } from "../data/about.js";

const AboutPage = () => {
  return (
    <div>
      {/* Hero */}
      <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-20 px-5 sm:px-8 overflow-hidden">
        <BackdropOrnaments />
        <div className="relative max-w-7xl mx-auto">
          <Reveal>
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/60 bg-white/70 backdrop-blur px-3 py-1.5 text-xs font-medium text-indigo-700">
                <Users size={12} /> About us
              </div>
              <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.05]">
                About{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                  Zerovant Technologies
                </span>
              </h1>
              <p className="mt-6 text-lg text-slate-600 leading-relaxed">
                Zerovant Technologies Private Limited is a modern software
                development company focused on building scalable, secure, and
                performance-driven digital products. We help startups, small
                businesses, and growing companies transform ideas into reliable
                web and mobile applications.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="py-16 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-5">
          <Reveal>
            <div className="relative rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 p-8 sm:p-10 text-white overflow-hidden">
              <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/15 blur-2xl" />
              <div className="relative">
                <div className="h-12 w-12 rounded-xl bg-white/15 backdrop-blur border border-white/20 flex items-center justify-center">
                  <Target size={22} />
                </div>
                <h3 className="mt-5 font-display text-2xl sm:text-3xl font-bold">
                  Our Mission
                </h3>
                <p className="mt-3 text-white/85 leading-relaxed">
                  To deliver practical, scalable, and business-focused software
                  solutions that help our clients grow digitally.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative rounded-3xl bg-white border border-slate-200 p-8 sm:p-10 overflow-hidden">
              <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-indigo-100 blur-2xl" />
              <div className="relative">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center">
                  <Eye size={22} className="text-indigo-600" />
                </div>
                <h3 className="mt-5 font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  Our Vision
                </h3>
                <p className="mt-3 text-slate-600 leading-relaxed">
                  To become a trusted technology partner for businesses looking
                  for modern web, mobile, fintech, trading, and software
                  solutions.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-20 px-5 sm:px-8 bg-gradient-to-b from-white to-indigo-50/30">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <SectionHeading
              eyebrow="Why choose us"
              title="The advantages of partnering with Zerovant"
              subtitle="We pair pragmatic engineering with thoughtful design — so the products we ship feel inevitable, not assembled."
            />
          </Reveal>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WHY_CHOOSE_US.map((w, i) => (
              <Reveal key={w.t} delay={i * 50}>
                <div className="group h-full rounded-2xl border border-slate-200 bg-white p-6 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/10 hover:border-indigo-200 transition-all">
                  <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <w.icon size={20} className="text-indigo-600" />
                  </div>
                  <h4 className="mt-4 font-display font-bold text-slate-900">
                    {w.t}
                  </h4>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {w.d}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto rounded-3xl border border-slate-200 bg-white p-8 sm:p-12">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div className="md:col-span-1">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                Built on three commitments
              </h3>
            </div>
            <div className="md:col-span-2 grid sm:grid-cols-3 gap-5">
              {COMMITMENTS.map((v) => (
                <div
                  key={v.t}
                  className="flex flex-col gap-3 rounded-2xl bg-gradient-to-br from-slate-50 to-indigo-50/40 border border-slate-100 p-5"
                >
                  <div className="h-9 w-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center">
                    <v.i size={16} className="text-indigo-600" />
                  </div>
                  <p className="text-sm font-semibold text-slate-900">{v.t}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};

export default AboutPage;
