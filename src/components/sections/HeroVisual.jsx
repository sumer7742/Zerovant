import { Wallet, Activity, Check } from "lucide-react";

const HeroVisual = () => (
  <div className="relative h-full w-full">
    {/* Glow */}
    <div className="absolute inset-0 bg-gradient-to-br from-indigo-200/50 via-violet-200/40 to-blue-200/50 rounded-3xl blur-2xl" />

    {/* Main browser/dashboard mock */}
    <div className="relative rounded-2xl bg-white border border-slate-200 shadow-[0_30px_60px_-20px_rgba(79,70,229,0.25)] overflow-hidden">
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-slate-100 bg-slate-50/60">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
        <div className="ml-3 flex-1 h-5 rounded-md bg-white border border-slate-200" />
      </div>
      <div className="p-4 space-y-3">
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Revenue", val: "₹48.2L", up: "+12.4%" },
            { label: "Users", val: "12,540", up: "+8.1%" },
            { label: "Sessions", val: "94,210", up: "+5.7%" },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-slate-100 bg-gradient-to-br from-white to-slate-50/50 p-3"
            >
              <p className="text-[10px] font-medium text-slate-500">
                {s.label}
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900">{s.val}</p>
              <p className="mt-1 text-[10px] font-semibold text-emerald-600">
                {s.up}
              </p>
            </div>
          ))}
        </div>

        {/* Chart */}
        <div className="rounded-xl border border-slate-100 p-3 bg-white">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-700">
              Performance
            </span>
            <span className="text-[10px] text-slate-500">Last 30 days</span>
          </div>
          <svg viewBox="0 0 300 80" className="w-full h-16">
            <defs>
              <linearGradient id="hg" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,60 C30,55 50,30 80,32 C110,34 130,55 160,48 C190,40 210,15 240,18 C270,21 290,30 300,28 L300,80 L0,80 Z"
              fill="url(#hg)"
            />
            <path
              d="M0,60 C30,55 50,30 80,32 C110,34 130,55 160,48 C190,40 210,15 240,18 C270,21 290,30 300,28"
              stroke="#6366f1"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-slate-100 p-3 bg-gradient-to-br from-indigo-50 to-violet-50">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-lg bg-indigo-600 flex items-center justify-center">
                <Wallet size={14} className="text-white" />
              </div>
              <p className="text-[11px] font-semibold text-slate-800">Wallet</p>
            </div>
            <p className="mt-2 text-sm font-bold text-slate-900">₹12,84,050</p>
          </div>
          <div className="rounded-xl border border-slate-100 p-3 bg-white">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-lg bg-violet-600 flex items-center justify-center">
                <Activity size={14} className="text-white" />
              </div>
              <p className="text-[11px] font-semibold text-slate-800">
                Live Status
              </p>
            </div>
            <div className="mt-2 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <p className="text-[10px] text-slate-600">
                All systems operational
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Floating phone mock */}
    <div className="hidden md:block absolute -bottom-10 -left-12 w-44 rounded-[26px] bg-slate-900 p-1.5 shadow-2xl rotate-[-6deg] border-[6px] border-slate-900">
      <div className="rounded-[20px] overflow-hidden bg-gradient-to-br from-indigo-600 to-violet-600 aspect-[9/19] p-3 flex flex-col">
        <div className="flex items-center justify-between">
          <span className="text-[8px] text-white/90 font-medium">9:41</span>
          <div className="flex items-center gap-0.5">
            <span className="h-1 w-1 rounded-full bg-white/80" />
            <span className="h-1 w-1 rounded-full bg-white/80" />
            <span className="h-1 w-1 rounded-full bg-white/80" />
          </div>
        </div>
        <p className="mt-3 text-white text-[10px] font-medium opacity-80">
          Welcome back,
        </p>
        <p className="text-white font-bold text-sm">Sarah ✦</p>
        <div className="mt-3 rounded-xl bg-white/15 backdrop-blur p-2.5 border border-white/20">
          <p className="text-[8px] text-white/70">Total Balance</p>
          <p className="text-white font-bold text-base">₹2,45,800</p>
          <div className="mt-1.5 h-1 rounded-full bg-white/20">
            <div className="h-1 rounded-full bg-white w-2/3" />
          </div>
        </div>
        <div className="mt-2 flex-1 rounded-xl bg-white/10 p-2">
          <div className="space-y-1.5">
            {["Razorpay", "PhonePe", "Stripe"].map((n, i) => (
              <div
                key={n}
                className="flex items-center justify-between text-[8px] text-white/90"
              >
                <span>{n}</span>
                <span className="font-semibold">
                  +₹{(1200 + i * 400).toLocaleString("en-IN")}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* Floating code chip */}
    <div className="hidden md:flex absolute -top-6 -right-6 items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-xl border border-slate-100">
      <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
        <Check size={14} className="text-white" />
      </div>
      <div>
        <p className="text-[10px] text-slate-500 leading-tight">Build status</p>
        <p className="text-xs font-semibold text-slate-900 leading-tight">
          Deployed in 2.4s
        </p>
      </div>
    </div>
  </div>
);

export default HeroVisual;
