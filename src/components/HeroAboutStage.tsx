import { MouseEvent as ReactMouseEvent, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Download } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { PortraitImage } from './PortraitImage';
import { HeroCodeSpotlight } from './HeroCodeSpotlight';

/**
 * Shared Hero -> Intro scroll container (min-h-[200vh] with sticky viewport stage on md+),
 * featuring:
 * 1. Entry 3D Y-axis card flip (rotateY: 90deg -> 0deg, scale: 0.85 -> 1) inside a white-backed card
 * 2. Scroll-driven upward fade of Hero headline/corners & portrait scale (1 -> 1.15) locking into About
 * 3. Pointer-revealed monospace code spotlight backdrop
 */
export function HeroAboutStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const desktopCanvasRef = useRef<HTMLDivElement>(null);
  const mobileCanvasRef = useRef<HTMLElement>(null);

  const [isDesktop, setIsDesktop] = useState(
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const updateSpotlightVars = (
    el: HTMLElement | null,
    e: ReactMouseEvent<HTMLElement>
  ) => {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    el.style.setProperty('--spotlight-opacity', '1');
  };

  const hideSpotlight = (el: HTMLElement | null) => {
    if (!el) return;
    el.style.setProperty('--spotlight-opacity', '0');
  };

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    restDelta: 0.001,
  });

  // Hero elements fade & translate upward out of view
  const heroTitleOpacity = useTransform(smoothProgress, [0, 0.38], [1, 0]);
  const heroTitleY = useTransform(smoothProgress, [0, 0.38], [0, -110]);

  const heroMetaOpacity = useTransform(smoothProgress, [0, 0.34], [1, 0]);
  const heroMetaY = useTransform(smoothProgress, [0, 0.34], [0, -64]);

  // Portrait card glides from below < SOFTWARE ENGINEER /> to vertical center, flips 360deg, and scales 1 -> 1.15
  const portraitScrollScale = useTransform(smoothProgress, [0.08, 0.78], [1, 1.15]);
  const portraitScrollY = useTransform(smoothProgress, [0.08, 0.78], [104, 0]);
  const portraitScrollRotateY = useTransform(smoothProgress, [0.12, 0.56], [0, 360]);

  // Left & Right Intro columns fade smoothly in around the locked portrait
  const aboutLeftOpacity = useTransform(smoothProgress, [0.46, 0.78], [0, 1]);
  const aboutLeftY = useTransform(smoothProgress, [0.46, 0.78], [28, 0]);

  const aboutRightOpacity = useTransform(smoothProgress, [0.52, 0.84], [0, 1]);
  const aboutRightY = useTransform(smoothProgress, [0.52, 0.84], [28, 0]);

  const scrollCueOpacity = useTransform(smoothProgress, [0, 0.14], [1, 0]);

  return (
    <div id="top" className="relative bg-[#0e0e0e]">
      {/* ================= DESKTOP SHARED 200VH SCROLL CONTAINER (md+) ================= */}
      <div ref={stageRef} className="relative hidden md:block min-h-[200vh]">
        {/* Scroll anchor at 100vh so #about lands at 100% stage progress */}
        <div
          id={isDesktop ? 'about' : undefined}
          aria-hidden="true"
          className="pointer-events-none absolute top-[100vh] h-px w-full"
        />

        <div
          ref={desktopCanvasRef}
          onMouseMove={(e) => updateSpotlightVars(desktopCanvasRef.current, e)}
          onMouseLeave={() => hideSpotlight(desktopCanvasRef.current)}
          className="sticky top-0 flex h-screen w-full flex-col justify-center overflow-hidden bg-[#0e0e0e] px-10 lg:px-16"
        >
          {/* Layer 0: Pointer-Revealed Code Text Backdrop */}
          <motion.div
            style={{ opacity: heroTitleOpacity }}
            className="pointer-events-none absolute inset-0 z-0 will-change-[opacity]"
          >
            <HeroCodeSpotlight />
          </motion.div>

          {/* Layer 1: Hero Massive Headline */}
          <motion.div
            style={{ opacity: heroTitleOpacity, y: heroTitleY }}
            className="pointer-events-none absolute inset-x-0 top-[12vh] lg:top-[14vh] z-10 flex justify-center px-6 text-center select-none will-change-transform"
          >
            <div className="inline-flex flex-col items-center">
              <div className="flex items-center gap-4 lg:gap-6">
                <span className="font-mono text-5xl lg:text-7xl font-light text-zinc-400">
                  &lt;
                </span>
                <h1 className="text-7xl lg:text-[6.8rem] xl:text-[7.5rem] font-extrabold uppercase tracking-[-0.04em] leading-[0.88] text-white">
                  {PORTFOLIO_DATA.brand.heroTopLine}
                </h1>
              </div>

              <div className="flex items-center gap-4 lg:gap-6 pl-12 lg:pl-16">
                <span className="text-7xl lg:text-[6.8rem] xl:text-[7.5rem] font-extrabold uppercase tracking-[-0.04em] leading-[0.88] text-white">
                  {PORTFOLIO_DATA.brand.heroBottomLine}
                </span>
                <span className="font-mono text-5xl lg:text-7xl font-light text-zinc-400">
                  /&gt;
                </span>
              </div>
            </div>
          </motion.div>

          {/* Layer 2: Hero Bottom Corners (©2026 & {{ BACKEND & WORKFLOW AUTOMATION }}) */}
          <motion.div
            style={{ opacity: heroMetaOpacity, y: heroMetaY }}
            className="pointer-events-none absolute inset-x-0 bottom-10 z-10 mx-auto flex max-w-6xl items-end justify-between px-10 lg:px-16 will-change-transform"
          >
            <span className="text-2xl font-bold tracking-tight text-white/95">
              ©{PORTFOLIO_DATA.brand.year}
            </span>

            <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
              <motion.span
                style={{ opacity: scrollCueOpacity }}
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex items-center gap-1"
              >
                Scroll <ArrowDown className="h-3 w-3" />
              </motion.span>
            </span>

            <span className="font-mono text-xs tracking-wider text-zinc-400">
              {PORTFOLIO_DATA.brand.heroCornerTag}
            </span>
          </motion.div>

          {/* Layer 3: 3-Column Intro Stage + Scroll-Driven White-Backed Portrait Card */}
          <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-12 items-center gap-8">
            {/* Left Column: Hi, I'm Rakib. */}
            <motion.div
              style={{ opacity: aboutLeftOpacity, y: aboutLeftY }}
              className="col-span-4 space-y-6 will-change-transform"
            >
              <div>
                <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.05] text-white">
                  Hi, I&apos;m
                  <br />
                  {PORTFOLIO_DATA.brand.shortName.replace('.', '')}.
                </h2>
                <p className="mt-4 text-base lg:text-lg font-medium leading-snug text-zinc-300">
                  {PORTFOLIO_DATA.brand.roleTitle}
                  <br />
                  <span className="text-zinc-400">&amp; Workflow Architect.</span>
                </p>
              </div>

              <div className="space-y-1 pt-3 border-t border-white/10 max-w-xs">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                  Currently at
                </p>
                <p className="text-sm font-semibold text-white">
                  {PORTFOLIO_DATA.brand.currentOrg}
                </p>
                <p className="text-xs text-zinc-400">
                  {PORTFOLIO_DATA.brand.currentProject} • {PORTFOLIO_DATA.brand.locationBadge}
                </p>
              </div>
            </motion.div>

            {/* Center Column: Perspective 1200px Entry Flip + Full 360° Scroll Spin & Scale (1 -> 1.15) */}
            <div className="col-span-4 flex justify-center">
              <motion.div
                initial={{ rotateY: 90, scale: 0.85, opacity: 0 }}
                animate={{ rotateY: 0, scale: 1, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformPerspective: 1200, transformStyle: 'preserve-3d' }}
                className="will-change-transform"
              >
                <motion.div
                  style={{
                    transformPerspective: 1200,
                    transformStyle: 'preserve-3d',
                    scale: portraitScrollScale,
                    y: portraitScrollY,
                    rotateY: portraitScrollRotateY,
                  }}
                  className="relative h-[14.5rem] w-[11.5rem] lg:h-[16.5rem] lg:w-[13.5rem] will-change-transform"
                >
                  {/* Front Face: B&W Portrait */}
                  <div
                    style={{ backfaceVisibility: 'hidden' }}
                    className="absolute inset-0 overflow-hidden rounded-xl border border-white/15 bg-zinc-950 shadow-[0_30px_90px_rgba(0,0,0,0.95)]"
                  >
                    <PortraitImage interactiveTilt />
                  </div>

                  {/* Back Face: Same B&W Portrait visible between 90° and 270° during the 360° flip */}
                  <div
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                    className="absolute inset-0 overflow-hidden rounded-xl border border-white/15 bg-zinc-950 shadow-[0_30px_90px_rgba(0,0,0,0.95)]"
                  >
                    <PortraitImage interactiveTilt={false} />
                  </div>
                </motion.div>
              </motion.div>
            </div>

            {/* Right Column: Short Bio & CTA */}
            <motion.div
              style={{ opacity: aboutRightOpacity, y: aboutRightY }}
              className="col-span-4 space-y-6 will-change-transform"
            >
              <p className="text-lg lg:text-xl font-medium leading-relaxed text-zinc-200">
                {PORTFOLIO_DATA.brand.aboutPitch}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black hover:bg-zinc-200 transition-colors"
                >
                  <span>Explore projects</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-zinc-200 hover:bg-white/10 transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Contact / CV</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ================= MOBILE STACKED HERO + INTRO (< md) ================= */}
      <div className="md:hidden">
        <section
          ref={mobileCanvasRef}
          onMouseMove={(e) => updateSpotlightVars(mobileCanvasRef.current, e)}
          onMouseLeave={() => hideSpotlight(mobileCanvasRef.current)}
          className="relative flex min-h-[92vh] flex-col justify-between overflow-hidden bg-[#0e0e0e] px-6 pt-24 pb-10"
        >
          <HeroCodeSpotlight />

          <div className="relative z-10 h-4" aria-hidden="true" />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 mx-auto flex w-full flex-col items-center justify-center text-center select-none"
          >
            <div className="flex items-center gap-2">
              <span className="font-mono text-3xl font-light text-zinc-400">&lt;</span>
              <h1 className="text-[12vw] font-extrabold uppercase tracking-[-0.04em] leading-[0.88] text-white">
                {PORTFOLIO_DATA.brand.heroTopLine}
              </h1>
            </div>
            <div className="flex items-center gap-2 pl-6">
              <span className="text-[12vw] font-extrabold uppercase tracking-[-0.04em] leading-[0.88] text-white">
                {PORTFOLIO_DATA.brand.heroBottomLine}
              </span>
              <span className="font-mono text-3xl font-light text-zinc-400">/&gt;</span>
            </div>
          </motion.div>

          <div className="relative z-10 flex flex-col items-center gap-5">
            <motion.a
              href="#about"
              initial={{ rotateY: 90, scale: 0.85, opacity: 0 }}
              animate={{ rotateY: 0, scale: 1, opacity: 1 }}
              transition={{ duration: 1.0, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformPerspective: 1200 }}
              className="block h-52 w-40 overflow-hidden rounded-xl border border-white/15 bg-zinc-950 shadow-2xl will-change-transform"
            >
              <PortraitImage interactiveTilt={false} />
            </motion.a>
            <div className="flex w-full items-center justify-between">
              <span className="text-lg font-bold text-white/95">
                ©{PORTFOLIO_DATA.brand.year}
              </span>
              <span className="font-mono text-[10px] tracking-wider text-zinc-400">
                {PORTFOLIO_DATA.brand.heroCornerTag}
              </span>
            </div>
          </div>
        </section>

        <section
          id={!isDesktop ? 'about' : undefined}
          className="border-t border-white/5 bg-[#0e0e0e] px-6 py-20 space-y-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <h2 className="text-4xl font-extrabold tracking-tight leading-[1.05] text-white">
              Hi, I&apos;m
              <br />
              {PORTFOLIO_DATA.brand.shortName.replace('.', '')}.
            </h2>
            <p className="text-base font-medium text-zinc-300">
              {PORTFOLIO_DATA.brand.roleTitle} &amp; Workflow Architect.
            </p>
            <div className="pt-2 border-t border-white/10">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                Currently at
              </p>
              <p className="text-sm font-semibold text-white">
                {PORTFOLIO_DATA.brand.currentOrg}
              </p>
              <p className="text-xs text-zinc-400">
                {PORTFOLIO_DATA.brand.currentProject} • {PORTFOLIO_DATA.brand.locationBadge}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="mx-auto h-80 w-64 overflow-hidden rounded-xl border border-white/15 bg-zinc-950 shadow-2xl"
          >
            <PortraitImage interactiveTilt={false} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-5"
          >
            <p className="text-base font-medium leading-relaxed text-zinc-200">
              {PORTFOLIO_DATA.brand.aboutPitch}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black"
              >
                <span>Explore projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-zinc-200"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Contact / CV</span>
              </a>
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  );
}
