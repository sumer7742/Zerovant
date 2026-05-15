import { useNavigate } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";

const CTASection = () => {
  const navigate = useNavigate();
  return (
    <section className="relative py-24 px-5 sm:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-600 via-violet-600 to-blue-600 p-10 sm:p-16">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-white/20 blur-3xl" />
            <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-blue-300/30 blur-3xl" />
          </div>
          <div
            className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
          <div className="relative grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 backdrop-blur px-3 py-1 text-xs font-medium text-white">
                <Sparkles size={12} /> Free 30-min consultation · Quote in 24 hrs
              </div>
              <h3 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.1]">
                Premium quality.
                <br />
                <span className="text-white/85">
                  Indian prices. Fast delivery.
                </span>
              </h3>
              <p className="mt-4 text-white/80 text-base sm:text-lg max-w-xl">
                Tell us what you're building. We'll send a fixed quote in INR
                within 24 hours, with a clear delivery timeline — no obligation.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
              <button
                onClick={() => navigate("/contact")}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-indigo-700 px-6 py-3.5 text-sm font-semibold shadow-lg hover:-translate-y-0.5 transition-all"
              >
                Book a Free Consultation <ArrowRight size={16} />
              </button>
              <button
                onClick={() => navigate("/services")}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur text-white px-6 py-3.5 text-sm font-semibold hover:bg-white/20 transition-all"
              >
                Explore Services <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
