import { Link } from "react-router-dom";

const Logo = () => (
  <Link to="/" className="flex items-center gap-2.5 group">
    <div className="relative h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 shadow-md shadow-indigo-500/30 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-white/0" />
      <span className="relative font-display font-bold text-white text-lg leading-none">
        Z
      </span>
      <div className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-blue-400/80 blur-[2px]" />
    </div>
    <div className="flex flex-col items-start leading-tight">
      <span className="font-display font-bold text-slate-900 text-[15px] tracking-tight">
        Zerovant
      </span>
      <span className="text-[10px] font-medium text-slate-500 tracking-[0.18em] uppercase">
        Technologies
      </span>
    </div>
  </Link>
);

export default Logo;
