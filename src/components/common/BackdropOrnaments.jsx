const BackdropOrnaments = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden">
    <div className="absolute -top-40 -left-40 h-[480px] w-[480px] rounded-full bg-gradient-to-br from-indigo-300/40 to-violet-300/30 blur-3xl" />
    <div className="absolute -top-20 right-0 h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-blue-300/40 to-indigo-200/30 blur-3xl" />
    <div
      className="absolute inset-0 opacity-[0.25]"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(99,102,241,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(99,102,241,0.08) 1px, transparent 1px)",
        backgroundSize: "44px 44px",
        maskImage:
          "radial-gradient(ellipse at top, rgba(0,0,0,0.65), transparent 70%)",
      }}
    />
  </div>
);

export default BackdropOrnaments;
