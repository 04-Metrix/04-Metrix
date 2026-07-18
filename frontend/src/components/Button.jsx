const VARIANT_CLASSES = {
  primary: "px-4 py-2 rounded bg-slate-800 text-white",
  secondary: "px-4 py-2 rounded bg-slate-200",
}

export default function Button({
  variant = "secondary",
  type = "button",
  className = "",
  children,
  ...props
}) {
  const variantClass = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.secondary
  return (
    <button
      type={type}
      className={`${variantClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  )
}
