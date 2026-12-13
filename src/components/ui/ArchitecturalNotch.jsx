/**
 * Smooth, mathematically tangent SVG architectural curved notch.
 * Enforces minHeight >= borderRadius + filletSize in every size preset so
 * the concave wings ALWAYS meet a straight vertical edge with zero spikes.
 */
export function ArchitecturalNotch({
  position = 'bottom', // 'top' | 'bottom'
  size = 'md', // 'sm' | 'md' | 'lg'
  fill = '#F6F1EB',
  className = '',
  children,
}) {
  const isTop = position === 'top';

  const preset =
    size === 'sm'
      ? { minH: 'min-h-[24px]', radius: isTop ? 'rounded-b-[12px]' : 'rounded-t-[12px]', wing: 12 }
      : size === 'lg'
        ? { minH: 'min-h-[52px]', radius: isTop ? 'rounded-b-[24px]' : 'rounded-t-[24px]', wing: 20 }
        : { minH: 'min-h-[38px]', radius: isTop ? 'rounded-b-[20px]' : 'rounded-t-[20px]', wing: 16 };

  const w = preset.wing;

  return (
    <div
      className={`relative inline-flex items-center justify-center ${preset.minH} ${preset.radius} ${className}`}
      style={{ backgroundColor: fill }}
    >
      {/* Left concave fillet */}
      <svg
        aria-hidden="true"
        width={w}
        height={w}
        viewBox={`0 0 ${w} ${w}`}
        style={{ left: `-${w - 0.5}px` }}
        className={`pointer-events-none absolute ${isTop ? 'top-0' : 'bottom-0'}`}
      >
        {isTop ? (
          <path d={`M${w} ${w} A${w} ${w} 0 0 0 0 0 L${w} 0 Z`} fill={fill} />
        ) : (
          <path d={`M${w} 0 A${w} ${w} 0 0 1 0 ${w} L${w} ${w} Z`} fill={fill} />
        )}
      </svg>

      {children}

      {/* Right concave fillet */}
      <svg
        aria-hidden="true"
        width={w}
        height={w}
        viewBox={`0 0 ${w} ${w}`}
        style={{ right: `-${w - 0.5}px` }}
        className={`pointer-events-none absolute ${isTop ? 'top-0' : 'bottom-0'}`}
      >
        {isTop ? (
          <path d={`M0 ${w} A${w} ${w} 0 0 1 ${w} 0 L0 0 Z`} fill={fill} />
        ) : (
          <path d={`M0 0 A${w} ${w} 0 0 0 ${w} ${w} L0 ${w} Z`} fill={fill} />
        )}
      </svg>
    </div>
  );
}
