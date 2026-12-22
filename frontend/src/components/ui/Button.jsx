export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled,
  onClick,
  type = 'button',
}) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed';
  const variants = {
    primary: 'bg-[#6366f1] text-white hover:bg-[#4f46e5]',
    secondary: 'bg-[#1e1e22] text-[#ffffff] border border-[#333338] hover:border-[#5b5b66]',
    outline: 'border border-[#333338] text-[#a1a1aa] hover:border-[#5b5b66] hover:text-[#ffffff]',
    danger: 'bg-[#ef4444] text-white hover:bg-[#dc2626]',
    ghost: 'text-[#a1a1aa] hover:text-[#ffffff] hover:bg-[#1e1e22]',
  };
  const sizes = {
    sm: 'px-2.5 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  );
}
