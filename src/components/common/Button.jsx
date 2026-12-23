export default function Button({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}) {
  const base =
    variant === 'outline'
      ? 'border border-[#D9E2EC] dark:border-white/20 text-[#0B2545] dark:text-[#D9E2EC] hover:bg-[#D9E2EC]/30'
      : 'bg-[#0B2545] dark:bg-[#D9E2EC] text-white dark:text-[#0B2545] hover:opacity-90';

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition ${base} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
