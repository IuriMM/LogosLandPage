import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  targetAlpha: number;
}

export const GlowingBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const particleCount = 40; // Maintain performance by having a moderate number of particles
    const colors = ['#7fee64', '#c8f9b6', '#ffffff'];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createParticle = (initRandomY = false): Particle => {
      const size = Math.random() * 2 + 1;
      return {
        x: Math.random() * canvas.width,
        y: initRandomY ? Math.random() * canvas.height : canvas.height + 10,
        vx: (Math.random() - 0.5) * 0.15,
        vy: -(Math.random() * 0.25 + 0.1), // Float upwards
        size,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.4 + 0.1,
        targetAlpha: Math.random() * 0.5 + 0.2
      };
    };

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(createParticle(true));
      }
    };

    const updateAndDraw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, idx) => {
        // Update physics
        p.x += p.vx;
        p.y += p.vy;

        // Soft fade in/out near edges
        if (p.y < 100) {
          p.alpha -= 0.005;
        } else if (p.alpha < p.targetAlpha) {
          p.alpha += 0.005;
        }

        // Recirculate particles that go off-screen
        if (p.y < -10 || p.x < -10 || p.x > canvas.width + 10 || p.alpha <= 0) {
          particles[idx] = createParticle(false);
          return;
        }

        // Draw glowing particle
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = p.size * 3;
        ctx.shadowColor = p.color;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(updateAndDraw);
    };

    resizeCanvas();
    initParticles();
    updateAndDraw();

    window.addEventListener('resize', resizeCanvas);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-[#030303]">
      {/* Large Glowing Ambient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-brand-green/5 filter blur-[150px] animate-pulse pointer-events-none" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] rounded-full bg-brand-light/5 filter blur-[180px] animate-pulse pointer-events-none" style={{ animationDuration: '12s' }} />
      
      {/* Canvas for particle animation */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full opacity-60 pointer-events-none"
      />
    </div>
  );
};
