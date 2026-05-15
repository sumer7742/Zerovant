import { FileText, Clock, ArrowUpRight } from "lucide-react";

import Reveal from "../components/common/Reveal.jsx";
import BackdropOrnaments from "../components/common/BackdropOrnaments.jsx";
import CTASection from "../components/sections/CTASection.jsx";

import { BLOG_POSTS } from "../data/blog.js";

const BlogPage = () => {
  return (
    <div>
      <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-20 px-5 sm:px-8 overflow-hidden">
        <BackdropOrnaments />
        <div className="relative max-w-7xl mx-auto">
          <Reveal>
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/60 bg-white/70 backdrop-blur px-3 py-1.5 text-xs font-medium text-indigo-700">
                <FileText size={12} /> Insights
              </div>
              <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.05]">
                Notes on{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                  building software
                </span>
              </h1>
              <p className="mt-6 text-lg text-slate-600 leading-relaxed">
                Practical writing on shipping web, mobile, and fintech products
                — for founders, ops leaders, and curious engineers.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-12 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {BLOG_POSTS.map((p, i) => (
            <Reveal key={p.t} delay={i * 60}>
              <article className="group h-full rounded-2xl border border-slate-200 bg-white overflow-hidden hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-500/10 hover:border-indigo-200 transition-all">
                <div
                  className={`relative h-44 bg-gradient-to-br ${p.gradient} overflow-hidden`}
                >
                  <div
                    className="absolute inset-0 opacity-15"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 30% 20%, white 1px, transparent 1px)",
                      backgroundSize: "20px 20px",
                    }}
                  />
                  <div className="absolute -bottom-12 -right-12 h-40 w-40 rounded-full bg-white/15 blur-2xl" />
                  <span className="absolute top-4 left-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/95 bg-white/15 backdrop-blur border border-white/30 px-2.5 py-1 rounded-full">
                    {p.cat}
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-xs text-slate-500 inline-flex items-center gap-1">
                    <Clock size={11} /> {p.time}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">
                    {p.t}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {p.d}
                  </p>
                  <button className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-indigo-700 hover:gap-1.5 transition-all">
                    Read article <ArrowUpRight size={13} />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection />
    </div>
  );
};

export default BlogPage;
