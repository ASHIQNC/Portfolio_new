import { useRef, useEffect } from 'react';

// Uniform angles (not uniform area) make the dots gather at the two poles
const DOTS = Array.from({ length: 5000 }, () => {
  const a = Math.random() * Math.PI,
    b = Math.random() * Math.PI * 2,
    r = 0.96 + Math.random() * 0.05;
  return [
    Math.sin(a) * Math.cos(b) * r,
    Math.cos(a) * r,
    Math.sin(a) * Math.sin(b) * r,
  ];
});

function ParticleSphere() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current,
      g = c.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame,
      angle = 0,
      last = 0;
    const draw = (now) => {
      const size = c.clientWidth,
        dpr = window.devicePixelRatio || 1,
        px = Math.round(size * dpr);
      if (c.width !== px) {
        c.width = c.height = px;
      }
      if (!still) {
        angle += Math.min(now - last, 50) * 0.00035;
        frame = requestAnimationFrame(draw);
      }
      last = now;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, size, size);
      g.fillStyle = getComputedStyle(c).color;
      const sin = Math.sin(angle),
        cos = Math.cos(angle),
        mid = size / 2,
        R = size * 0.47;
      for (const [x, y, z] of DOTS) {
        const rx = x * cos + z * sin,
          depth = (z * cos - x * sin + 1) / 2,
          dot = 0.6 + depth;
        g.globalAlpha = 0.2 + depth * 0.8;
        g.fillRect(mid + rx * R, mid + y * R, dot, dot);
      }
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <canvas
      ref={ref}
      aria-hidden='true'
      className='mx-auto block aspect-square w-full max-w-[20rem] text-[var(--ink)]'
    />
  );
}
export { ParticleSphere };
