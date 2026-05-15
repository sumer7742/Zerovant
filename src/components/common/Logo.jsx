import { Link } from "react-router-dom";
import logoMark from "../../assest/logo3-transparent.png";

const Logo = () => (
  <Link to="/" className="flex items-center gap-2.5 group">
    <img
      src={logoMark}
      alt="Zerovant"
      className="h-12 w-12 object-contain"
    />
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
