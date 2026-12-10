import {useEffect, useState} from 'react';

interface AmbientBackgroundProps {
  theme: 'light' | 'dark';
}

export function AmbientBackground({theme}: AmbientBackgroundProps) {
  const [pointer, setPointer] = useState({x: 50, y: 20});

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    let frameId = 0;
    const handlePointerMove = (e: PointerEvent) => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        const x = Math.round((e.clientX / window.innerWidth) * 100);
        const y = Math.round((e.clientY / window.innerHeight) * 100);
        setPointer({x, y});
      });
    };

    window.addEventListener('pointermove', handlePointerMove, {passive: true});
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  const isDark = theme === 'dark';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#F8FAFC] dark:bg-[#070D19] transition-colors duration-200"
    >
      {/* Subtle architectural coordinate grid */}
      <div
        className="absolute inset-0"
        style={{
          opacity: isDark ? 0.22 : 0.45,
          backgroundImage: isDark
            ? 'linear-gradient(to right, rgba(148, 163, 184, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.08) 1px, transparent 1px)'
            : 'linear-gradient(to right, rgba(148, 163, 184, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.14) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Top atmospheric horizon depth */}
      <div
        className="absolute inset-0"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(34, 158, 217, 0.16), transparent 70%)'
            : 'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(3, 105, 161, 0.09), transparent 70%)',
        }}
      />

      {/* Interactive pointer-linked subtle depth illumination */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: isDark
            ? `radial-gradient(600px circle at ${pointer.x}% ${pointer.y}%, rgba(56, 189, 248, 0.075), transparent 65%)`
            : `radial-gradient(600px circle at ${pointer.x}% ${pointer.y}%, rgba(3, 105, 161, 0.05), transparent 65%)`,
        }}
      />

      {/* Lower depth vignette for contrast consistency */}
      <div
        className="absolute inset-0"
        style={{
          background: isDark
            ? 'linear-gradient(180deg, rgba(7, 13, 25, 0) 0%, rgba(7, 13, 25, 0.55) 75%, rgba(5, 9, 18, 0.92) 100%)'
            : 'linear-gradient(180deg, rgba(248, 250, 252, 0) 0%, rgba(241, 245, 249, 0.45) 75%, rgba(241, 245, 249, 0.85) 100%)',
        }}
      />
    </div>
  );
}
