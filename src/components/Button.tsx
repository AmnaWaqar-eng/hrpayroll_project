import { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'warning' | 'gradient';
  size?: 'sm' | 'md' | 'lg';
  icon?: LucideIcon;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
  className?: string;
}

export function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  disabled = false,
  type = 'button',
  fullWidth = false,
  className = ''
}: ButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center gap-2 rounded-lg font-normal transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantClasses = {
    primary: 'bg-[#030213] text-white hover:bg-[#1a1a2e] hover:shadow-md active:transform active:scale-[0.98]',
    secondary: 'bg-white text-[#0a0a0a] border border-[rgba(0,0,0,0.1)] hover:bg-[#f3f3f5] hover:border-[#2B7FFF]',
    gradient: 'bg-gradient-to-r from-[#2B7FFF] to-[#00BBA7] text-white hover:shadow-lg hover:transform hover:-translate-y-0.5',
    danger: 'bg-[#EF4444] text-white hover:bg-[#DC2626] hover:shadow-md',
    success: 'bg-[#10B981] text-white hover:bg-[#059669] hover:shadow-md',
    warning: 'bg-[#F59E0B] text-white hover:bg-[#D97706] hover:shadow-md'
  };

  const sizeClasses = {
    sm: 'px-3 py-1 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-5 py-2.5 text-base'
  };

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${widthClass} ${className}`}
    >
      {Icon && <Icon className="w-4 h-4" />}
      {children}
    </button>
  );
}
