export default function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-[#1e1e22] text-[#a1a1aa] border border-[#333338]',
    success: 'bg-[#166534]/10 text-[#22c55e] border border-[#22c55e]/30',
    warning: 'bg-[#78350f]/10 text-[#eab308] border border-[#eab308]/30',
    danger: 'bg-[#7f1d1d]/10 text-[#ef4444] border border-[#ef4444]/30',
    info: 'bg-[#4338ca]/10 text-[#6366f1] border border-[#6366f1]/30',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
