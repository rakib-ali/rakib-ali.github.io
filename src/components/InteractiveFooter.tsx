import { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface Pedestrian {
  spriteIndex: number;
  x: number;
  depth: number; // 0.25 (far/back) -> 1.0 (near/front)
  dir: 1 | -1;
  speed: number;
  phase: number;
  phaseSpeed: number;
  offset: number;
}

const PEDESTRIAN_COUNT = 24;
const SPRITE_PATHS = Array.from(
  { length: PEDESTRIAN_COUNT },
  (_, i) => `./Standing/peep-standing-${i + 1}.png`
);

/**
 * Two-band Interactive Footer:
 * - Top Dark Band (#0a0a0a): 3-column links + "See you around." + "Back to top ↑"
 * - Bottom Pure White Stage (#ffffff): Watermark "RAKIB" -> Center Character -> 60fps Canvas Crowd
 *   that parts smoothly away from center on hover or scroll-into-view.
 */
export function InteractiveFooter() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [isHovered, setIsHovered] = useState(false);
  const [autoParted, setAutoParted] = useState(false);

  const isParted = isHovered || autoParted;
  const isPartedRef = useRef(isParted);
  isPartedRef.current = isParted;

  // Brief automatic parting reveal when footer scrolls into view
  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl || typeof IntersectionObserver === 'undefined') return;

    let hasTriggered = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting && !hasTriggered) {
          hasTriggered = true;
          setAutoParted(true);
          timer = setTimeout(() => {
            setAutoParted(false);
          }, 2400);
        }
      },
      { threshold: 0.55 }
    );

    observer.observe(stageEl);

    return () => {
      observer.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, []);

  // 60fps HTML5 Canvas Walking & Parting Crowd
  useEffect(() => {
    const stageEl = stageRef.current;
    const canvas = canvasRef.current;
    if (!stageEl || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = stageEl.clientWidth || 1200;
    let height = stageEl.clientHeight || 320;
    let rafId = 0;
    let disposed = false;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const syncCanvasSize = () => {
      const rect = stageEl.getBoundingClientRect();
      width = Math.max(rect.width, 320);
      height = Math.max(rect.height, 200);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncCanvasSize();

    // Spawn 24 depth-sorted pedestrians distributed evenly across stage width
    const pedestrians: Pedestrian[] = Array.from({ length: PEDESTRIAN_COUNT }, (_, idx) => {
      const depth = 0.28 + ((idx % 8) / 7) * 0.72;
      const dir: 1 | -1 = idx % 2 === 0 ? 1 : -1;
      const laneX = ((idx + 0.5) / PEDESTRIAN_COUNT) * (width + 140) - 70;
      return {
        spriteIndex: idx,
        x: laneX,
        depth,
        dir,
        speed: 18 + depth * 28,
        phase: idx * 1.15,
        phaseSpeed: 5.5 + depth * 3.5,
        offset: 0,
      };
    }).sort((a, b) => a.depth - b.depth);

    // Load Standing sprite PNGs
    const loadedSprites: (HTMLImageElement | null)[] = new Array(PEDESTRIAN_COUNT).fill(null);

    const drawFrame = (dt: number, partFactor: number) => {
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const clearRadius = Math.min(200, width * 0.28);
      const wrapMargin = 90;

      for (const p of pedestrians) {
        if (!reducedMotion) {
          p.x += p.dir * p.speed * dt;
          p.phase += p.phaseSpeed * dt;

          if (p.x > width + wrapMargin) {
            p.x = -wrapMargin;
          } else if (p.x < -wrapMargin) {
            p.x = width + wrapMargin;
          }
        }

        // Compute horizontal parting push away from center character
        const distFromCenter = p.x - cx;
        let targetOffset = 0;
        if (partFactor > 0.005 && Math.abs(distFromCenter) < clearRadius) {
          const pushDir = distFromCenter === 0 ? p.dir : Math.sign(distFromCenter);
          targetOffset = pushDir * (clearRadius - Math.abs(distFromCenter)) * partFactor;
        }

        const easeRate = Math.min(1, dt * 6.5);
        p.offset += (targetOffset - p.offset) * easeRate;

        const img = loadedSprites[p.spriteIndex];
        if (!img || !img.complete || img.naturalWidth === 0) continue;

        const drawHeight = height * (0.72 + p.depth * 0.44);
        const aspect = img.naturalWidth / img.naturalHeight;
        const drawWidth = drawHeight * aspect;

        const bounce = reducedMotion ? 0 : Math.abs(Math.sin(p.phase)) * 8;
        const baseReveal = 0.72 + (1 - p.depth) * 0.14;
        const drawY = height - drawHeight * baseReveal - bounce;
        const renderX = p.x + p.offset;

        ctx.save();
        ctx.globalAlpha = 0.36 + p.depth * 0.64;
        ctx.translate(renderX, drawY);
        if (p.dir === -1) {
          ctx.scale(-1, 1);
        }
        ctx.drawImage(img, -drawWidth / 2, 0, drawWidth, drawHeight);
        ctx.restore();
      }
    };

    SPRITE_PATHS.forEach((src, i) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        if (disposed) return;
        loadedSprites[i] = img;
        if (reducedMotion) {
          drawFrame(0, 1);
        }
      };
    });

    if (reducedMotion) {
      drawFrame(0, 1);
      const roStatic = new ResizeObserver(() => {
        syncCanvasSize();
        drawFrame(0, 1);
      });
      roStatic.observe(stageEl);
      return () => {
        disposed = true;
        roStatic.disconnect();
      };
    }

    const ro = new ResizeObserver(syncCanvasSize);
    ro.observe(stageEl);

    let lastTime = performance.now();
    let partFactor = 0;

    const tick = (now: number) => {
      if (disposed) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const targetPart = isPartedRef.current ? 1 : 0;
      partFactor += (targetPart - partFactor) * Math.min(1, dt * 6);

      drawFrame(dt, partFactor);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#0a0a0a] text-white">
      {/* Top Dark Band (#0a0a0a) */}
      <div className="mx-auto max-w-6xl px-6 pt-14 pb-10 sm:px-10 md:px-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-4 space-y-1.5">
            <p className="text-base font-extrabold tracking-tight text-white">
              {PORTFOLIO_DATA.brand.shortName}
            </p>
            <p className="text-xs text-zinc-400">{PORTFOLIO_DATA.brand.roleTitle}</p>
            <p className="text-xs text-zinc-500">Python • Django • SQL • Automation</p>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
              Explore
            </p>
            <div className="mt-3 grid grid-cols-3 gap-y-2 gap-x-4 text-xs font-medium text-zinc-300">
              {PORTFOLIO_DATA.footerNav.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="hover:text-white transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-4 md:text-right">
            <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
              Get in touch
            </p>
            <a
              href={`mailto:${PORTFOLIO_DATA.contact.email}`}
              className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-zinc-300 transition-colors"
            >
              <span>{PORTFOLIO_DATA.contact.email}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <p className="mt-2 text-[11px] text-zinc-500">
              ©{PORTFOLIO_DATA.brand.year} {PORTFOLIO_DATA.brand.fullName}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            See you around.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 self-start sm:self-auto text-xs font-semibold text-zinc-300 hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Bottom Pure White Stage (#ffffff) */}
      <div
        ref={stageRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => setAutoParted((prev) => !prev)}
        className="relative h-80 sm:h-[26rem] md:h-[28rem] w-full overflow-hidden bg-white text-black cursor-pointer"
      >
        {/* Layer 1 (z-0): Massive Edge-to-Edge Watermark shifted toward top */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 flex items-start justify-center pt-2 sm:pt-3 md:pt-4 overflow-hidden select-none"
        >
          <span className="text-[24vw] font-bold uppercase tracking-tighter leading-none text-neutral-100">
            RAKIB
          </span>
        </div>

        {/* Layer 2 (z-10): 60fps HTML5 Canvas Walking & Parting Crowd */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        />

        {/* Layer 3 (z-20): Solid Opaque Red-Sneaker Center Character */}
        <img
          src={PORTFOLIO_DATA.brand.footerCharacterSrc}
          alt={`${PORTFOLIO_DATA.brand.fullName} illustration`}
          className={`pointer-events-none absolute bottom-0 left-1/2 z-20 h-[86%] w-auto -translate-x-1/2 select-none object-contain transition-transform duration-500 ease-out origin-bottom ${
            isParted ? 'scale-105' : 'scale-100'
          }`}
        />
      </div>

      {/* Bottom Black Footer Band below White Crowd Stage (matching reference video) */}
      <div className="bg-[#0a0a0a] px-6 py-3.5 sm:px-10 sm:py-5 md:px-16">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-[11px] font-mono text-zinc-500">
          <span>Thanks for scrolling — built by {PORTFOLIO_DATA.brand.fullName}.</span>
          <span>
            {PORTFOLIO_DATA.brand.currentOrg} • {PORTFOLIO_DATA.brand.locationBadge}
          </span>
        </div>
      </div>
    </footer>
  );
}
