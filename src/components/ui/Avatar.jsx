function Avatar({ initials = "?", size = "md" }) {
  // L4 => View
  return (
    <span
      aria-hidden="true"
      className={
        size === "sm"
          ? "flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary"
          : size === "lg"
            ? "flex size-20 shrink-0 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary"
            : "flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary"
      }
    >
      {initials}
    </span>
  );
}

export default Avatar;
