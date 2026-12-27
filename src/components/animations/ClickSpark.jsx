import { useCallback, useEffect, useRef } from 'react';

export default function ClickSpark({
  sparkColor = '#D9E2EC',
  sparkSize = 10,
  sparkRadius = 16,
  sparkCount = 7,
  duration = 420,
  children,
}) {
  const canvasRef = useRef(null);
  const sparksRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let rafId = 0;

    const draw = (now) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      sparksRef.current = sparksRef.current.filter((spark) => {
        const elapsed = now - spark.start;
        if (elapsed >= duration) return false;
        const progress = elapsed / duration;
        const ease = 1 - Math.pow(1 - progress, 3);
        const dist = ease * sparkRadius;
        const len = sparkSize * (1 - progress);
        const x1 = spark.x + Math.cos(spark.angle) * dist;
        const y1 = spark.y + Math.sin(spark.angle) * dist;
        const x2 = spark.x + Math.cos(spark.angle) * (dist + len);
        const y2 = spark.y + Math.sin(spark.angle) * (dist + len);
        ctx.strokeStyle = sparkColor;
        ctx.globalAlpha = 1 - progress;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        return true;
      });
      if (sparksRef.current.length > 0) {
        rafId = requestAnimationFrame(draw);
      } else {
        rafId = 0;
      }
    };

    const handleClick = (e) => {
      const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (reduce) return;
      const now = performance.now();
      for (let i = 0; i < sparkCount; i++) {
        sparksRef.current.push({
          x: e.clientX,
          y: e.clientY,
          angle: (Math.PI * 2 * i) / sparkCount,
          start: now,
        });
      }
      if (!rafId) rafId = requestAnimationFrame(draw);
    };

    window.addEventListener('pointerdown', handleClick);
    return () => {
      window.removeEventListener('pointerdown', handleClick);
      cancelAnimationFrame(rafId);
    };
  }, [duration, sparkColor, sparkCount, sparkRadius, sparkSize]);

  const handleKey = useCallback(() => {}, []);

  return (
    <div onKeyDown={handleKey} className="relative">
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[9999]"
        aria-hidden="true"
      />
      {children}
    </div>
  );
}
