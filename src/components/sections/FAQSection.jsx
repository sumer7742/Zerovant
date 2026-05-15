import { useState } from "react";
import { Plus } from "lucide-react";
import SectionHeading from "../common/SectionHeading.jsx";
import Reveal from "../common/Reveal.jsx";
import { FAQS } from "../../data/faqs.js";

const FAQSection = () => {
  const [open, setOpen] = useState(0);

  return (
    <section className="py-24 px-5 sm:px-8 bg-gradient-to-b from-white to-indigo-50/30">
      <div className="max-w-4xl mx-auto">
        <Reveal>
          <SectionHeading
            eyebrow="FAQ"
            title="Questions, answered"
            subtitle="Quick answers to the things people most often want to know before working with us."
          />
        </Reveal>
        <div className="mt-12 space-y-3">
          {FAQS.map((f, i) => (
            <Reveal key={f.q} delay={i * 30}>
              <div
                className={`rounded-2xl border bg-white transition-colors ${
                  open === i ? "border-indigo-300" : "border-slate-200"
                }`}
              >
                <button
                  onClick={() => setOpen(open === i ? -1 : i)}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left"
                >
                  <span className="font-display font-semibold text-slate-900">
                    {f.q}
                  </span>
                  <span
                    className={`h-8 w-8 rounded-full bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center flex-shrink-0 transition-transform ${
                      open === i ? "rotate-45" : ""
                    }`}
                  >
                    <Plus size={16} className="text-indigo-600" />
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    open === i
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
