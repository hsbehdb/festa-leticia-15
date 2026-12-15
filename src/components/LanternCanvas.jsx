import React, { useEffect, useRef } from 'react';

export default function LanternCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const stars = Array.from({ length: 65 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.3,
      alpha: Math.random(),
      speed: Math.random() * 0.015 + 0.005,
    }));

    const lanterns = Array.from({ length: 18 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 10 + 8,
      speedY: Math.random() * 0.45 + 0.2,
      swayOffset: Math.random() * Math.PI * 2,
      swaySpeed: Math.random() * 0.01 + 0.005,
      opacity: Math.random() * 0.45 + 0.35,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      stars.forEach((s) => {
        s.alpha += s.speed;
        const twinkle = 0.35 + Math.abs(Math.sin(s.alpha)) * 0.65;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 248, 231, ${twinkle})`;
        ctx.fill();
      });

      lanterns.forEach((l) => {
        l.y -= l.speedY;
        l.swayOffset += l.swaySpeed;
        const swayX = l.x + Math.sin(l.swayOffset) * 18;

        if (l.y < -40) {
          l.y = canvas.height + 30;
          l.x = Math.random() * canvas.width;
        }

        const glow = ctx.createRadialGradient(swayX, l.y, 1, swayX, l.y, l.size * 2.4);
        glow.addColorStop(0, `rgba(246, 211, 101, ${l.opacity})`);
        glow.addColorStop(0.5, `rgba(232, 195, 116, ${l.opacity * 0.35})`);
        glow.addColorStop(1, 'rgba(232, 195, 116, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(swayX, l.y, l.size * 2.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 224, 138, ${Math.min(l.opacity + 0.25, 0.95)})`;
        ctx.beginPath();
        ctx.roundRect(swayX - l.size * 0.45, l.y - l.size * 0.6, l.size * 0.9, l.size * 1.2, 4);
        ctx.fill();
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  );
}
