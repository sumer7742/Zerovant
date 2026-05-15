import { Sparkles } from "lucide-react";

const SectionHeading = ({ eyebrow, title, subtitle, center = true }) => (
  <div className={center ? "text-center max-w-3xl mx-auto" : "max-w-3xl"}>
    {eyebrow && (
      <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/70 px-3 py-1 text-xs font-medium tracking-wide text-indigo-700">
        <Sparkles size={12} /> {eyebrow}
      </div>
    )}
    <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1]">
      {title}
    </h2>
    {subtitle && (
      <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
        {subtitle}
      </p>
    )}
  </div>
);

export default SectionHeading;
