function Alert({ variant = "danger", children }) {
  // L4 => View
  return (
    <div
      role="alert"
      className={
        variant === "success"
          ? "rounded-lg bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-700"
          : variant === "info"
            ? "rounded-lg bg-primary/10 px-4 py-3 text-sm font-bold text-primary"
            : "rounded-lg bg-red-50 px-4 py-3 text-sm font-bold text-red-600"
      }
    >
      {children}
    </div>
  );
}

export default Alert;
