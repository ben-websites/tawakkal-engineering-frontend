import { Link } from 'react-router';
import { motion, useScroll, useSpring } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { ArchitecturalNotch } from './ArchitecturalNotch';

const EASE = [0.22, 1, 0.36, 1];

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-[#0167C1] via-[#0875CE] to-[#8A684D]"
    />
  );
}

export function Reveal({
  children,
  delay = 0,
  y = 26,
  className = '',
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Interactive architectural page header with full-bleed background photography,
 * subtle zoom entrance, breadcrumb trail, optional interactive tabs/pills,
 * and a signature bottom curved warm-stone notch.
 */
export function PageHero({
  eyebrow,
  titlePrimary,
  titleAccent,
  subtitle,
  backgroundImage = 'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797188792/tawakkal-engineering/site/hero-architecture.jpg',
  breadcrumbs = [],
  actions = null,
  metrics = [],
}) {
  return (
    <section className="relative overflow-hidden bg-[#091622] pt-28 pb-20 sm:pt-36 sm:pb-24">
      <motion.div
        initial={{ scale: 1.07, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: EASE }}
        className="absolute inset-0"
      >
        <img
          src={backgroundImage}
          alt={titlePrimary || 'Tawakkal Engineering'}
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Rich espresso-navy architectural overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#091622]/85 via-[#181512]/65 to-[#091622]/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#091622]/85 via-transparent to-[#2A1D14]/45 rtl:bg-gradient-to-l" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Breadcrumbs */}
        {breadcrumbs.length > 0 && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/70"
          >
            {breadcrumbs.map((crumb, idx) => (
              <span key={idx} className="inline-flex items-center gap-1.5">
                {idx > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60 rtl:rotate-180" />}
                {crumb.to ? (
                  <Link to={crumb.to} className="transition hover:text-white">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-sky-300">{crumb.label}</span>
                )}
              </span>
            ))}
          </motion.nav>
        )}

        <div className="grid items-end gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="lg:col-span-7"
          >
            {eyebrow && (
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-200 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                {eyebrow}
              </span>
            )}
            <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
              {titlePrimary}{' '}
              {titleAccent && (
                <span className="font-editorial-italic font-normal text-sky-200">
                  {titleAccent}
                </span>
              )}
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
            className="lg:col-span-5"
          >
            {subtitle && (
              <p className="text-sm leading-relaxed text-white/80 sm:text-base">
                {subtitle}
              </p>
            )}
          </motion.div>
        </div>

        {/* Optional Interactive Strip (Quick Filter Pills / Buttons) */}
        {actions && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
            className="mt-8"
          >
            {actions}
          </motion.div>
        )}

        {/* Optional Interactive Metric Bar */}
        {metrics.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: EASE }}
            className="mt-10 grid grid-cols-2 gap-4 border-t border-white/15 pt-7 sm:grid-cols-4"
          >
            {metrics.map((m, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-white/12 bg-white/8 px-4 py-3 backdrop-blur-md transition hover:bg-white/14"
              >
                <div className="text-lg font-bold text-white sm:text-xl">{m.value}</div>
                <div className="mt-0.5 text-[11px] text-white/75">{m.label}</div>
              </div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Signature Bottom Curved Warm-Stone Notch (Smooth SVG fillets, zero spikes) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center">
        <ArchitecturalNotch position="bottom" size="sm" fill="#F6F1EB" className="w-44 sm:w-56" />
      </div>
    </section>
  );
}
