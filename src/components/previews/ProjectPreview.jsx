import {
  Heart,
  Wallet,
  LayoutDashboard,
  Users,
  ShoppingBag,
  FileText,
} from "lucide-react";

const chip =
  "rounded-md bg-white/95 backdrop-blur border border-white/60 shadow-sm";
const glass =
  "rounded-lg bg-white/90 backdrop-blur border border-white/60 shadow-sm";

const Ecommerce = () => (
  <div className="absolute inset-0 p-4 flex flex-col gap-2">
    <div
      className={`${chip} px-2.5 py-1.5 flex items-center gap-2 text-[9px]`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
      <span className="font-semibold text-slate-700">ShopVerse</span>
      <span className="ml-auto text-slate-500">Cart · 3</span>
    </div>
    <div className="flex-1 grid grid-cols-3 gap-1.5">
      {[
        { c: "from-amber-200 to-rose-200", p: "₹599" },
        { c: "from-sky-200 to-indigo-200", p: "₹999", sale: true },
        { c: "from-emerald-200 to-teal-200", p: "₹749" },
      ].map((p, i) => (
        <div
          key={i}
          className={`${glass} relative p-1.5 flex flex-col gap-1`}
        >
          <div
            className={`relative h-10 rounded-md bg-gradient-to-br ${p.c} overflow-hidden`}
          >
            {p.sale && (
              <span className="absolute top-1 left-1 text-[7px] font-bold bg-rose-500 text-white px-1 py-0.5 rounded">
                -40%
              </span>
            )}
            <div className="absolute bottom-1 right-1 h-3 w-3 rounded-full bg-white/90 flex items-center justify-center">
              <Heart size={6} className="text-rose-500" />
            </div>
          </div>
          <div className="h-1 w-3/4 rounded bg-slate-300" />
          <div className="flex items-center justify-between">
            <span className="text-[8px] font-bold text-slate-800">{p.p}</span>
            <span className="text-[7px] text-amber-500">★★★★</span>
          </div>
        </div>
      ))}
    </div>
    <div
      className={`${chip} px-2 py-1 flex items-center justify-between text-[8px]`}
    >
      <span className="text-slate-500">Subtotal</span>
      <span className="font-bold text-slate-900">₹2,347</span>
    </div>
  </div>
);

const Fintech = () => (
  <div className="absolute inset-0 p-4 flex flex-col gap-1.5">
    <div className={`${glass} p-2`}>
      <p className="text-[7px] text-slate-500 font-medium">TOTAL BALANCE</p>
      <div className="flex items-end justify-between">
        <p className="text-sm font-bold text-slate-900">₹4,82,500</p>
        <span className="text-[8px] font-bold text-emerald-600">+12.4%</span>
      </div>
    </div>
    <div className={`${glass} flex-1 p-2 space-y-1.5 overflow-hidden`}>
      {[
        { n: "Razorpay Payout", a: "+₹1,24,000", s: "Settled", c: "emerald" },
        { n: "PayU In", a: "+₹84,500", s: "Pending", c: "amber" },
        { n: "NEFT · ACME", a: "−₹32,000", s: "Approved", c: "indigo" },
      ].map((t, i) => (
        <div key={i} className="flex items-center gap-1.5 text-[8px]">
          <div
            className={`h-4 w-4 rounded bg-${t.c}-100 flex items-center justify-center`}
          >
            <Wallet size={7} className={`text-${t.c}-600`} />
          </div>
          <span className="font-semibold text-slate-700 truncate">{t.n}</span>
          <span className="ml-auto font-bold text-slate-900">{t.a}</span>
          <span
            className={`px-1 py-0.5 rounded bg-${t.c}-50 text-${t.c}-700 text-[6px] font-semibold`}
          >
            {t.s}
          </span>
        </div>
      ))}
    </div>
  </div>
);

const Trading = () => (
  <div className="absolute inset-0 p-3 flex gap-2">
    <div className={`${glass} flex-1 p-2 flex flex-col gap-1.5`}>
      <div className="flex items-center justify-between text-[8px]">
        <span className="font-bold text-slate-800">BTC/USD</span>
        <span className="font-bold text-emerald-600">$67,420 ▲</span>
      </div>
      <svg viewBox="0 0 120 50" className="flex-1 w-full">
        {[
          { x: 5, h: 25, t: 8, color: "#10b981" },
          { x: 14, h: 18, t: 12, color: "#ef4444" },
          { x: 23, h: 30, t: 6, color: "#10b981" },
          { x: 32, h: 22, t: 10, color: "#10b981" },
          { x: 41, h: 15, t: 14, color: "#ef4444" },
          { x: 50, h: 28, t: 8, color: "#10b981" },
          { x: 59, h: 32, t: 5, color: "#10b981" },
          { x: 68, h: 24, t: 9, color: "#ef4444" },
          { x: 77, h: 35, t: 4, color: "#10b981" },
          { x: 86, h: 30, t: 6, color: "#10b981" },
          { x: 95, h: 38, t: 3, color: "#10b981" },
          { x: 104, h: 33, t: 5, color: "#10b981" },
        ].map((c, i) => (
          <g key={i}>
            <line
              x1={c.x + 3}
              x2={c.x + 3}
              y1={c.t - 3}
              y2={c.t + c.h + 3}
              stroke={c.color}
              strokeWidth="0.5"
            />
            <rect
              x={c.x}
              y={c.t}
              width="6"
              height={c.h}
              fill={c.color}
              rx="0.5"
            />
          </g>
        ))}
      </svg>
      <div className="flex items-center justify-between text-[7px] text-slate-500">
        <span>1H</span>
        <span>4H</span>
        <span className="font-bold text-indigo-600">1D</span>
        <span>1W</span>
      </div>
    </div>
    <div className="w-16 flex flex-col gap-1.5">
      <button className={`${glass} py-1.5 text-[8px] font-bold text-emerald-600`}>
        BUY
      </button>
      <button className={`${glass} py-1.5 text-[8px] font-bold text-rose-600`}>
        SELL
      </button>
      <div className={`${glass} p-1.5 text-[7px]`}>
        <p className="text-slate-500">PnL</p>
        <p className="font-bold text-emerald-600">+₹84,250</p>
      </div>
    </div>
  </div>
);

const Admin = () => (
  <div className="absolute inset-0 p-3 flex gap-1.5">
    <div className={`${glass} w-12 p-1.5 flex flex-col gap-1`}>
      {[LayoutDashboard, Users, ShoppingBag, Wallet, FileText].map((Ic, i) => (
        <div
          key={i}
          className={`h-5 rounded flex items-center justify-center ${
            i === 0 ? "bg-indigo-600" : ""
          }`}
        >
          <Ic size={10} className={i === 0 ? "text-white" : "text-slate-500"} />
        </div>
      ))}
    </div>
    <div className="flex-1 flex flex-col gap-1.5">
      <div className="grid grid-cols-3 gap-1.5">
        {[
          { l: "Users", v: "12.4K", c: "indigo" },
          { l: "Revenue", v: "₹48L", c: "emerald" },
          { l: "Orders", v: "892", c: "violet" },
        ].map((s) => (
          <div key={s.l} className={`${glass} p-1.5`}>
            <p className="text-[7px] text-slate-500">{s.l}</p>
            <p className={`text-[10px] font-bold text-${s.c}-700`}>{s.v}</p>
          </div>
        ))}
      </div>
      <div className={`${glass} flex-1 p-2`}>
        <p className="text-[7px] font-semibold text-slate-700 mb-1">
          Weekly Revenue
        </p>
        <div className="flex items-end gap-1 h-12">
          {[40, 65, 50, 80, 55, 90, 70].map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className={`flex-1 rounded-t bg-gradient-to-t ${
                i === 5
                  ? "from-violet-600 to-indigo-500"
                  : "from-indigo-300 to-indigo-200"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  </div>
);

const Portfolio = () => (
  <div className="absolute inset-0 p-3 flex flex-col gap-1.5">
    <div className={`${chip} px-2 py-1 flex items-center gap-2 text-[8px]`}>
      <div className="h-2.5 w-2.5 rounded bg-gradient-to-br from-indigo-600 to-violet-600" />
      <span className="font-bold text-slate-800">Atelier</span>
      <span className="ml-auto text-slate-500">Work · About · Contact</span>
    </div>
    <div
      className={`${glass} flex-1 p-3 flex flex-col justify-between overflow-hidden relative`}
    >
      <div className="absolute -bottom-4 -right-4 h-16 w-16 rounded-full bg-gradient-to-br from-indigo-300 to-violet-300 opacity-40 blur-xl" />
      <div className="relative">
        <p className="text-[7px] font-semibold uppercase tracking-wider text-indigo-600">
          Studio · Est. 2024
        </p>
        <p className="mt-1 text-[11px] font-bold text-slate-900 leading-tight">
          Crafting digital
          <br />
          experiences that{" "}
          <span className="text-indigo-600 italic">resonate</span>.
        </p>
      </div>
      <div className="relative grid grid-cols-3 gap-1">
        {[
          "from-rose-200 to-pink-200",
          "from-amber-200 to-orange-200",
          "from-sky-200 to-indigo-200",
        ].map((c, i) => (
          <div key={i} className={`h-6 rounded bg-gradient-to-br ${c}`} />
        ))}
      </div>
    </div>
  </div>
);

const CRM = () => (
  <div className="absolute inset-0 p-3 flex gap-1.5">
    {[
      { l: "Leads", c: "slate", n: 12, items: ["Acme Co.", "Globex"] },
      { l: "Active", c: "indigo", n: 8, items: ["Initech", "Umbrella", "Hooli"] },
      { l: "Won", c: "emerald", n: 5, items: ["Stark Ind."] },
    ].map((col) => (
      <div key={col.l} className="flex-1 flex flex-col gap-1">
        <div
          className={`${chip} px-1.5 py-1 flex items-center justify-between`}
        >
          <span className={`text-[8px] font-bold text-${col.c}-700`}>
            {col.l}
          </span>
          <span
            className={`text-[7px] bg-${col.c}-100 text-${col.c}-700 px-1 rounded font-semibold`}
          >
            {col.n}
          </span>
        </div>
        {col.items.map((it, i) => (
          <div key={i} className={`${glass} p-1.5`}>
            <p className="text-[8px] font-semibold text-slate-800 truncate">
              {it}
            </p>
            <div className="mt-1 flex items-center justify-between">
              <span className="text-[7px] text-slate-500">₹12L</span>
              <div
                className={`h-3 w-3 rounded-full bg-gradient-to-br from-${col.c}-400 to-${col.c}-600`}
              />
            </div>
          </div>
        ))}
        {col.items.length < 3 && (
          <div className="flex-1 rounded-lg border border-dashed border-white/50" />
        )}
      </div>
    ))}
  </div>
);

const Mobile = () => (
  <div className="absolute inset-0 p-3 flex items-center justify-center gap-3">
    <div className="w-16 rounded-[10px] bg-slate-900 p-1 shadow-xl rotate-[-6deg]">
      <div className="rounded-md bg-gradient-to-br from-violet-500 to-fuchsia-500 aspect-[9/19] p-1.5 flex flex-col">
        <div className="h-1 w-3 rounded-full bg-white/40 mx-auto" />
        <p className="mt-1.5 text-[6px] text-white/80">Hi, Alex</p>
        <p className="text-white text-[8px] font-bold leading-tight">
          Welcome
          <br />
          back ✦
        </p>
        <div className="mt-1 rounded bg-white/15 p-1 flex-1">
          <p className="text-[5px] text-white/70">Balance</p>
          <p className="text-white text-[7px] font-bold">₹2,48,000</p>
        </div>
      </div>
    </div>
    <div className="w-16 rounded-[10px] bg-slate-900 p-1 shadow-xl rotate-[6deg]">
      <div className="rounded-md bg-white aspect-[9/19] p-1.5 flex flex-col">
        <div className="h-1 w-3 rounded-full bg-slate-300 mx-auto" />
        <p className="mt-1 text-[6px] font-semibold text-slate-700">Discover</p>
        <div className="mt-1 grid grid-cols-2 gap-0.5 flex-1">
          {[
            "from-rose-300 to-pink-300",
            "from-sky-300 to-indigo-300",
            "from-amber-300 to-orange-300",
            "from-emerald-300 to-teal-300",
          ].map((c, i) => (
            <div key={i} className={`rounded bg-gradient-to-br ${c}`} />
          ))}
        </div>
        <div className="mt-1 h-1 w-full rounded bg-violet-500" />
      </div>
    </div>
    <div
      className={`${chip} absolute top-3 right-3 px-1.5 py-0.5 text-[7px] font-semibold text-violet-700`}
    >
      ✦ UI Kit
    </div>
  </div>
);

const WalletPreview = () => (
  <div className="absolute inset-0 p-4 flex flex-col gap-2">
    <div className="relative rounded-lg bg-gradient-to-br from-slate-900 to-indigo-900 p-2.5 shadow-xl text-white overflow-hidden">
      <div className="absolute -top-4 -right-4 h-16 w-16 rounded-full bg-emerald-400/30 blur-2xl" />
      <div className="relative flex items-center justify-between">
        <span className="text-[7px] font-semibold opacity-70">VAULTPAY</span>
        <div className="flex gap-0.5">
          <span className="h-2 w-2 rounded-full bg-rose-500/80" />
          <span className="h-2 w-2 rounded-full bg-amber-400/80 -ml-1" />
        </div>
      </div>
      <p className="relative mt-1.5 text-[10px] font-bold tracking-wider">
        •••• •••• •••• 4829
      </p>
      <div className="relative mt-1 flex items-center justify-between text-[7px]">
        <span className="opacity-60">Sarah Chen</span>
        <span className="opacity-60">12/28</span>
      </div>
    </div>
    <div className={`${glass} flex-1 p-2 space-y-1`}>
      <div className="flex items-center justify-between text-[8px] font-semibold text-slate-700">
        <span>Recent</span>
        <span className="text-indigo-600">View all</span>
      </div>
      {[
        { n: "Zomato", a: "−₹449", c: "slate" },
        { n: "Stripe", a: "+₹19,990", c: "emerald" },
        { n: "Uber", a: "−₹329", c: "slate" },
      ].map((t, i) => (
        <div key={i} className="flex items-center gap-1.5 text-[8px]">
          <div
            className={`h-3.5 w-3.5 rounded bg-${t.c}-100 flex items-center justify-center text-[6px] font-bold text-${t.c}-700`}
          >
            {t.n[0]}
          </div>
          <span className="text-slate-700">{t.n}</span>
          <span
            className={`ml-auto font-bold text-${
              t.c === "emerald" ? "emerald-600" : "slate-900"
            }`}
          >
            {t.a}
          </span>
        </div>
      ))}
    </div>
  </div>
);

const PREVIEWS = {
  ecommerce: Ecommerce,
  fintech: Fintech,
  trading: Trading,
  admin: Admin,
  portfolio: Portfolio,
  crm: CRM,
  mobile: Mobile,
  wallet: WalletPreview,
};

const ProjectPreview = ({ type }) => {
  const Component = PREVIEWS[type];
  return Component ? <Component /> : null;
};

export default ProjectPreview;
