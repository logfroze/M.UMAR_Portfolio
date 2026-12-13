import { useEffect, useRef } from 'react';
import './ParticlesBackground.css';

export default function ParticlesBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = canvas.getContext('2d');
    let animId = null;
    let isVisible = true;
    let particles = [];

    const getParticleColor = () => {
      const style = getComputedStyle(document.documentElement);
      return style.getPropertyValue('--particle-color').trim() || '88, 166, 255';
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.speedY = (Math.random() - 0.5) * 0.4;
        this.opacity = Math.random() * 0.4 + 0.1;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
      }
      draw(color) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, ${this.opacity})`;
        ctx.fill();
      }
    }

    const isMobile = window.innerWidth < 768;
    const maxParticles = isMobile ? 28 : 65;
    const count = Math.min(maxParticles, Math.floor((canvas.width * canvas.height) / 16000));
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }

    const maxDistSq = isMobile ? 95 * 95 : 120 * 120;
    const drawLines = (color) => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDistSq) {
            const ratio = 1 - Math.sqrt(distSq / maxDistSq);
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(${color}, ${0.06 * ratio})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      if (!isVisible || document.hidden) {
        animId = null;
        return;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const color = getParticleColor();
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw(color);
      }
      drawLines(color);
      animId = requestAnimationFrame(animate);
    };

    const startAnim = () => {
      if (animId === null && isVisible && !document.hidden) {
        animId = requestAnimationFrame(animate);
      }
    };

    let observer;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
          if (isVisible) startAnim();
        },
        { threshold: 0.01 }
      );
      observer.observe(canvas);
    }

    const onVisibility = () => {
      if (!document.hidden && isVisible) startAnim();
    };
    document.addEventListener('visibilitychange', onVisibility);

    startAnim();

    return () => {
      if (animId !== null) cancelAnimationFrame(animId);
      if (observer) observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="particles-canvas" />;
}
