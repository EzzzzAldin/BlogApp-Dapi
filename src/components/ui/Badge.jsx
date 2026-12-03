function Badge({ variant = "primary", children }) {
  // L4 => View
  return (
    <span
      className={
        variant === "success"
          ? "inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-700"
          : variant === "danger"
            ? "inline-flex items-center rounded-full bg-red-50 px-2 py-0.5 text-xs font-bold text-red-600"
            : variant === "muted"
              ? "inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold text-ink/60"
              : "inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary"
      }
    >
      {children}
    </span>
  );
}

export default Badge;
