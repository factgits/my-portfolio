import { useEffect, useRef } from 'react';
import { MotionProject } from '../data/portfolioData';

interface ProceduralMotionCanvasProps {
  project: MotionProject;
  isPlaying: boolean;
  progress: number; // 0 to 1
  speed?: number;
  onTick?: (nextProgress: number) => void;
  ambientMode?: boolean;
  className?: string;
}

function hexToRgb(hex: string): string {
  const clean = hex.replace('#', '');
  const num = parseInt(clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `${r}, ${g}, ${b}`;
}

export default function ProceduralMotionCanvas({
  project,
  isPlaying,
  progress,
  speed = 1,
  onTick,
  ambientMode = false,
  className = '',
}: ProceduralMotionCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef(progress);
  const onTickRef = useRef(onTick);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    onTickRef.current = onTick;
  }, [onTick]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let lastTime = performance.now();

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const drawFrame = (p: number) => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w === 0 || h === 0) return;

      const t = p * project.durationSeconds;
      const accentRgb = hexToRgb(project.accentColor);
      const secRgb = hexToRgb(project.secondaryColor);

      // Base background
      ctx.fillStyle = project.bgTone;
      ctx.fillRect(0, 0, w, h);

      // Subtle atmospheric radial spotlight
      const grad = ctx.createRadialGradient(
        w * (0.5 + 0.14 * Math.sin(t * 0.6)),
        h * (0.45 + 0.08 * Math.cos(t * 0.5)),
        10,
        w * 0.5,
        h * 0.5,
        w * 0.72
      );
      grad.addColorStop(0, `rgba(${accentRgb}, 0.22)`);
      grad.addColorStop(0.55, `rgba(${secRgb}, 0.08)`);
      grad.addColorStop(1, 'rgba(10, 10, 12, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Subtle structural grid
      ctx.strokeStyle = 'rgba(255,255,255,0.04)';
      ctx.lineWidth = 1;
      const step = Math.max(48, Math.floor(w / 14));
      for (let x = step; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = step; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const cx = w * (ambientMode ? 0.64 : 0.5);
      const cy = h * 0.48;
      const minDim = Math.min(w, h);

      if (project.style === 'wireframe-3d') {
        // Rotating 3D wireframe torus / orbital rings
        const ringCount = 14;
        for (let i = 0; i < ringCount; i++) {
          const phase = (i / ringCount) * Math.PI * 2 + t * 0.55;
          const rx = minDim * (0.18 + 0.14 * Math.abs(Math.cos(phase * 0.5)));
          const ry = minDim * (0.08 + 0.22 * Math.abs(Math.sin(phase)));
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(phase * 0.35 + t * 0.2);
          ctx.strokeStyle =
            i % 3 === 0
              ? `rgba(${accentRgb}, 0.82)`
              : `rgba(255, 255, 255, ${0.14 + (i / ringCount) * 0.3})`;
          ctx.lineWidth = i % 3 === 0 ? 2 : 1;
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
        // Central precision node
        ctx.fillStyle = `rgba(${accentRgb}, 0.9)`;
        ctx.beginPath();
        ctx.arc(cx, cy, 4 + Math.sin(t * 4) * 1.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (project.style === 'aero-particles') {
        // CFD streamline ribbons across dark space
        const streams = 26;
        for (let s = 0; s < streams; s++) {
          const norm = s / streams;
          const yBase = h * (0.16 + norm * 0.68);
          ctx.beginPath();
          for (let x = 0; x <= w; x += 18) {
            const nx = x / w;
            const wave =
              Math.sin(nx * 5 - t * 2.4 + norm * 4) * (minDim * 0.045) +
              Math.cos(nx * 2.5 + t * 1.1) * (minDim * 0.03);
            const compress = 1 - 0.38 * Math.exp(-Math.pow((nx - 0.52) * 3.5, 2));
            const y = cy + (yBase - cy) * compress + wave;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          const alpha = 0.2 + 0.65 * Math.pow(Math.sin(norm * Math.PI), 2);
          ctx.strokeStyle =
            s % 4 === 0 ? `rgba(${secRgb}, ${alpha})` : `rgba(${accentRgb}, ${alpha})`;
          ctx.lineWidth = s % 4 === 0 ? 2 : 1.2;
          ctx.stroke();
        }
      } else if (project.style === 'sonic-waves') {
        // Harmonic layered wave spectrum & concentric pulse
        const bars = 48;
        const barW = (w * 0.72) / bars;
        const startX = cx - (w * 0.36);
        for (let i = 0; i < bars; i++) {
          const n = i / bars;
          const amp =
            (Math.sin(n * 10 + t * 4.2) * 0.5 + 0.5) *
            (Math.cos(n * 4 - t * 2.1) * 0.4 + 0.6) *
            (minDim * 0.28);
          const x = startX + i * barW;
          ctx.fillStyle =
            i % 2 === 0
              ? `rgba(${accentRgb}, 0.78)`
              : `rgba(${secRgb}, 0.55)`;
          ctx.fillRect(x, cy - amp * 0.5, Math.max(2, barW * 0.55), amp);
        }
        // Concentric harmonic circles
        for (let r = 1; r <= 4; r++) {
          const rad = ((t * 45 + r * 55) % (minDim * 0.48)) + 24;
          const fade = 1 - rad / (minDim * 0.52);
          ctx.strokeStyle = `rgba(${accentRgb}, ${Math.max(0, fade * 0.55)})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else if (project.style === 'kinetic-type') {
        // Bold kinetic editorial word blocks sliding across tracks
        const phrase = project.title.toUpperCase();
        ctx.save();
        ctx.font = `800 ${Math.floor(minDim * 0.13)}px "Outfit", sans-serif`;
        ctx.textBaseline = 'middle';
        const rows = 4;
        for (let r = 0; r < rows; r++) {
          const dir = r % 2 === 0 ? 1 : -1;
          const offset = ((t * 65 * dir + r * 140) % (w * 0.9)) - w * 0.2;
          const yPos = h * (0.22 + r * 0.19);
          ctx.fillStyle =
            r === 1
              ? `rgba(${accentRgb}, 0.92)`
              : r === 2
                ? 'rgba(255,255,255,0.88)'
                : 'rgba(255,255,255,0.14)';
          ctx.fillText(`${phrase}  ·  ${project.brandName.toUpperCase()}`, offset, yPos);
        }
        ctx.restore();
      } else if (project.style === 'luxury-monolith') {
        // Architectural floating slabs & sweeping rim light
        const slabCount = 7;
        for (let i = 0; i < slabCount; i++) {
          const norm = i / (slabCount - 1) - 0.5;
          const sway = Math.sin(t * 1.2 + i * 0.7) * 18;
          const slabW = minDim * 0.11;
          const slabH = minDim * (0.36 + 0.12 * Math.cos(i + t * 0.8));
          const sx = cx + norm * (minDim * 0.78) - slabW / 2;
          const sy = cy - slabH / 2 + sway;

          const sGrad = ctx.createLinearGradient(sx, sy, sx + slabW, sy + slabH);
          sGrad.addColorStop(0, 'rgba(255,255,255,0.22)');
          sGrad.addColorStop(0.5, `rgba(${accentRgb}, 0.25)`);
          sGrad.addColorStop(1, 'rgba(20,20,24,0.85)');

          ctx.fillStyle = sGrad;
          ctx.fillRect(sx, sy, slabW, slabH);
          ctx.strokeStyle = 'rgba(255,255,255,0.22)';
          ctx.lineWidth = 1;
          ctx.strokeRect(sx, sy, slabW, slabH);
        }
      } else if (project.style === 'hud-telemetry') {
        // Precision circular FUI / telemetry reticle
        const baseR = minDim * 0.27;
        ctx.save();
        ctx.translate(cx, cy);

        // Outer dashed arc
        ctx.rotate(t * 0.35);
        ctx.strokeStyle = `rgba(${accentRgb}, 0.78)`;
        ctx.lineWidth = 2;
        ctx.setLineDash([12, 8]);
        ctx.beginPath();
        ctx.arc(0, 0, baseR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Counter-rotating inner ring
        ctx.rotate(-t * 0.7);
        ctx.strokeStyle = `rgba(${secRgb}, 0.65)`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(0, 0, baseR * 0.72, 0.2, Math.PI * 1.45);
        ctx.stroke();

        // Crosshair ticks
        ctx.strokeStyle = 'rgba(255,255,255,0.35)';
        ctx.lineWidth = 1;
        for (let a = 0; a < 12; a++) {
          const ang = (a / 12) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(Math.cos(ang) * (baseR * 0.85), Math.sin(ang) * (baseR * 0.85));
          ctx.lineTo(Math.cos(ang) * (baseR * 0.94), Math.sin(ang) * (baseR * 0.94));
          ctx.stroke();
        }
        ctx.restore();
      }

      // Subtle cinematic frame crop markers in player mode
      if (!ambientMode) {
        const pad = 20;
        const corner = 12;
        ctx.strokeStyle = 'rgba(255,255,255,0.28)';
        ctx.lineWidth = 1.5;

        // Top-left
        ctx.beginPath();
        ctx.moveTo(pad, pad + corner);
        ctx.lineTo(pad, pad);
        ctx.lineTo(pad + corner, pad);
        ctx.stroke();

        // Top-right
        ctx.beginPath();
        ctx.moveTo(w - pad - corner, pad);
        ctx.lineTo(w - pad, pad);
        ctx.lineTo(w - pad, pad + corner);
        ctx.stroke();

        // Bottom-left
        ctx.beginPath();
        ctx.moveTo(pad, h - pad - corner);
        ctx.lineTo(pad, h - pad);
        ctx.lineTo(pad + corner, h - pad);
        ctx.stroke();

        // Bottom-right
        ctx.beginPath();
        ctx.moveTo(w - pad - corner, h - pad);
        ctx.lineTo(w - pad, h - pad);
        ctx.lineTo(w - pad, h - pad - corner);
        ctx.stroke();

        // Subtle scene title watermark inside player canvas when active
        ctx.fillStyle = 'rgba(255,255,255,0.75)';
        ctx.font = `600 11px "JetBrains Mono", monospace`;
        ctx.fillText(
          project.brandName.toUpperCase(),
          pad + 14,
          pad + 18
        );
      }
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (isPlaying && !prefersReducedMotion) {
        const deltaProgress = (dt * speed) / project.durationSeconds;
        let next = progressRef.current + deltaProgress;
        if (next >= 1) next = 0;
        progressRef.current = next;
        if (onTickRef.current) {
          onTickRef.current(next);
        }
      }

      drawFrame(progressRef.current);
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, [project, isPlaying, speed, ambientMode]);

  return (
    <canvas
      ref={canvasRef}
      aria-label={`Motion preview for ${project.title}`}
      className={`block w-full h-full ${className}`}
    />
  );
}
