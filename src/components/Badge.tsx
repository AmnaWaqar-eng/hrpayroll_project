interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'default' | 'primary' | 'secondary';
  size?: 'sm' | 'md';
}

export function Badge({ children, variant = 'default', size = 'md' }: BadgeProps) {
  const variantClasses = {
    primary: 'bg-[rgba(43,127,255,0.1)] text-[#2B7FFF]',
    success: 'bg-[rgba(16,185,129,0.1)] text-[#059669]',
    warning: 'bg-[rgba(245,158,11,0.1)] text-[#D97706]',
    danger: 'bg-[rgba(239,68,68,0.1)] text-[#DC2626]',
    info: 'bg-[rgba(59,130,246,0.1)] text-[#1D4ED8]',
    secondary: 'bg-[#f3f3f5] text-[#45556c]',
    default: 'bg-[#e2e8f0] text-[#62748e]'
  };

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-xs'
  };

  return (
    <span className={`inline-flex items-center rounded-full font-medium ${variantClasses[variant]} ${sizeClasses[size]}`}>
      {children}
    </span>
  );
}
