import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  pulseSpeed: number;
}

export const ParticleCanvas: React.FC<{ themeGlow?: string }> = ({ themeGlow = 'purple' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const colors =
      themeGlow === 'blue'
        ? ['rgba(59, 130, 246, ', 'rgba(96, 165, 250, ', 'rgba(147, 197, 253, ']
        : themeGlow === 'pink'
        ? ['rgba(236, 72, 153, ', 'rgba(244, 114, 182, ', 'rgba(168, 85, 247, ']
        : themeGlow === 'emerald'
        ? ['rgba(34, 197, 94, ', 'rgba(52, 211, 153, ', 'rgba(59, 130, 246, ']
        : ['rgba(139, 92, 246, ', 'rgba(168, 85, 247, ', 'rgba(59, 130, 246, '];

    const particlesCount = Math.min(45, Math.floor((width * height) / 25000));
    const particles: Particle[] = [];

    for (let i = 0; i < particlesCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2 + 1,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.5 + 0.2,
        pulseSpeed: 0.005 + Math.random() * 0.01,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw background glow orbs
      const grad1 = ctx.createRadialGradient(width * 0.2, height * 0.3, 10, width * 0.2, height * 0.3, width * 0.4);
      grad1.addColorStop(0, 'rgba(139, 92, 246, 0.12)');
      grad1.addColorStop(1, 'rgba(8, 17, 32, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const grad2 = ctx.createRadialGradient(width * 0.8, height * 0.7, 10, width * 0.8, height * 0.7, width * 0.5);
      grad2.addColorStop(0, 'rgba(59, 130, 246, 0.1)');
      grad2.addColorStop(1, 'rgba(8, 17, 32, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      // Draw floating particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        p.alpha += p.pulseSpeed;
        if (p.alpha > 0.7 || p.alpha < 0.15) {
          p.pulseSpeed = -p.pulseSpeed;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.alpha.toFixed(2)})`;
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color + '0.8)';
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [themeGlow]);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />;
};
