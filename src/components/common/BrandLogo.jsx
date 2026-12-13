import { Link } from 'react-router';

/**
 * Displays the single official Tawakkal Engineering SVG logo consistently
 * across the Navbar (before and after scroll) and the Footer.
 * On dark surfaces (`surface="dark"`), places the official SVG inside a sleek
 * warm-ivory badge so the exact official brand colors stay crisp and legible.
 */
export function BrandLogo({
  variant = 'full', // 'full' | 'icon'
  surface = 'light', // 'light' | 'dark'
  to = '/',
  className = '',
  imgClassName = 'h-8 w-auto sm:h-9',
}) {
  const content =
    variant === 'icon' ? (
      <img
        src="/tawakkal-engineering-icon.svg"
        alt="Tawakkal Engineering Icon"
        className="h-9 w-9 object-contain"
      />
    ) : surface === 'dark' ? (
      <span className="inline-flex items-center rounded-2xl border border-white/25 bg-[#FBF8F4]/95 px-3.5 py-1.5 shadow-md backdrop-blur-md transition-all">
        <img
          src="/tawakkal-engineering-logo.svg"
          alt="Tawakkal Engineering"
          className={`object-contain ${imgClassName}`}
        />
      </span>
    ) : (
      <img
        src="/tawakkal-engineering-logo.svg"
        alt="Tawakkal Engineering"
        className={`object-contain ${imgClassName}`}
      />
    );

  if (!to) {
    return <div className={`inline-flex items-center ${className}`}>{content}</div>;
  }

  return (
    <Link
      to={to}
      aria-label="Tawakkal Engineering Home"
      className={`inline-flex items-center transition-transform duration-300 hover:scale-[1.02] ${className}`}
    >
      {content}
    </Link>
  );
}
