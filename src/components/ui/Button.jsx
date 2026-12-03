function Button({ variant = "primary", size = "md", type = "button", block = false, children }) {
  // L4 => View
  const variantClass =
    variant === "secondary"
      ? "border border-line bg-surface text-ink hover:border-primary hover:text-primary"
      : variant === "danger"
        ? "bg-red-600 text-white hover:bg-red-700"
        : variant === "danger-ghost"
          ? "border border-red-200 bg-transparent text-red-600 hover:bg-red-50"
          : "bg-primary text-white hover:bg-primary/90";
  const sizeClass = size === "sm" ? "px-3 py-1.5 text-xs" : "px-4 py-2.5 text-sm";
  const blockClass = block ? "w-full" : "";

  return (
    <button
      type={type}
      className={["inline-flex items-center justify-center gap-2 rounded-lg font-bold", variantClass, sizeClass, blockClass].join(" ")}
    >
      {children}
    </button>
  );
}

export default Button;
