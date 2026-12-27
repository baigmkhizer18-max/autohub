export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}) {
  const variants = {
    primary:
      'bg-[#202020] text-white hover:bg-[#383632] active:scale-[0.99] shadow-sm',
    accent:
      'bg-[#202020] text-white hover:bg-[#383632] active:scale-[0.99] shadow-sm',
    outline:
      'bg-white border border-[#D5CEC0] text-[#202020] hover:bg-[#E6E0D5]/50 hover:border-[#202020]',
    subtle:
      'bg-[#E6E0D5] text-[#202020] hover:bg-[#DDD0BC]',
    danger:
      'bg-red-600 text-white hover:bg-red-700 active:scale-[0.99]',
    ghost:
      'text-[#202020] hover:bg-[#E6E0D5]/50',
  };

  const sizes = {
    sm: 'px-3.5 py-2 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-sm sm:text-base',
  };

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
