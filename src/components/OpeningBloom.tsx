import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface OpeningBloomProps {
  open: boolean;
  onComplete: () => void;
}

export function OpeningBloom({ open, onComplete }: OpeningBloomProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!open) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      onComplete();
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      onComplete();
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      onComplete();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = window.innerWidth;
    let h = window.innerHeight;
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const sparks = Array.from({ length: 85 }, (_, i) => ({
      angle: (i / 85) * Math.PI * 2 + Math.random() * 0.4,
      dist: 20 + Math.random() * Math.hypot(w, h) * 0.48,
      size: 2 + Math.random() * 4.5,
      spin: (Math.random() - 0.5) * 3,
      isRose: i % 3 !== 0,
    }));

    const duration = 2350;
    const start = performance.now();
    let raf = 0;

    const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
    const clamp = (x: number) => Math.max(0, Math.min(1, x));

    const drawPetal = (
      cx: number,
      cy: number,
      angle: number,
      len: number,
      width: number,
      alpha: number,
      innerColor: string,
      outerColor: string
    ) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      ctx.globalAlpha = alpha;

      const grad = ctx.createRadialGradient(0, -len * 0.45, 2, 0, -len * 0.5, len);
      grad.addColorStop(0, innerColor);
      grad.addColorStop(0.65, outerColor);
      grad.addColorStop(1, '#3b0918');

      ctx.fillStyle = grad;
      ctx.strokeStyle = 'rgba(245, 210, 188, 0.42)';
      ctx.lineWidth = 0.8;

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(width, -len * 0.35, width * 0.9, -len * 0.85, 0, -len);
      ctx.bezierCurveTo(-width * 0.9, -len * 0.85, -width, -len * 0.35, 0, 0);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    };

    const paint = (now: number) => {
      const p = clamp((now - start) / duration);
      const fadeOut = clamp((p - 0.72) / 0.28);
      const bgAlpha = 1 - easeOutCubic(fadeOut);

      ctx.clearRect(0, 0, w, h);

      // Obsidian maroon veil
      ctx.globalAlpha = bgAlpha;
      const bgGrad = ctx.createRadialGradient(
        w * 0.5,
        h * 0.5,
        10,
        w * 0.5,
        h * 0.5,
        Math.hypot(w, h) * 0.6
      );
      bgGrad.addColorStop(0, '#270713');
      bgGrad.addColorStop(0.55, '#110308');
      bgGrad.addColorStop(1, '#060103');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.5;
      const baseRadius = Math.min(w, h) * 0.22;

      // Filigree compass circles
      const ringProgress = easeOutCubic(clamp(p / 0.45));
      ctx.save();
      ctx.globalAlpha = bgAlpha * 0.45 * ringProgress;
      ctx.strokeStyle = '#f2cfb6';
      ctx.lineWidth = 0.9;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.arc(cx, cy, baseRadius * 1.35 * ringProgress, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Three blooming rose petal tiers
      const tiers = [
        { count: 12, delay: 0.06, len: baseRadius * 1.15, width: baseRadius * 0.36, inner: '#f2b8c8', outer: '#9b1f44', rot: p * 0.25 },
        { count: 9, delay: 0.16, len: baseRadius * 0.88, width: baseRadius * 0.29, inner: '#ffcbd9', outer: '#c93860', rot: -p * 0.35 + 0.2 },
        { count: 6, delay: 0.26, len: baseRadius * 0.58, width: baseRadius * 0.22, inner: '#ffe5ec', outer: '#df567a', rot: p * 0.45 },
      ];

      for (const tier of tiers) {
        const bloom = easeOutCubic(clamp((p - tier.delay) / 0.42));
        if (bloom <= 0) continue;
        for (let i = 0; i < tier.count; i++) {
          const angle = (i / tier.count) * Math.PI * 2 + tier.rot;
          drawPetal(
            cx,
            cy,
            angle,
            tier.len * bloom,
            tier.width * bloom,
            bgAlpha * 0.88,
            tier.inner,
            tier.outer
          );
        }
      }

      // Monogram center crest
      const textReveal = easeOutCubic(clamp((p - 0.18) / 0.35));
      if (textReveal > 0) {
        ctx.save();
        ctx.globalAlpha = bgAlpha * textReveal;
        ctx.fillStyle = '#fff5f2';
        ctx.font = `italic 500 ${Math.round(Math.min(w, h) * 0.048)}px "Cormorant Garamond", Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VA', cx, cy);
        ctx.restore();
      }

      // Bursting rose-gold embers
      const scatter = easeOutCubic(clamp((p - 0.35) / 0.58));
      if (scatter > 0) {
        for (const sp of sparks) {
          const r = sp.dist * scatter;
          const a = sp.angle + scatter * 0.65;
          const sx = cx + Math.cos(a) * r;
          const sy = cy + Math.sin(a) * r;
          ctx.save();
          ctx.globalAlpha = bgAlpha * (1 - fadeOut * 0.6) * 0.78;
          ctx.fillStyle = sp.isRose ? '#ff9eb8' : '#f4d1b8';
          ctx.beginPath();
          ctx.arc(sx, sy, sp.size * (1 - scatter * 0.35), 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      if (p < 1) {
        raf = requestAnimationFrame(paint);
      } else {
        onComplete();
      }
    };

    raf = requestAnimationFrame(paint);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onComplete();
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', resize);
    };
  }, [open, onComplete]);

  if (!open) return null;

  return (
    <div
      className="opening-bloom-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Rose opening animation"
    >
      <canvas ref={canvasRef} className="opening-bloom-canvas" aria-hidden="true" />
      <button
        type="button"
        className="skip-bloom-btn"
        onClick={onComplete}
        autoFocus
      >
        <span>Skip intro</span>
        <X size={14} />
      </button>
    </div>
  );
}
