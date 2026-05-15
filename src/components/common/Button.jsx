const Button = ({
  children,
  variant = "primary",
  size = "md",
  onClick,
  className = "",
  icon: Icon,
  type = "button",
}) => {
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-5 py-3 text-sm",
    lg: "px-6 py-3.5 text-base",
  };
  const variants = {
    primary:
      "text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/30",
    secondary:
      "text-slate-900 bg-white border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40",
    ghost: "text-indigo-700 bg-transparent hover:bg-indigo-50",
  };
  return (
    <button
      type={type}
      onClick={onClick}
      className={`group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 hover:-translate-y-0.5 ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {children}
      {Icon && (
        <Icon
          size={16}
          className="transition-transform group-hover:translate-x-0.5"
        />
      )}
    </button>
  );
};

export default Button;
