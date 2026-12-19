import { useEffect, useRef, useState } from 'react';
import {
  CloudRain,
  Flower2,
  Snowflake,
  Sparkles,
  Sun,
} from 'lucide-react';
import type { AtmosphereMode } from '../types/portfolio';
import { PROFILE } from '../data/portfolioData';

interface PortraitStageProps {
  atmosphere: AtmosphereMode;
  effectiveAtmosphere: Exclude<AtmosphereMode, 'auto'>;
  cascadeVersion: number;
  onAtmosphereChange: (mode: AtmosphereMode) => void;
}

const ATMOSPHERE_OPTIONS: Array<{
  id: AtmosphereMode;
  label: string;
  Icon: typeof Flower2;
}> = [
  { id: 'petals', label: 'Petals', Icon: Flower2 },
  { id: 'sun', label: 'Golden', Icon: Sun },
  { id: 'rain', label: 'Rain', Icon: CloudRain },
  { id: 'snow', label: 'Snow', Icon: Snowflake },
  { id: 'auto', label: 'Auto', Icon: Sparkles },
];

interface StageParticle {
  x: number;
  y: number;
  groundY: number;
  settled: boolean;
  delay: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  restRot: number;
  vrot: number;
  phase: number;
  depth: 'back' | 'front';
  tint: string;
}

interface EmberMote {
  x: number;
  y: number;
  vy: number;
  size: number;
  phase: number;
  alpha: number;
}

