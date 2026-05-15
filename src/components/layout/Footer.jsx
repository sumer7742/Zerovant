import { Link } from "react-router-dom";
import {
  Linkedin,
  Twitter,
  Github,
  MapPin,
  Mail,
  Phone,
} from "lucide-react";
import Logo from "../common/Logo.jsx";

const COMPANY_LINKS = [
  ["About", "/about"],
  ["Services", "/services"],
  ["Portfolio", "/portfolio"],
  ["Careers", "/careers"],
  ["Blog", "/blog"],
];

const SERVICE_LINKS = [
  "Web Development",
  "Mobile Apps",
  "E-commerce",
  "Fintech Systems",
  "Trading Platforms",
  "Custom Software",
];

const SOCIAL_ICONS = [Linkedin, Twitter, Github];

const Footer = () => (
  <footer className="relative bg-gradient-to-b from-white to-indigo-50/40 border-t border-slate-200">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
      <div className="grid lg:grid-cols-12 gap-12">
        {/* Brand */}
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-5 text-sm text-slate-600 leading-relaxed max-w-sm">
            Zerovant Technologies builds scalable web, mobile, fintech, and
            custom software products for ambitious businesses. End-to-end
            digital engineering — designed for performance, security, and
            growth.
          </p>
          <div className="mt-5 flex items-center gap-2.5">
            {SOCIAL_ICONS.map((Ic, i) => (
              <a
                key={i}
                href="#"
                aria-label={`Social ${i}`}
                className="h-9 w-9 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:text-indigo-600 hover:border-indigo-300 transition-colors"
              >
                <Ic size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Company */}
        <div className="lg:col-span-2">
          <h4 className="text-xs font-semibold tracking-[0.18em] uppercase text-slate-900">
            Company
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
            {COMPANY_LINKS.map(([l, to]) => (
              <li key={to}>
                <Link
                  to={to}
                  className="hover:text-indigo-600 transition-colors"
                >
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className="lg:col-span-3">
          <h4 className="text-xs font-semibold tracking-[0.18em] uppercase text-slate-900">
            Services
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
            {SERVICE_LINKS.map((s) => (
              <li key={s}>
                <Link
                  to="/services"
                  className="hover:text-indigo-600 transition-colors"
                >
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="lg:col-span-3">
          <h4 className="text-xs font-semibold tracking-[0.18em] uppercase text-slate-900">
            Get in touch
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            <li className="flex items-start gap-2.5">
              <MapPin size={15} className="mt-0.5 text-indigo-600" />
              Gurgaon, Haryana, India
            </li>
            <li className="flex items-start gap-2.5">
              <Mail size={15} className="mt-0.5 text-indigo-600" />
              Zerovant.tech@gmail.com
            </li>
            <li className="flex items-start gap-2.5">
              <Phone size={15} className="mt-0.5 text-indigo-600" />
              +91 8581828136
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-14 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
        <p>© 2026 Zerovant Technologies Private Limited. All rights reserved.</p>
        <div className="flex items-center gap-5">
          <a href="#" className="hover:text-slate-900">
            Privacy
          </a>
          <a href="#" className="hover:text-slate-900">
            Terms
          </a>
          <a href="#" className="hover:text-slate-900">
            Cookies
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
