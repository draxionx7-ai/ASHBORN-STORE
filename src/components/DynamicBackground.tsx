import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useStore } from '../store';

export const DynamicBackground: React.FC = () => {
  const location = useLocation();
  const { theme } = useStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: any[] = [];
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const isKingDesk = location.pathname.includes('king') || location.pathname.includes('admin');
    const isLogin = location.pathname.includes('login') || location.pathname.includes('auth');
    
    // Global Network
    if (!isKingDesk && !isLogin) {
      const color = theme === 'light' ? '6, 182, 212' : '168, 85, 247';
      const numParticles = 80;
      
      for (let i = 0; i < numParticles; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 3,
          vy: (Math.random() - 0.5) * 3,
          radius: Math.random() * 2 + 1
        });
      }

      const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = 0; i < numParticles; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          
          if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
          if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
          
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${color}, 0.9)`;
          ctx.fill();
          
          for (let j = i + 1; j < numParticles; j++) {
            const p2 = particles[j];
            const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
            if (dist < 100) {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `rgba(${color}, ${Math.max(0.1, 1 - dist / 100)})`;
              ctx.lineWidth = 0.5;
              ctx.stroke();
            }
          }
        }
        animationFrameId = requestAnimationFrame(draw);
      };
      draw();
    } 
    // King Desk
    else if (isKingDesk) {
      const numParticles = 100;
      for (let i = 0; i < numParticles; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: Math.random() * -1 - 0.5,
          radius: Math.random() * 2 + 1,
          alpha: Math.random()
        });
      }

      const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < numParticles; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.alpha += (Math.random() - 0.5) * 0.05;
          if (p.alpha < 0) p.alpha = 0;
          if (p.alpha > 1) p.alpha = 1;
          
          if (p.y < 0) {
            p.y = canvas.height;
            p.x = Math.random() * canvas.width;
          }
          
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(251, 191, 36, ${p.alpha})`;
          ctx.shadowBlur = 10;
          ctx.shadowColor = 'rgba(251, 191, 36, 0.8)';
          ctx.fill();
        }
        ctx.shadowBlur = 0; // reset
        animationFrameId = requestAnimationFrame(draw);
      };
      draw();
    }
    // Login
    else if (isLogin) {
      const numParticles = 30;
      for (let i = 0; i < numParticles; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          radius: Math.random() * 40 + 20,
          sides: Math.floor(Math.random() * 3) + 4, // 4, 5, or 6 sides
          angle: Math.random() * Math.PI * 2,
          vAngle: (Math.random() - 0.5) * 0.02
        });
      }

      const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < numParticles; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.angle += p.vAngle;
          
          if (p.x < -p.radius) p.x = canvas.width + p.radius;
          if (p.x > canvas.width + p.radius) p.x = -p.radius;
          if (p.y < -p.radius) p.y = canvas.height + p.radius;
          if (p.y > canvas.height + p.radius) p.y = -p.radius;
          
          ctx.beginPath();
          for (let j = 0; j < p.sides; j++) {
            const angle = p.angle + (j * Math.PI * 2) / p.sides;
            const px = p.x + Math.cos(angle) * p.radius;
            const py = p.y + Math.sin(angle) * p.radius;
            if (j === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.strokeStyle = `rgba(34, 211, 238, 0.15)`;
          if (theme === 'dark') {
            ctx.strokeStyle = `rgba(168, 85, 247, 0.15)`;
          }
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        animationFrameId = requestAnimationFrame(draw);
      };
      draw();
    }

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [location.pathname, theme]);

  return (
    <div 
      className="fixed inset-0 pointer-events-none" 
      style={{ 
        zIndex: -9999, 
        filter: 'drop-shadow(0 0 15px #a855f7) drop-shadow(0 0 30px #d946ef) brightness(1.5)',
        background: 'radial-gradient(circle at 50% 50%, rgba(126, 34, 206, 0.2) 0%, rgba(0, 0, 0, 0) 70%)',
        animationDuration: '20s'
      }}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full opacity-80"
      />
    </div>
  );
};