export function PortraitStage({
  atmosphere,
  effectiveAtmosphere,
  cascadeVersion,
  onAtmosphereChange,
}: PortraitStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const backCanvasRef = useRef<HTMLCanvasElement>(null);
  const frontCanvasRef = useRef<HTMLCanvasElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const effectiveRef = useRef(effectiveAtmosphere);
  effectiveRef.current = effectiveAtmosphere;

  const resetPetalsRef = useRef<(() => void) | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (cascadeVersion > 0) {
      resetPetalsRef.current?.();
    }
  }, [cascadeVersion]);

  // 3D Spring Parallax Tracking
  useEffect(() => {
    const stage = stageRef.current;
    const card = cardRef.current;
    if (!stage || !card) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const loop = (t: number) => {
      const idleX = Math.sin(t * 0.00075) * 0.16;
      const idleY = Math.cos(t * 0.0006) * 0.12;
      const destX = targetX !== 0 || targetY !== 0 ? targetX : idleX;
      const destY = targetX !== 0 || targetY !== 0 ? targetY : idleY;

      curX += (destX - curX) * 0.065;
      curY += (destY - curY) * 0.065;

      card.style.setProperty('--rx', `${(-curY * 8.5).toFixed(3)}deg`);
      card.style.setProperty('--ry', `${(curX * 10.5).toFixed(3)}deg`);
      card.style.setProperty('--px', `${(curX * 16).toFixed(2)}px`);
      card.style.setProperty('--py', `${(curY * 14).toFixed(2)}px`);
      card.style.setProperty('--gx', `${(50 + curX * 32).toFixed(1)}%`);
      card.style.setProperty('--gy', `${(38 + curY * 26).toFixed(1)}%`);

      raf = requestAnimationFrame(loop);
    };

    stage.addEventListener('pointermove', onMove, { passive: true });
    stage.addEventListener('pointerleave', onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  // Living Canvas Engine: Ground-Settling Rose Petals + Ambient Embers + Weather
  useEffect(() => {
    const backCanvas = backCanvasRef.current;
    const frontCanvas = frontCanvasRef.current;
    if (!backCanvas || !frontCanvas) return;

    const bCtx = backCanvas.getContext('2d');
    const fCtx = frontCanvas.getContext('2d');
    if (!bCtx || !fCtx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let w = 0;
    let h = 0;
    let dpr = 1;

    const resize = () => {
      const rect = backCanvas.getBoundingClientRect();
      w = Math.max(rect.width, 280);
      h = Math.max(rect.height, 360);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      for (const cv of [backCanvas, frontCanvas]) {
        cv.width = Math.round(w * dpr);
        cv.height = Math.round(h * dpr);
      }
      bCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(backCanvas);

    const tints = ['#ff9db6', '#d8456c', '#f4cfb6', '#a81e44', '#ffc7d7'];
    const createParticles = (): StageParticle[] =>
      Array.from({ length: 40 }, (_, idx) => {
        const edgeBias = idx % 2 === 0 ? Math.random() * 0.28 : 0.72 + Math.random() * 0.28;
        return {
          x: (idx % 3 === 0 ? edgeBias : Math.random()) * w,
          y: -15 - Math.random() * 140,
          groundY: h - 10 - Math.random() * 20,
          settled: false,
          delay: (idx / 40) * 2.2,
          vx: (Math.random() - 0.5) * 0.35,
          vy: 0.7 + Math.random() * 0.75,
          size: 4 + Math.random() * 5.8,
          rot: Math.random() * Math.PI * 2,
          restRot: (Math.random() - 0.5) * 1.1 + Math.PI * 0.5,
          vrot: (Math.random() - 0.5) * 0.035,
          phase: Math.random() * Math.PI * 2,
          depth: idx % 3 === 0 ? 'front' : 'back',
          tint: tints[idx % tints.length],
        };
      });

    let particles = createParticles();
    let cascadeClock = 0;

    resetPetalsRef.current = () => {
      cascadeClock = 0;
      particles = createParticles();
    };

    const embers: EmberMote[] = Array.from({ length: 24 }, () => ({
      x: Math.random() * w,
      y: h * (0.35 + Math.random() * 0.65),
      vy: 8 + Math.random() * 14,
      size: 1 + Math.random() * 1.8,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.25 + Math.random() * 0.45,
    }));

    let raf = 0;
    let clock = 0;
    let prev = performance.now();

    const drawPetal = (
      ctx: CanvasRenderingContext2D,
      p: StageParticle,
      alpha: number
    ) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = alpha;
      const grad = ctx.createLinearGradient(0, -p.size, 0, p.size);
      grad.addColorStop(0, p.tint);
      grad.addColorStop(1, '#4c0b1f');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(
        p.size * 0.95,
        -p.size * 0.4,
        p.size * 0.8,
        p.size * 0.85,
        0,
        p.size
      );
      ctx.bezierCurveTo(
        -p.size * 0.8,
        p.size * 0.85,
        -p.size * 0.95,
        -p.size * 0.4,
        0,
        -p.size
      );
      ctx.fill();
      ctx.restore();
    };

    const renderFrame = (now: number) => {
      const dt = reduced.matches ? 0 : Math.min((now - prev) / 1000, 0.05);
      prev = now;
      clock += dt;
      cascadeClock += dt;

      bCtx.clearRect(0, 0, w, h);
      fCtx.clearRect(0, 0, w, h);

      const mode = effectiveRef.current;

      // Golden Hour Volumetric Light Shafts
      if (mode === 'sun') {
        const g = fCtx.createRadialGradient(
          w * 0.72 + Math.sin(clock * 0.6) * 20,
          h * 0.18,
          10,
          w * 0.6,
          h * 0.25,
          w * 0.85
        );
        g.addColorStop(0, 'rgba(255, 218, 165, 0.34)');
        g.addColorStop(0.45, 'rgba(244, 150, 162, 0.14)');
        g.addColorStop(1, 'rgba(244, 150, 162, 0)');
        fCtx.fillStyle = g;
        fCtx.fillRect(0, 0, w, h);
      }

      // Subtle rising golden-rose dust embers around shoulders/lapel
      if (mode === 'petals' || mode === 'sun') {
        for (const em of embers) {
          em.y -= em.vy * dt;
          em.x += Math.sin(clock * 0.9 + em.phase) * 8 * dt;
          if (em.y < h * 0.15) {
            em.y = h - 8;
            em.x = Math.random() * w;
          }
          const nx = (em.x - w * 0.5) / Math.max(w * 0.32, 1);
          const ny = (em.y - h * 0.42) / Math.max(h * 0.32, 1);
          const safe = Math.min(1, Math.max(0.12, (nx * nx + ny * ny - 0.7) * 1.1));
          fCtx.save();
          fCtx.globalAlpha =
            em.alpha * safe * (0.65 + 0.35 * Math.sin(clock * 2.2 + em.phase));
          fCtx.fillStyle = mode === 'sun' ? '#ffddb2' : '#f4cfb6';
          fCtx.beginPath();
          fCtx.arc(em.x, em.y, em.size, 0, Math.PI * 2);
          fCtx.fill();
          fCtx.restore();
        }
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const ctx = p.depth === 'front' ? fCtx : bCtx;

        const nx = (p.x - w * 0.5) / Math.max(w * 0.4, 1);
        const ny = (p.y - h * 0.42) / Math.max(h * 0.39, 1);
        const faceDistSq = nx * nx + ny * ny;
        const frontSafeAlpha =
          p.depth === 'front'
            ? Math.min(1, Math.max(0, (faceDistSq - 1.05) * 1.6))
            : 1;

        if (mode === 'rain') {
          p.y += p.vy * 310 * dt;
          p.x -= p.vy * 60 * dt;
          if (p.y > h + 20) {
            p.y = -20;
            p.x = Math.random() * (w + 60);
          }
          if (p.x < -20) p.x = w + 10;

          const lineAlpha = (p.depth === 'front' ? 0.42 : 0.25) * frontSafeAlpha;
          if (lineAlpha > 0.02) {
            ctx.save();
            ctx.globalAlpha = lineAlpha;
            ctx.strokeStyle = i % 3 === 0 ? '#f6b8cc' : '#ffe9f2';
            ctx.lineWidth = p.depth === 'front' ? 1.3 : 0.9;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x - 4, p.y + 18 + p.size);
            ctx.stroke();
            ctx.restore();
          }
        } else if (mode === 'snow') {
          p.y += p.vy * 42 * dt;
          p.x += Math.sin(clock * 1.4 + p.phase) * 18 * dt;
          if (p.y > h + 15) {
            p.y = -15;
            p.x = Math.random() * w;
          }
          const snowAlpha = (p.depth === 'front' ? 0.72 : 0.42) * frontSafeAlpha;
          if (snowAlpha > 0.02) {
            ctx.save();
            ctx.globalAlpha = snowAlpha;
            ctx.fillStyle = '#fff0f6';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 0.35, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        } else if (mode === 'sun') {
          p.y -= p.vy * 22 * dt;
          p.x += Math.sin(clock * 0.9 + p.phase) * 14 * dt;
          if (p.y < -15) {
            p.y = h + 15;
            p.x = Math.random() * w;
          }
          if (frontSafeAlpha > 0.02) {
            ctx.save();
            ctx.globalAlpha =
              (0.28 + 0.32 * Math.sin(clock * 2 + p.phase)) *
              (p.depth === 'front' ? 1 : 0.65) *
              frontSafeAlpha;
            ctx.fillStyle = '#ffddb4';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 0.38, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        } else {
          // Petals cascade once and settle gently at the bottom sill of the portrait arch
          if (!p.settled) {
            if (cascadeClock >= p.delay) {
              p.y += p.vy * 72 * dt;
              p.x += Math.sin(clock * 1.4 + p.phase) * 26 * dt + p.vx * 18 * dt;
              p.rot += p.vrot * 60 * dt;
              if (p.y >= p.groundY) {
                p.y = p.groundY;
                p.settled = true;
              }
            }
          } else {
            // Gently come to rest along the bottom velvet sill
            p.rot += (p.restRot - p.rot) * 0.08;
          }

          const settledScaleAlpha = p.settled
            ? 0.82
            : 0.68 * Math.min(1, Math.max(0, (faceDistSq - 1.05) * 1.6));
          if (settledScaleAlpha > 0.02 && p.y > -12) {
            drawPetal(fCtx, p, settledScaleAlpha);
          }
        }
      }

      if (!reduced.matches) {
        raf = requestAnimationFrame(renderFrame);
      }
    };

    raf = requestAnimationFrame(renderFrame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  const handleAtmosphereClick = (id: AtmosphereMode) => {
    if (id === 'petals') {
      resetPetalsRef.current?.();
    }
    onAtmosphereChange(id);
  };

  return (
    <figure
      className="portrait-altar"
      ref={stageRef}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
      data-hovered={isHovered}
      data-weather={effectiveAtmosphere}
    >
      <div className="portrait-3d-stage" ref={cardRef}>
        {/* Outer rotating celestial filigree ring */}
        <div className="mandala-halo" aria-hidden="true">
          <svg viewBox="0 0 420 420" className="mandala-svg-outer">
            <defs>
              <linearGradient id="roseGoldStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f6d5be" stopOpacity="0.88" />
                <stop offset="50%" stopColor="#d85479" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#f6d5be" stopOpacity="0.85" />
              </linearGradient>
              <radialGradient id="roseCoronaGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#e54d75" stopOpacity="0.52" />
                <stop offset="55%" stopColor="#7a1834" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#14040a" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="210" cy="210" r="196" fill="url(#roseCoronaGlow)" />
            <circle
              cx="210"
              cy="210"
              r="198"
              fill="none"
              stroke="url(#roseGoldStroke)"
              strokeWidth="0.95"
              strokeDasharray="3 6"
            />
            <circle
              cx="210"
              cy="210"
              r="174"
              fill="none"
              stroke="rgba(255, 192, 208, 0.3)"
              strokeWidth="0.85"
            />
            {Array.from({ length: 24 }).map((_, i) => {
              const angle = (i * 15 * Math.PI) / 180;
              const x1 = 210 + Math.cos(angle) * 184;
              const y1 = 210 + Math.sin(angle) * 184;
              const x2 = 210 + Math.cos(angle) * (i % 3 === 0 ? 196 : 190);
              const y2 = 210 + Math.sin(angle) * (i % 3 === 0 ? 196 : 190);
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="rgba(242, 207, 182, 0.56)"
                  strokeWidth={i % 3 === 0 ? '1.35' : '0.7'}
                />
              );
            })}
          </svg>

          {/* Sacred Geometric Rose Petals behind the frame */}
          <svg viewBox="0 0 420 420" className="mandala-svg-rose">
            {Array.from({ length: 12 }).map((_, i) => (
              <path
                key={`outer-${i}`}
                d="M210,36 C242,92 252,148 210,210 C168,148 178,92 210,36 Z"
                fill="rgba(168, 36, 74, 0.18)"
                stroke="rgba(245, 186, 201, 0.38)"
                strokeWidth="0.85"
                transform={`rotate(${i * 30} 210 210)`}
              />
            ))}
            {Array.from({ length: 8 }).map((_, i) => (
              <path
                key={`inner-${i}`}
                d="M210,74 C236,120 238,164 210,210 C182,164 184,120 210,74 Z"
                fill="rgba(220, 74, 114, 0.15)"
                stroke="rgba(242, 207, 182, 0.42)"
                strokeWidth="0.8"
                transform={`rotate(${i * 45 + 15} 210 210)`}
              />
            ))}
          </svg>
        </div>

        {/* Arched Rose-Velvet Fine-Art Sanctuary Frame */}
        <div className="portrait-arch-shell style-studio">
          <div className="portrait-arch-bg" aria-hidden="true" />
          <svg viewBox="0 0 360 440" className="portrait-inner-rose" aria-hidden="true">
            {Array.from({ length: 10 }).map((_, i) => (
              <path
                key={i}
                d="M180,46 C214,104 220,164 180,220 C140,164 146,104 180,46 Z"
                fill="rgba(220, 62, 104, 0.12)"
                stroke="rgba(242, 207, 182, 0.2)"
                strokeWidth="0.9"
                transform={`rotate(${i * 36} 180 220)`}
              />
            ))}
          </svg>

          {/* Back Canvas (used for Studio Cutout depth) */}
          <canvas
            ref={backCanvasRef}
            className="portrait-canvas portrait-canvas-back"
            aria-hidden="true"
          />

          {/* Living Animated Portrait Artwork Layer */}
          <div className="portrait-cutout-layer">
            <img
              src={`${import.meta.env.BASE_URL}portrait-sepia.png`}
              alt="Classical sepia ink portrait of Vikash Anand"
              className="portrait-cutout-img portrait-pencil-sketch"
              width={1280}
              height={1280}
              loading="eager"
            />
          </div>

          {/* Interactive Chiaroscuro Spotlight Tracking Cursor */}
          <div className="portrait-spotlight" aria-hidden="true" />

          {/* Front Canvas: Settling Petals & Glowing Embers */}
          <canvas
            ref={frontCanvasRef}
            className="portrait-canvas portrait-canvas-front"
            aria-hidden="true"
          />

          <div className="portrait-glass-sheen" aria-hidden="true" />

          <div className="portrait-arch-filigree" aria-hidden="true">
            <span className="arch-badge-bottom">{PROFILE.coordinates}</span>
          </div>
        </div>
      </div>

      {/* Interactive Atmosphere & Art Edition Selector Bar */}
      <figcaption className="portrait-dock" aria-label="Portrait atmosphere and edition controls">
        <div className="dock-meta">
          <div>
            <span className="dock-name">{PROFILE.name}</span>
          </div>
        </div>
        <div className="atmosphere-pills" role="group" aria-label="Atmosphere mode">
          {ATMOSPHERE_OPTIONS.map(({ id, label, Icon }) => {
            const active = atmosphere === id;
            return (
              <button
                key={id}
                type="button"
                className={`atmo-pill${active ? ' is-active' : ''}`}
                aria-pressed={active}
                onClick={() => handleAtmosphereClick(id)}
                title={`Switch scene to ${label}`}
              >
                <Icon size={13} strokeWidth={1.8} />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </figcaption>
    </figure>
  );
}
