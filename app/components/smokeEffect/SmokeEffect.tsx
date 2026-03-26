"use client";

import { useEffect, useRef, useCallback } from "react";
import "./smokeEffect.css";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  growRate: number;
  rotation: number;
  rotationSpeed: number;
  life: number;
  maxLife: number;
}

export default function SmokeEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const prevMouseRef = useRef({ x: -9999, y: -9999 });
  const rafRef = useRef<number>(0);
  const isMovingRef = useRef(false);
  const moveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const createParticle = useCallback((x: number, y: number, dx: number, dy: number) => {
    const speed = Math.sqrt(dx * dx + dy * dy);
    const angle = Math.atan2(dy, dx);
    const spread = 0.8;
    const count = Math.min(Math.max(Math.floor(speed * 0.15), 1), 4);

    for (let i = 0; i < count; i++) {
      const randomAngle = angle + Math.PI + (Math.random() - 0.5) * spread;
      const randomSpeed = (0.3 + Math.random() * 0.8) * Math.min(speed * 0.12, 2.5);
      const offsetX = (Math.random() - 0.5) * 8;
      const offsetY = (Math.random() - 0.5) * 8;

      const particle: Particle = {
        x: x + offsetX,
        y: y + offsetY,
        vx: Math.cos(randomAngle) * randomSpeed + (Math.random() - 0.5) * 0.4,
        vy: Math.sin(randomAngle) * randomSpeed - (0.2 + Math.random() * 0.5),
        size: 8 + Math.random() * 18,
        alpha: 0.25 + Math.random() * 0.2,
        decay: 0.003 + Math.random() * 0.004,
        growRate: 0.4 + Math.random() * 0.8,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.03,
        life: 0,
        maxLife: 80 + Math.random() * 60,
      };

      particlesRef.current.push(particle);
    }
  }, []);

  const drawSmoke = useCallback(
    (ctx: CanvasRenderingContext2D, particle: Particle) => {
      ctx.save();
      ctx.translate(particle.x, particle.y);
      ctx.rotate(particle.rotation);
      ctx.globalAlpha = particle.alpha;

      const gradient = ctx.createRadialGradient(
        0,
        0,
        particle.size * 0.1,
        0,
        0,
        particle.size
      );
      gradient.addColorStop(0, "rgba(200, 200, 210, 0.6)");
      gradient.addColorStop(0.3, "rgba(180, 180, 195, 0.3)");
      gradient.addColorStop(0.6, "rgba(160, 160, 175, 0.1)");
      gradient.addColorStop(1, "rgba(140, 140, 155, 0)");

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.ellipse(0, 0, particle.size, particle.size * 0.85, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    },
    []
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d")!;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    resize();
    window.addEventListener("resize", resize);

    const handleMouseMove = (e: MouseEvent) => {
      prevMouseRef.current = { ...mouseRef.current };
      mouseRef.current = { x: e.clientX, y: e.clientY };
      isMovingRef.current = true;

      if (moveTimeoutRef.current) clearTimeout(moveTimeoutRef.current);
      moveTimeoutRef.current = setTimeout(() => {
        isMovingRef.current = false;
      }, 80);

      const dx = mouseRef.current.x - prevMouseRef.current.x;
      const dy = mouseRef.current.y - prevMouseRef.current.y;

      if (prevMouseRef.current.x !== -9999) {
        createParticle(e.clientX, e.clientY, dx, dy);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      const particles = particlesRef.current;

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        p.life++;
        p.x += p.vx;
        p.y += p.vy;

        // Slow down gradually
        p.vx *= 0.985;
        p.vy *= 0.985;

        // Slight upward drift (smoke rises)
        p.vy -= 0.008;

        // Expand
        p.size += p.growRate;
        p.growRate *= 0.995;

        // Fade out
        const lifeRatio = p.life / p.maxLife;
        if (lifeRatio < 0.1) {
          p.alpha = (lifeRatio / 0.1) * (0.25 + Math.random() * 0.05);
        } else {
          p.alpha -= p.decay;
        }

        p.rotation += p.rotationSpeed;

        // Random drift for organic feel
        p.vx += (Math.random() - 0.5) * 0.05;
        p.vy += (Math.random() - 0.5) * 0.05;

        if (p.alpha <= 0 || p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        drawSmoke(ctx, p);
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafRef.current);
      if (moveTimeoutRef.current) clearTimeout(moveTimeoutRef.current);
    };
  }, [createParticle, drawSmoke]);

  return (
    <div className="smoke-effect-container">
      <canvas ref={canvasRef} className="smoke-canvas" />
      <div className="smoke-content">
        <h1 className="smoke-title">SMOKE</h1>
        <p className="smoke-subtitle">Move your cursor to create smoke</p>
      </div>
    </div>
  );
}
