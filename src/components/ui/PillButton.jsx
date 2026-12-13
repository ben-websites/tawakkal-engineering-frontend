import { Link } from 'react-router';
import { ChevronRight } from 'lucide-react';

/**
 * Architectural pill CTA button with trailing circular arrow badge
 * inspired by the editorial design reference.
 */
export function PillButton({
  children,
  to,
  href,
  onClick,
  type = 'button',
  variant = 'outline', // 'outline' | 'primary' | 'glass' | 'dark'
  size = 'md', // 'sm' | 'md'
  disabled = false,
  className = '',
}) {
  const sizeStyles =
    size === 'sm'
      ? 'h-10 ps-5 pe-1.5 text-xs gap-3'
      : 'h-11 ps-6 pe-1.5 text-sm gap-4';

  const circleSize = size === 'sm' ? 'h-7 w-7' : 'h-8 w-8';

  const variantMap = {
    outline: {
      btn: 'border border-[#101E2B]/75 bg-[#FBF8F4] text-[#101E2B] hover:border-[#0167C1] hover:text-[#0167C1]',
      circle: 'bg-[#091622] text-white group-hover:bg-[#0167C1]',
    },
    primary: {
      btn: 'border border-[#0167C1] bg-[#0167C1] text-white hover:bg-[#0875CE]',
      circle: 'bg-white text-[#0167C1]',
    },
    glass: {
      btn: 'border border-white/60 bg-white/12 text-white backdrop-blur-md hover:bg-white/20 hover:border-white',
      circle: 'bg-white text-[#091622]',
    },
    dark: {
      btn: 'border border-[#091622] bg-[#091622] text-white hover:bg-[#0167C1] hover:border-[#0167C1]',
      circle: 'bg-white text-[#091622]',
    },
  };

  const styles = variantMap[variant] || variantMap.outline;
  const baseClass = `group inline-flex items-center justify-between whitespace-nowrap rounded-full font-medium tracking-normal transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${sizeStyles} ${styles.btn} ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      <span
        className={`flex shrink-0 items-center justify-center rounded-full transition-all duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 ${circleSize} ${styles.circle}`}
      >
        <ChevronRight className="h-4 w-4 rtl:rotate-180" />
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={baseClass}>
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={baseClass}>
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={baseClass}>
      {inner}
    </button>
  );
}
