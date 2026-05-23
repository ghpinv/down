import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  decay?: number;
  color?: string;
}

export default function ParticleCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Resize behavior using ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        canvas.width = width;
        canvas.height = height;
        
        // Spawn initial background particles if list is empty
        if (particlesRef.current.length === 0) {
          const count = Math.min(Math.floor((width * height) / 25000), 50);
          for (let i = 0; i < count; i++) {
            particlesRef.current.push({
              x: Math.random() * width,
              y: Math.random() * height,
              vx: (Math.random() - 0.5) * 0.4,
              vy: (Math.random() - 0.5) * 0.4,
              radius: Math.random() * 2 + 1,
              alpha: Math.random() * 0.5 + 0.1,
            });
          }
        }
      }
    });

    resizeObserver.observe(container);

    let animationId: number;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw faint background radial glow
      const midX = canvas.width / 2;
      const midY = canvas.height / 2;
      const bgGlow = ctx.createRadialGradient(midX, midY, 10, midX, midY, Math.max(canvas.width, canvas.height) * 0.8);
      bgGlow.addColorStop(0, 'rgba(127, 29, 29, 0.08)'); // Very soft dark crimson
      bgGlow.addColorStop(0.5, 'rgba(15, 15, 20, 0)');
      ctx.fillStyle = bgGlow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // If mouse is active, draw a custom cursor aura glow
      if (mouseRef.current.active) {
        const mx = mouseRef.current.x;
        const my = mouseRef.current.y;
        const cursorGlow = ctx.createRadialGradient(mx, my, 0, mx, my, 120);
        cursorGlow.addColorStop(0, 'rgba(239, 68, 68, 0.07)'); // Crimson highlights
        cursorGlow.addColorStop(1, 'rgba(239, 68, 68, 0)');
        ctx.fillStyle = cursorGlow;
        ctx.beginPath();
        ctx.arc(mx, my, 120, 0, Math.PI * 2);
        ctx.fill();
      }

      // Render & Update particles
      const particles = particlesRef.current;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        // Bounce or wrap background particles
        if (!p.decay) {
          if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
          if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        } else {
          // Exploded sparks decay to invisible and disappear
          p.alpha -= p.decay;
          if (p.alpha <= 0) {
            particles.splice(i, 1);
            continue;
          }
        }

        ctx.fillStyle = p.color || `rgba(239, 68, 68, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        // Join closely situated nodes with faint network lines
        if (!p.decay) {
          for (let j = i - 1; j >= 0; j--) {
            const p2 = particles[j];
            if (!p2.decay) {
              const dx = p.x - p2.x;
              const dy = p.y - p2.y;
              const dist = Math.sqrt(dx * dx + dy * dy);
              if (dist < 110) {
                ctx.strokeStyle = `rgba(239, 68, 68, ${(1 - dist / 110) * 0.07})`;
                ctx.lineWidth = 0.8;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();
              }
            }
          }
        }
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    // Mouse movement interaction handlers
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    // Spawn tiny decorative red sparkles on click
    const handleMouseClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      // Burst of high-tech light dots
      for (let i = 0; i < 18; i++) {
        const theta = Math.random() * Math.PI * 2;
        const speed = Math.random() * 1.8 + 0.6;
        particlesRef.current.push({
          x: clickX,
          y: clickY,
          vx: Math.cos(theta) * speed,
          vy: Math.sin(theta) * speed,
          radius: Math.random() * 2 + 0.5,
          alpha: 1.0,
          decay: Math.random() * 0.03 + 0.015,
          color: Math.random() > 0.4 ? 'rgba(239, 68, 68, 0.8)' : 'rgba(254, 226, 226, 0.95)', // White and bright red sparks combo
        });
      }
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);
    container.addEventListener('click', handleMouseClick);

    return () => {
      resizeObserver.disconnect();
      cancelAnimationFrame(animationId);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      container.removeEventListener('click', handleMouseClick);
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 z-0 pointer-events-auto overflow-hidden">
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
