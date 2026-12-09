import { useEffect, useRef } from 'react';

interface Snowflake {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  swaySpeed: number;
  swayAmp: number;
  swayOffset: number;
  kind: 'orb' | 'crystal' | 'frost';
}

/**
 * Full-viewport snow & Doomsday frost VFX overlay with layered depth, 6-point crystals, and cursor breeze.
 */
export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouseX = -1000;
    let mouseY = -1000;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseX = e.touches[0].clientX;
        mouseY = e.touches[0].clientY;
      }
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    const flakes: Snowflake[] = [];
    const flakeCount = Math.min(Math.max(Math.floor(width / 20), 36), 75);

    const colors = [
      'rgba(255, 255, 255, ',  // Crisp Snow White
      'rgba(255, 255, 255, ',  // Weighted extra white snow
      'rgba(226, 232, 240, ',  // Frost Silver
      'rgba(219, 234, 254, ',  // Ice Blue-White
      'rgba(167, 243, 208, ',  // Doomsday Emerald Frost
    ];

    for (let i = 0; i < flakeCount; i++) {
      const rand = Math.random();
      const kind: Snowflake['kind'] = rand > 0.72 ? 'crystal' : rand > 0.2 ? 'orb' : 'frost';
      const depth = Math.random(); // 0 = far, 1 = near
      const size = kind === 'crystal' ? 2.8 + depth * 2.6 : 1.2 + depth * 2.8;

      flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size,
        speedX: (Math.random() - 0.5) * 0.25,
        speedY: 0.45 + depth * 1.15,
        opacity: 0.25 + depth * 0.55,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 0.6,
        swaySpeed: 0.008 + Math.random() * 0.015,
        swayAmp: 0.25 + Math.random() * 0.55,
        swayOffset: Math.random() * 100,
        kind,
      });
    }

    let tick = 0;

    const drawCrystal = (r: number, color: string, opacity: number) => {
      ctx.strokeStyle = `${color}${opacity})`;
      ctx.lineWidth = 0.9;
      ctx.lineCap = 'round';

      for (let arm = 0; arm < 6; arm++) {
        ctx.save();
        ctx.rotate((arm * Math.PI) / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -r);
        // Tiny crystalline side-branches
        ctx.moveTo(0, -r * 0.55);
        ctx.lineTo(-r * 0.28, -r * 0.78);
        ctx.moveTo(0, -r * 0.55);
        ctx.lineTo(r * 0.28, -r * 0.78);
        ctx.stroke();
        ctx.restore();
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      tick += 1;

      flakes.forEach((f) => {
        const sway = Math.sin(tick * f.swaySpeed + f.swayOffset) * f.swayAmp;
        f.x += f.speedX + sway;
        f.y += f.speedY;
        f.rotation += f.rotationSpeed;

        // Interactive cursor breeze
        const dx = f.x - mouseX;
        const dy = f.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110 && dist > 0) {
          const force = (110 - dist) / 110;
          f.x += (dx / dist) * force * 1.8;
          f.y += (dy / dist) * force * 1.2;
        }

        // Wrap around viewport
        if (f.y > height + 16) {
          f.y = -16;
          f.x = Math.random() * width;
        }
        if (f.x < -20) f.x = width + 20;
        if (f.x > width + 20) f.x = -20;

        ctx.save();
        ctx.translate(f.x, f.y);

        if (f.kind === 'crystal') {
          ctx.rotate((f.rotation * Math.PI) / 180);
          drawCrystal(f.size, f.color, f.opacity);
        } else if (f.kind === 'orb') {
          const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, f.size);
          grad.addColorStop(0, `${f.color}${f.opacity})`);
          grad.addColorStop(0.55, `${f.color}${f.opacity * 0.5})`);
          grad.addColorStop(1, `${f.color}0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(0, 0, f.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `${f.color}${f.opacity})`;
          ctx.shadowColor = f.color.includes('167') ? '#34D399' : '#FFFFFF';
          ctx.shadowBlur = 6;
          ctx.beginPath();
          ctx.arc(0, 0, f.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-30 opacity-90 transition-opacity duration-700"
      aria-hidden="true"
    />
  );
}
