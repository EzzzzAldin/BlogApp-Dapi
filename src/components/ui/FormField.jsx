function FormField({ id, label, type = "text", name, placeholder, error, hint, as }) {
  // L4 => View
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-bold text-ink">
        {label}
      </label>
      {as === "textarea" ? (
        <textarea
          id={id}
          name={name}
          rows={5}
          placeholder={placeholder}
          aria-invalid={error ? "true" : undefined}
          className={
            error
              ? "min-h-40 w-full resize-y rounded-lg border border-red-500 bg-surface px-3 py-2.5 text-ink placeholder:text-ink/50 focus:border-red-500"
              : "min-h-40 w-full resize-y rounded-lg border border-line bg-surface px-3 py-2.5 text-ink placeholder:text-ink/50 focus:border-primary"
          }
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          placeholder={placeholder}
          aria-invalid={error ? "true" : undefined}
          className={
            error
              ? "w-full rounded-lg border border-red-500 bg-surface px-3 py-2.5 text-ink placeholder:text-ink/50 focus:border-red-500"
              : "w-full rounded-lg border border-line bg-surface px-3 py-2.5 text-ink placeholder:text-ink/50 focus:border-primary"
          }
        />
      )}
      {hint && <p className="text-xs text-ink/60">{hint}</p>}
      {error && <p className="text-xs font-bold text-red-600">{error}</p>}
    </div>
  );
}

export default FormField;
