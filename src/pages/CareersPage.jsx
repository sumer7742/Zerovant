import { useState } from "react";
import {
  Users,
  Briefcase,
  TrendingUp,
  MapPin,
  ArrowRight,
  Send,
  Linkedin,
} from "lucide-react";

import Reveal from "../components/common/Reveal.jsx";
import Button from "../components/common/Button.jsx";
import BackdropOrnaments from "../components/common/BackdropOrnaments.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import ApplyModal from "../components/common/ApplyModal.jsx";

import { OPEN_ROLES, CAREER_BENEFITS } from "../data/careers.js";

const CareersPage = () => {
  const [applyOpen, setApplyOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState("");

  const openApply = (roleTitle) => {
    setSelectedRole(roleTitle);
    setApplyOpen(true);
  };

  return (
    <div>
      <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-20 px-5 sm:px-8 overflow-hidden">
        <BackdropOrnaments />
        <div className="relative max-w-7xl mx-auto">
          <Reveal>
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/60 bg-white/70 backdrop-blur px-3 py-1.5 text-xs font-medium text-indigo-700">
                <Users size={12} /> Careers
              </div>
              <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.05]">
                Join{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                  Zerovant Technologies
                </span>
              </h1>
              <p className="mt-6 text-lg text-slate-600 leading-relaxed">
                We're always looking for passionate developers, designers, and
                technology enthusiasts who want to work on modern software
                products that real users depend on.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Open roles */}
      <section className="py-12 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <SectionHeading
              center={false}
              eyebrow="Open positions"
              title="Roles we're hiring for"
            />
          </Reveal>
          <div className="mt-10 grid gap-3">
            {OPEN_ROLES.map((r, i) => (
              <Reveal key={r.t} delay={i * 40}>
                <div className="group rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 hover:border-indigo-200 hover:shadow-md hover:shadow-indigo-500/10 transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h4 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                        {r.t}
                      </h4>
                      <div className="mt-1 flex items-center gap-3 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <Briefcase size={12} /> {r.type}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <TrendingUp size={12} /> {r.lvl}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin size={12} /> Gurgaon / Remote
                        </span>
                      </div>
                    </div>
                    <Button
                      variant="secondary"
                      size="sm"
                      icon={ArrowRight}
                      onClick={() => openApply(r.t)}
                    >
                      Apply now
                    </Button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why work with us */}
      <section className="py-24 px-5 sm:px-8 bg-gradient-to-b from-white to-indigo-50/30">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <SectionHeading
              eyebrow="Why work with us"
              title="A place to grow, not just clock in"
              subtitle="Small, focused team. Real ownership. Tangible impact on shipping products."
            />
          </Reveal>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CAREER_BENEFITS.map((b, i) => (
              <Reveal key={b.t} delay={i * 60}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-6">
                  <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center">
                    <b.i size={20} className="text-indigo-600" />
                  </div>
                  <h4 className="mt-4 font-display font-bold text-slate-900">
                    {b.t}
                  </h4>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {b.d}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center flex flex-wrap gap-3 justify-center">
            <Button
              variant="primary"
              size="lg"
              icon={Send}
              onClick={() => openApply("General Application")}
            >
              Send Your Resume
            </Button>
            <Button variant="secondary" size="lg" icon={Linkedin}>
              DM Us on LinkedIn
            </Button>
          </div>
        </div>
      </section>

      <ApplyModal
        open={applyOpen}
        onClose={() => setApplyOpen(false)}
        position={selectedRole}
      />
    </div>
  );
};

export default CareersPage;
