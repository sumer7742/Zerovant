import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import emailjs from "@emailjs/browser";
import { X, Send, CheckCircle2, AlertCircle, Briefcase } from "lucide-react";

import Button from "./Button.jsx";

const INITIAL_FORM = {
  fullName: "",
  email: "",
  phone: "",
  coverLetter: "",
};

const inputBase =
  "w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 transition-all";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const ApplyModal = ({ open, onClose, position }) => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState("");
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      setForm(INITIAL_FORM);
      setStatus("idle");
      setErrorMsg("");
    }
  }, [open, position]);

  if (!open) return null;

  const onChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    if (!form.fullName.trim()) return "Please enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email))
      return "Please enter a valid email address.";
    if (form.phone.replace(/\D/g, "").length < 7)
      return "Please enter a valid phone number.";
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
          name: form.fullName,
          fullName: form.fullName,
          email: form.email,
          phone: form.phone,
          position: position || "Not specified",
          coverLetter: form.coverLetter || "—",
          resume: "Not provided",
        },
        { publicKey: PUBLIC_KEY }
      );
      setStatus("success");
      setForm(INITIAL_FORM);
      setTimeout(() => {
        onClose();
      }, 1800);
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err?.text || err?.message || "Something went wrong. Please try again."
      );
    }
  };

  const onBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-modal-title"
      onMouseDown={onBackdropClick}
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-5 bg-slate-900/60 backdrop-blur-sm overflow-y-auto"
    >
      <div
        ref={dialogRef}
        className="relative w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200 max-h-[95vh] overflow-y-auto animate-[fadeIn_0.2s_ease-out]"
      >
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur border-b border-slate-100 px-6 sm:px-8 py-5 flex items-start justify-between gap-4 rounded-t-3xl">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/60 bg-indigo-50 px-2.5 py-1 text-[11px] font-medium text-indigo-700">
              <Briefcase size={11} /> {position || "Open role"}
            </div>
            <h3
              id="apply-modal-title"
              className="mt-2 font-display text-xl sm:text-2xl font-bold text-slate-900"
            >
              Apply for this role
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-slate-500">
              Share a few details — we'll get back within 1–2 business days.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex-shrink-0 h-9 w-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={onSubmit} className="px-6 sm:px-8 py-6 space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
              Full Name
            </label>
            <input
              name="fullName"
              value={form.fullName}
              onChange={onChange}
              placeholder="Jane Doe"
              autoComplete="name"
              required
              className={`mt-1.5 ${inputBase}`}
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
                Email
              </label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                placeholder="jane@example.com"
                autoComplete="email"
                required
                className={`mt-1.5 ${inputBase}`}
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
                Phone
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
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
              Cover Letter / Message
            </label>
            <textarea
              name="coverLetter"
              value={form.coverLetter}
              onChange={onChange}
              rows={4}
              placeholder="Tell us why you're a great fit, recent work, links to portfolio/LinkedIn/GitHub..."
              className={`mt-1.5 ${inputBase} resize-none`}
            />
          </div>

          {status === "error" && errorMsg && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 flex items-start gap-2">
              <AlertCircle
                size={16}
                className="text-rose-600 mt-0.5 flex-shrink-0"
              />
              <p className="text-xs text-rose-800">{errorMsg}</p>
            </div>
          )}

          {status === "success" && (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 flex items-start gap-2">
              <CheckCircle2
                size={16}
                className="text-emerald-600 mt-0.5 flex-shrink-0"
              />
              <div>
                <p className="text-sm font-semibold text-emerald-900">
                  Application sent!
                </p>
                <p className="text-xs text-emerald-700 mt-0.5">
                  Thanks — our team will reach out shortly.
                </p>
              </div>
            </div>
          )}

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Button
              type="submit"
              variant="primary"
              size="md"
              icon={Send}
            >
              {status === "sending" ? "Sending..." : "Submit Application"}
            </Button>
            <button
              type="button"
              onClick={onClose}
              className="text-sm text-slate-500 hover:text-slate-700 px-2 py-2"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};

export default ApplyModal;
