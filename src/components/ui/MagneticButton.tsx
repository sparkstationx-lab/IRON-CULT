import { type ButtonHTMLAttributes, type ReactNode, useRef } from 'react';

interface MagneticButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  strength?: number;
  cursorLabel?: string;
}

export function MagneticButton({
  children,
  variant = 'primary',
  size = 'md',
  strength = 0.28,
  cursorLabel,
  className = '',
  onMouseMove,
  onMouseLeave,
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (el && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * strength;
      const y = (e.clientY - rect.top - rect.height / 2) * strength;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    }
    onMouseMove?.(e);
  };

  const handleLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (el) {
      el.style.transform = 'translate3d(0, 0, 0)';
    }
    onMouseLeave?.(e);
  };

  const base =
    'relative inline-flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 font-semibold tracking-[0.06em] uppercase transition-[transform,background-color,color,border-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] cursor-pointer';

  const variants = {
    primary: 'bg-[#C8FF00] text-[#080808] hover:bg-[#d8ff40]',
    secondary: 'border border-white/25 bg-white/[0.03] text-[#F4F4F0] hover:border-[#C8FF00] hover:text-[#C8FF00]',
    ghost: 'text-[#F4F4F0] hover:text-[#C8FF00]',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs min-h-[40px]',
    md: 'px-6 py-3 text-xs sm:text-[13px] min-h-[44px]',
    lg: 'px-8 py-4 text-[13px] min-h-[52px]',
  };

  return (
    <button
      ref={ref}
      type={props.type ?? 'button'}
      data-cursor={cursorLabel}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
