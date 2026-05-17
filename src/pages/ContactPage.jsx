import { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  MessageSquare,
  Send,
  CheckCircle2,
  AlertCircle,
  Calendar,
  MapPin,
  Mail,
  Phone,
  Linkedin,
} from "lucide-react";

import Reveal from "../components/common/Reveal.jsx";
import Button from "../components/common/Button.jsx";
import BackdropOrnaments from "../components/common/BackdropOrnaments.jsx";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const SERVICES_OPTIONS = [
  "Web Development",
  "Mobile App",
  "E-commerce",
  "Fintech / Wallet",
  "Trading Platform",
  "Custom Software",
  "UI/UX Design",
  "Other",
];

const BUDGET_OPTIONS = [
  "Under ₹10,000",
  "₹10,000 – ₹25,000",
  "₹25,000 – ₹75,000",
  "₹75,000 – ₹2,00,000",
  "₹2,00,000 – ₹5,00,000",
  "₹5,00,000+",
];

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  budget: "",
  desc: "",
};

const inputBase =
  "w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 transition-all";

const ContactPage = () => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const onChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    if (!form.name.trim()) return "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email))
      return "Please enter a valid email address.";
    if (form.phone.replace(/\D/g, "").length < 7)
      return "Please enter a valid phone number.";
    if (!form.desc.trim())
      return "Please tell us a bit about your project.";
    return "";
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const v = validate();
    if (v) {
      setStatus("error");
      setErrorMsg(v);
      return;
    }

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setStatus("error");
      setErrorMsg(
        "Email service is not configured. Please set VITE_EMAILJS_* environment variables."
      );
      return;
    }

    try {
      setStatus("sending");
      setErrorMsg("");
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          phone: form.phone,
          company: form.company || "—",
          service: form.service || "—",
          budget: form.budget || "—",
          message: form.desc,
        },
        { publicKey: PUBLIC_KEY }
      );
      setStatus("success");
      setForm(INITIAL_FORM);
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err?.text || err?.message || "Something went wrong. Please try again."
      );
    }
  };

  return (
    <div>
      <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-20 px-5 sm:px-8 overflow-hidden">
        <BackdropOrnaments />
        <div className="relative max-w-7xl mx-auto">
          <Reveal>
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/60 bg-white/70 backdrop-blur px-3 py-1.5 text-xs font-medium text-indigo-700">
                <MessageSquare size={12} /> Contact
              </div>
              <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.05]">
                Let's build your{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                  next digital product
                </span>
              </h1>
              <p className="mt-6 text-lg text-slate-600 leading-relaxed">
                Tell us a bit about what you're building. We'll respond within
                one business day with a clear, no-obligation next step.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-12 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8">
          {/* Form */}
          <Reveal className="lg:col-span-8">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
              <h3 className="font-display text-2xl font-bold text-slate-900">
                Tell us about your project
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                The more we know, the sharper our first reply.
              </p>
              <form onSubmit={onSubmit} className="mt-7 grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
                    Full Name
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    placeholder="Jane Doe"
                    autoComplete="name"
                    required
                    className={`mt-1.5 ${inputBase}`}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
                    Email
                  </label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={onChange}
                    placeholder="jane@company.com"
                    autoComplete="email"
                    required
                    className={`mt-1.5 ${inputBase}`}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
                    Phone Number
                  </label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={onChange}
                    placeholder="+91 98XXX XXXXX"
                    autoComplete="tel"
                    required
                    className={`mt-1.5 ${inputBase}`}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
                    Company Name
                  </label>
                  <input
                    name="company"
                    value={form.company}
                    onChange={onChange}
                    placeholder="Acme Inc."
                    className={`mt-1.5 ${inputBase}`}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
                    Service Required
                  </label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={onChange}
                    className={`mt-1.5 ${inputBase}`}
                  >
                    <option value="">Select a service</option>
                    {SERVICES_OPTIONS.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
                    Budget Range
                  </label>
                  <select
                    name="budget"
                    value={form.budget}
                    onChange={onChange}
                    className={`mt-1.5 ${inputBase}`}
                  >
                    <option value="">Select a range</option>
                    {BUDGET_OPTIONS.map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
                    Project Description
                  </label>
                  <textarea
                    name="desc"
                    value={form.desc}
                    onChange={onChange}
                    rows={5}
                    placeholder="What are you building? Goals, audience, timeline..."
                    required
                    className={`mt-1.5 ${inputBase} resize-none`}
                  />
                </div>

                <div className="sm:col-span-2 mt-2 flex flex-wrap items-center gap-3">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    icon={Send}
                  >
                    {status === "sending" ? "Sending..." : "Submit Request"}
                  </Button>
                  <p className="text-xs text-slate-500">
                    We respond within 24 hours.
                  </p>
                </div>

                {status === "error" && errorMsg && (
                  <div className="sm:col-span-2 rounded-xl bg-rose-50 border border-rose-200 p-4 flex items-start gap-3">
                    <AlertCircle
                      size={18}
                      className="text-rose-600 mt-0.5 flex-shrink-0"
                    />
                    <p className="text-sm text-rose-800">{errorMsg}</p>
                  </div>
                )}

                {status === "success" && (
                  <div className="sm:col-span-2 rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3">
                    <CheckCircle2
                      size={18}
                      className="text-emerald-600 mt-0.5 flex-shrink-0"
                    />
                    <div>
                      <p className="text-sm font-semibold text-emerald-900">
                        Thanks! Your request was received.
                      </p>
                      <p className="text-xs text-emerald-700 mt-0.5">
                        Our team will reach out within one business day.
                      </p>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </Reveal>

          {/* Sidebar */}
          <Reveal delay={120} className="lg:col-span-4">
            <div className="space-y-4">
              <div className="rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 p-7 text-white relative overflow-hidden">
                <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-white/15 blur-2xl" />
                <div className="relative">
                  <h4 className="font-display text-xl font-bold">
                    Book a free consultation
                  </h4>
                  <p className="mt-2 text-sm text-white/85">
                    Prefer a call? Grab a 30-minute slot — no strings attached.
                  </p>
                  <button className="mt-4 inline-flex items-center gap-2 rounded-full bg-white text-indigo-700 px-4 py-2.5 text-sm font-semibold hover:-translate-y-0.5 transition-all">
                    <Calendar size={14} /> Book a Free Consultation
                  </button>
                </div>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white p-7">
                <h4 className="font-display text-lg font-bold text-slate-900">
                  Reach us directly
                </h4>
                <ul className="mt-4 space-y-3 text-sm">
                  <li className="flex items-start gap-3">
                    <div className="h-9 w-9 rounded-lg bg-indigo-50 flex items-center justify-center flex-shrink-0">
                      <MapPin size={15} className="text-indigo-600" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Location</p>
                      <p className="font-semibold text-slate-900">
                        Gurgaon, Haryana, India
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="h-9 w-9 rounded-lg bg-indigo-50 flex items-center justify-center flex-shrink-0">
                      <Mail size={15} className="text-indigo-600" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Email</p>
                      <p className="font-semibold text-slate-900">
                        Zerovant.tech@gmail.com
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="h-9 w-9 rounded-lg bg-indigo-50 flex items-center justify-center flex-shrink-0">
                      <Phone size={15} className="text-indigo-600" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">WhatsApp / Phone</p>
                      <p className="font-semibold text-slate-900">
                        +91 8581828136
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="h-9 w-9 rounded-lg bg-indigo-50 flex items-center justify-center flex-shrink-0">
                      <Linkedin size={15} className="text-indigo-600" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">LinkedIn</p>
                      <p className="font-semibold text-slate-900">
                        /company/zerovant-technologies
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
