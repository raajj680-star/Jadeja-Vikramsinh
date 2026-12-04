import React, { useEffect, useRef } from 'react';

export type AnimationPhase = 'floating' | 'gathering' | 'macro' | 'sweep' | 'ambient';

interface CarbonParticleCanvasProps {
  phase?: AnimationPhase;
  phaseProgress?: number;
  mouseX?: number;
  mouseY?: number;
  className?: string;
  variant?: 'light' | 'dark';
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  baseSize: number;
  opacity: number;
  baseOpacity: number;
  rotation: number;
  vRot: number;
  aspect: number;
  color: string;
  isDust: boolean;
  isMineralFleck: boolean;
  zDepth: number;
  facetPoints: { dx: number; dy: number }[];
  oscillationSpeed: number;
  oscillationOffset: number;
}

export const CarbonParticleCanvas: React.FC<CarbonParticleCanvasProps> = ({
  mouseX = 0,
  mouseY = 0,
  className = '',
  variant = 'dark',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameId = useRef<number | null>(null);
  const mouseRef = useRef({ x: mouseX, y: mouseY, smoothX: 0, smoothY: 0 });

  useEffect(() => {
    mouseRef.current.x = mouseX;
    mouseRef.current.y = mouseY;
  }, [mouseX, mouseY]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 650);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.parentElement.clientWidth;
      height = canvas.parentElement.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Realistic carbon particles: micro charcoal fragments, graphite motes & mineral flecks
    const isLightMode = variant === 'light';
    const particleCount = isLightMode ? 26 : 85;
    const particles: Particle[] = [];

    const charcoalColors = isLightMode
      ? [
          'rgba(26, 32, 44, ',
          'rgba(45, 55, 72, ',
          'rgba(74, 85, 104, ',
        ]
      : [
          'rgba(18, 22, 28, ',
          'rgba(28, 36, 46, ',
          'rgba(45, 54, 68, ',
          'rgba(70, 80, 95, ',
        ];

    const mineralColors = [
      'rgba(198, 138, 60, ', // Natural warm copper/gold mineral fleck
      'rgba(214, 166, 44, ', // Micro amber crystal facet
      'rgba(212, 160, 44, ', // Golden specular fleck
    ];

    for (let i = 0; i < particleCount; i++) {
      const isDust = i % 3 === 0;
      const isMineralFleck = !isDust && i % 5 === 0;
      const zDepth = Math.random();

      // Particle sizing with depth scaling
      const baseSize = isLightMode
        ? (isDust ? 0.7 + Math.random() * 1.0 : isMineralFleck ? 1.0 + Math.random() * 1.5 : 1.4 + Math.random() * 2.0)
        : (isDust ? 0.8 + Math.random() * 1.4 : isMineralFleck ? 1.2 + Math.random() * 1.8 : 1.8 + Math.random() * 3.2);

      const baseOpacity = isLightMode
        ? (isDust ? 0.10 + Math.random() * 0.15 : isMineralFleck ? 0.18 + Math.random() * 0.22 : 0.12 + Math.random() * 0.20)
        : (isDust ? 0.2 + Math.random() * 0.35 : isMineralFleck ? 0.45 + Math.random() * 0.45 : 0.35 + Math.random() * 0.55);

      // Irregular polygon facets for natural carbon crystalline fracturing
      const sides = isMineralFleck ? 4 : 4 + Math.floor(Math.random() * 3);
      const facetPoints: { dx: number; dy: number }[] = [];
      for (let s = 0; s < sides; s++) {
        const angle = (s / sides) * Math.PI * 2;
        const radiusDistort = 0.65 + Math.random() * 0.7;
        facetPoints.push({
          dx: Math.cos(angle) * radiusDistort,
          dy: Math.sin(angle) * radiusDistort,
        });
      }

      // Initial coordinates spread across viewport
      const x = Math.random() * width;
      const y = Math.random() * height;

      const colorBase = isMineralFleck
        ? mineralColors[Math.floor(Math.random() * mineralColors.length)]
        : isDust
        ? 'rgba(60, 72, 88, '
        : charcoalColors[Math.floor(Math.random() * charcoalColors.length)];

      particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 0.28,
        vy: -0.15 - Math.random() * 0.35, // Gentle natural thermal updraft
        size: baseSize,
        baseSize,
        opacity: baseOpacity,
        baseOpacity,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.012,
        aspect: 0.65 + Math.random() * 0.7,
        color: colorBase,
        isDust,
        isMineralFleck,
        zDepth,
        facetPoints,
        oscillationSpeed: 0.0008 + Math.random() * 0.0012,
        oscillationOffset: Math.random() * Math.PI * 2,
      });
    }

    let lastTime = performance.now();

    // Render loop
    const render = (time: number) => {
      const dt = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.clearRect(0, 0, width * dpr, height * dpr);

      // Smooth mouse parallax damping
      mouseRef.current.smoothX += (mouseRef.current.x - mouseRef.current.smoothX) * 0.05;
      mouseRef.current.smoothY += (mouseRef.current.y - mouseRef.current.smoothY) * 0.05;

      const pX = mouseRef.current.smoothX * 22;
      const pY = mouseRef.current.smoothY * 16;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Atmospheric thermal drift with gentle horizontal sine wave float
        const wave = Math.sin(time * p.oscillationSpeed + p.oscillationOffset);
        p.x += (p.vx + wave * 0.35) * (p.zDepth * 0.6 + 0.7);
        p.y += p.vy * (p.zDepth * 0.8 + 0.6);
        p.rotation += p.vRot;

        // Wrap around seamlessly
        if (p.y < -30) {
          p.y = height + 25;
          p.x = Math.random() * width;
        }
        if (p.x < -30) p.x = width + 25;
        if (p.x > width + 30) p.x = -25;

        // Render particle with depth parallax
        ctx.save();
        const renderX = p.x + pX * p.zDepth;
        const renderY = p.y + pY * p.zDepth;

        ctx.translate(renderX, renderY);
        ctx.rotate(p.rotation);
        ctx.scale(1, p.aspect);

        ctx.fillStyle = `${p.color}${p.opacity})`;

        ctx.beginPath();
        const r = p.size;
        for (let pt = 0; pt < p.facetPoints.length; pt++) {
          const fx = p.facetPoints[pt].dx * r;
          const fy = p.facetPoints[pt].dy * r;
          if (pt === 0) ctx.moveTo(fx, fy);
          else ctx.lineTo(fx, fy);
        }
        ctx.closePath();
        ctx.fill();

        ctx.restore();
      }

      animFrameId.current = requestAnimationFrame(render);
    };

    animFrameId.current = requestAnimationFrame(render);

    return () => {
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ width: '100%', height: '100%' }}
    />
  );
};
