import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight, Check, Copy, Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
];

/**
 * Floating top glassmorphic pill navigation:
 * "Rakib." spins visibly in sync with scroll direction and settles cleanly
 * back to horizontal (nearest 360° multiple) when scrolling stops.
 */
export function Navbar() {
  const [copied, setCopied] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollY } = useScroll();
  const rawRotation = useMotionValue(0);
  const smoothRotation = useSpring(rawRotation, {
    stiffness: 120,
    damping: 20,
  });
  const lastScrollY = useRef(0);

  useEffect(() => {
    lastScrollY.current = scrollY.get();
    let settleTimer: ReturnType<typeof setTimeout> | undefined;

    const unsubscribe = scrollY.on('change', (latest) => {
      const delta = latest - lastScrollY.current;
      lastScrollY.current = latest;

      if (Math.abs(delta) < 0.5) return;

      rawRotation.set(rawRotation.get() + delta * 0.55);

      if (settleTimer) clearTimeout(settleTimer);
      settleTimer = setTimeout(() => {
        const current = rawRotation.get();
        const nearestHorizontal = Math.round(current / 360) * 360;
        rawRotation.set(nearestHorizontal);
      }, 160);
    });

    return () => {
      unsubscribe();
      if (settleTimer) clearTimeout(settleTimer);
    };
  }, [scrollY, rawRotation]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_DATA.contact.email}`;
    }
  };

  return (
    <header className="fixed top-5 left-0 right-0 z-50 flex flex-col items-center px-4 overflow-visible pointer-events-none">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        aria-label="Primary navigation"
        className="pointer-events-auto flex items-center gap-3 sm:gap-5 overflow-visible rounded-full border border-white/10 bg-[#121215]/85 px-4 py-2 backdrop-blur-md shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
      >
        <a
          href="#top"
          className="inline-flex items-center justify-center overflow-visible px-1 text-sm font-bold tracking-tight text-white hover:text-zinc-300 transition-colors"
        >
          <motion.span
            style={{
              rotate: smoothRotation,
              transformOrigin: 'center',
            }}
            className="inline-block will-change-transform select-none"
          >
            {PORTFOLIO_DATA.brand.shortName}
          </motion.span>
        </a>

        <div className="hidden md:flex items-center gap-4 border-l border-white/10 pl-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-medium text-zinc-400 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1.5 pl-1">
          <button
            type="button"
            onClick={handleCopyEmail}
            title={copied ? 'Email copied!' : `Copy ${PORTFOLIO_DATA.contact.email}`}
            aria-label="Copy email address"
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-zinc-200 hover:bg-white/15 transition-colors"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </button>

          <a
            href="#contact"
            className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-black hover:bg-zinc-200 transition-colors"
          >
            <span>Hire</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            className="flex md:hidden h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-zinc-200"
          >
            {mobileOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-auto mt-2 flex md:hidden flex-wrap justify-center gap-2 rounded-2xl border border-white/10 bg-[#121215]/95 px-4 py-3 backdrop-blur-md shadow-2xl"
          >
            {[...NAV_LINKS, { label: 'Contact', href: '#contact' }].map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-200 hover:bg-white hover:text-black transition-colors"
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
