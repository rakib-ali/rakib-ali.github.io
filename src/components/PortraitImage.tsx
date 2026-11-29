import { MouseEvent, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface PortraitImageProps {
  className?: string;
  interactiveTilt?: boolean;
}

/**
 * Renders Rakib's high-contrast B&W portrait with optional 3D mouse-tilt
 * and subtle light-sheen hover animation matching the reference video.
 */
export function PortraitImage({
  className = '',
  interactiveTilt = true,
}: PortraitImageProps) {
  const [src, setSrc] = useState(PORTFOLIO_DATA.brand.portraitSrc);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 220,
    damping: 22,
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!interactiveTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        interactiveTilt
          ? {
              rotateX,
              rotateY,
              transformPerspective: 900,
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
      className="group relative h-full w-full overflow-hidden"
    >
      <img
        src={src}
        alt={`${PORTFOLIO_DATA.brand.fullName} portrait`}
        onError={() => {
          if (src !== PORTFOLIO_DATA.brand.portraitFallbackSrc) {
            setSrc(PORTFOLIO_DATA.brand.portraitFallbackSrc);
          }
        }}
        className={`h-full w-full object-cover object-top grayscale contrast-[1.08] transition-transform duration-500 group-hover:scale-[1.04] ${className}`}
      />
      {/* Subtle diagonal glass sheen sweep on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-tr from-transparent via-white/15 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />
    </motion.div>
  );
}
