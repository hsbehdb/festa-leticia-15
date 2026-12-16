import React, { useEffect, useRef } from 'react';

export default function LanternCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationFrameId;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const setSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setSize();
    window.addEventListener('resize', setSize);

    // Estrelas cintilantes no topo do céu
    const starCount = width < 640 ? 55 : 95;
    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.72,
      radius: Math.random() * 1.4 + 0.4,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.025,
    }));

    // Cria uma lanterna com profundidade (0 = distante, 1 = média, 2 = próxima)
    const createLantern = (initialRandomY = false) => {
      const layerRoll = Math.random();
      const layer = layerRoll < 0.45 ? 0 : layerRoll < 0.82 ? 1 : 2;

      const scaleByLayer = [0.42, 0.72, 1.08][layer];
      const baseW = (18 + Math.random() * 6) * scaleByLayer;
      const baseH = baseW * 1.38;

      return {
        layer,
        x: Math.random() * width,
        y: initialRandomY ? Math.random() * height : height + baseH + Math.random() * 120,
        w: baseW,
        h: baseH,
        vy: (0.32 + Math.random() * 0.42) * (0.65 + layer * 0.35),
        swayAmp: (12 + Math.random() * 22) * (0.6 + layer * 0.25),
        swaySpeed: 0.006 + Math.random() * 0.008,
        swayPhase: Math.random() * Math.PI * 2,
        flickerPhase: Math.random() * Math.PI * 2,
        flickerSpeed: 0.07 + Math.random() * 0.06,
        alphaMax: [0.45, 0.78, 0.96][layer],
      };
    };

    const lanternTotal = width < 640 ? 26 : 42;
    const lanterns = Array.from({ length: lanternTotal }, () => createLantern(true)).sort(
      (a, b) => a.layer - b.layer
    );

    // Pó mágico dourado subindo junto com as lanternas
    const sparkTotal = width < 640 ? 28 : 48;
    const sparks = Array.from({ length: sparkTotal }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.8 + 0.6,
      vy: 0.4 + Math.random() * 0.7,
      vx: (Math.random() - 0.5) * 0.3,
      phase: Math.random() * Math.PI * 2,
    }));

    // Faíscas extras ao tocar/clicar na tela
    const burstSparks = [];
    const handlePointerDown = (e) => {
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      for (let i = 0; i < 14; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.6 + Math.random() * 1.8;
        burstSparks.push({
          x: px,
          y: py,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.9,
          life: 1,
          decay: 0.014 + Math.random() * 0.015,
          r: 1.2 + Math.random() * 2,
        });
      }
    };
    window.addEventListener('pointerdown', handlePointerDown);

    const drawBackground = () => {
      // Gradiente céu noturno real -> horizonte âmbar dourado
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, '#070312');
      skyGrad.addColorStop(0.45, '#14082b');
      skyGrad.addColorStop(0.78, '#261047');
      skyGrad.addColorStop(0.94, '#3d1c47');
      skyGrad.addColorStop(1, '#54293d');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // Brilho suave de horizonte (reflexo das lanternas no lago)
      const horizonGlow = ctx.createRadialGradient(
        width * 0.5,
        height * 1.02,
        10,
        width * 0.5,
        height * 1.02,
        Math.max(width * 0.75, 420)
      );
      horizonGlow.addColorStop(0, 'rgba(251, 191, 36, 0.24)');
      horizonGlow.addColorStop(0.5, 'rgba(217, 119, 6, 0.09)');
      horizonGlow.addColorStop(1, 'rgba(217, 119, 6, 0)');
      ctx.fillStyle = horizonGlow;
      ctx.fillRect(0, 0, width, height);
    };

    const drawLantern = (l) => {
      l.y -= l.vy;
      l.swayPhase += l.swaySpeed;
      l.flickerPhase += l.flickerSpeed;

      const currentX = l.x + Math.sin(l.swayPhase) * l.swayAmp;
      const tilt = Math.cos(l.swayPhase) * 0.08;
      const flicker = 0.92 + Math.sin(l.flickerPhase) * 0.08;

      // Fade suave ao surgir embaixo e ao sumir no topo
      let edgeAlpha = 1;
      if (l.y > height - 60) {
        edgeAlpha = Math.max(0, (height + l.h - l.y) / (60 + l.h));
      } else if (l.y < 110) {
        edgeAlpha = Math.max(0, l.y / 110);
      }

      const alpha = l.alphaMax * edgeAlpha;

      if (l.y < -l.h * 2) {
        Object.assign(l, createLantern(false));
        return;
      }

      ctx.save();
      ctx.translate(currentX, l.y);
      ctx.rotate(tilt);
      ctx.globalAlpha = alpha;

      // Halo externo luminoso
      const haloRadius = l.w * 2.5 * flicker;
      const halo = ctx.createRadialGradient(0, 0, l.w * 0.15, 0, 0, haloRadius);
      halo.addColorStop(0, 'rgba(254, 240, 138, 0.42)');
      halo.addColorStop(0.45, 'rgba(245, 158, 11, 0.16)');
      halo.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, haloRadius, 0, Math.PI * 2);
      ctx.fill();

      // Corpo trapezoidal arredondado da lanterna de papel
      const topW = l.w * 0.54;
      const botW = l.w * 0.36;
      const halfH = l.h * 0.5;

      const bodyGrad = ctx.createLinearGradient(0, -halfH, 0, halfH);
      bodyGrad.addColorStop(0, '#f59e0b');
      bodyGrad.addColorStop(0.48, '#fde047');
      bodyGrad.addColorStop(0.85, '#fef9c3');
      bodyGrad.addColorStop(1, '#ffffff');

      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.moveTo(-topW, -halfH * 0.72);
      ctx.quadraticCurveTo(0, -halfH * 1.08, topW, -halfH * 0.72);
      ctx.lineTo(botW, halfH * 0.85);
      ctx.quadraticCurveTo(0, halfH * 0.96, -botW, halfH * 0.85);
      ctx.closePath();
      ctx.fill();

      // Detalhes extras para lanternas médias e próximas
      if (l.layer >= 1) {
        // Nervuras verticais sutis do papel
        ctx.strokeStyle = 'rgba(180, 83, 9, 0.25)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(0, -halfH * 0.9);
        ctx.lineTo(0, halfH * 0.88);
        ctx.stroke();

        // Aro escuro na base e no topo
        ctx.strokeStyle = 'rgba(120, 53, 15, 0.65)';
        ctx.lineWidth = l.layer === 2 ? 1.5 : 1;
        ctx.beginPath();
        ctx.moveTo(-botW, halfH * 0.85);
        ctx.lineTo(botW, halfH * 0.85);
        ctx.stroke();

        // Núcleo brilhante da chama na base
        const coreGrad = ctx.createRadialGradient(
          0,
          halfH * 0.52,
          0.5,
          0,
          halfH * 0.52,
          l.w * 0.35 * flicker
        );
        coreGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
        coreGrad.addColorStop(1, 'rgba(254, 240, 138, 0)');
        ctx.fillStyle = coreGrad;
        ctx.beginPath();
        ctx.arc(0, halfH * 0.52, l.w * 0.35 * flicker, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    const render = () => {
      drawBackground();

      // Desenha estrelas cintilantes
      for (const s of stars) {
        s.phase += s.speed;
        const starAlpha = 0.25 + ((Math.sin(s.phase) + 1) / 2) * 0.7;
        ctx.fillStyle = `rgba(254, 249, 195, ${starAlpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Desenha partículas de pó dourado subindo
      for (const sp of sparks) {
        sp.y -= sp.vy;
        sp.x += sp.vx;
        sp.phase += 0.05;
        if (sp.y < -10) {
          sp.y = height + 10;
          sp.x = Math.random() * width;
        }
        const spAlpha = 0.25 + ((Math.sin(sp.phase) + 1) / 2) * 0.6;
        ctx.fillStyle = `rgba(253, 224, 71, ${spAlpha})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Desenha todas as lanternas subindo
      for (const l of lanterns) {
        drawLantern(l);
      }

      // Desenha faíscas do toque na tela
      for (let i = burstSparks.length - 1; i >= 0; i--) {
        const b = burstSparks[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy -= 0.02;
        b.life -= b.decay;
        if (b.life <= 0) {
          burstSparks.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(254, 240, 138, ${b.life})`;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r * b.life, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', setSize);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}
