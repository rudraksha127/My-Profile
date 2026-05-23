"use client";

import { useEffect, useRef, useMemo } from "react";
import { useMobileDetect } from "@/hooks/useCustomHooks";

interface Particle {
  el: HTMLDivElement;
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  driftAmp: number;
  driftFreq: number;
  phase: number;
  opacity: number;
  opacitySpeed: number;
  color: string;
}

const COLORS = [
  "#dc2626", "#2563eb", "#ca8a04", "#16a34a", "#7c3aed",
  "#dc2626", "#2563eb", "#ca8a04", "#16a34a", "#7c3aed",
  "#dc2626", "#2563eb", "#ca8a04",
];

export default function FloatingParticles() {
  const containerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);
  const isMobile = useMobileDetect();
  const count = isMobile ? 30 : 60;

  // Create particles once
  const particleData = useMemo(() => {
    const w = typeof window !== 'undefined' ? window.innerWidth : 1920;
    const h = typeof window !== 'undefined' ? window.innerHeight : 1080;
    return Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: 2 + Math.random() * 4,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: (Math.random() - 0.5) * 0.3 - 0.1,
      driftAmp: 10 + Math.random() * 30,
      driftFreq: 0.005 + Math.random() * 0.01,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.3 + Math.random() * 0.5,
      opacitySpeed: 0.005 + Math.random() * 0.01,
      color: COLORS[i % COLORS.length],
    }));
  }, [count]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Create DOM elements
    particlesRef.current = particleData.map((data) => {
      const el = document.createElement("div");
      el.style.position = "absolute";
      el.style.width = `${data.size}px`;
      el.style.height = `${data.size}px`;
      el.style.borderRadius = "50%";
      el.style.background = data.color;
      el.style.boxShadow = `0 0 ${data.size * 2}px ${data.color}60, 0 0 ${data.size * 4}px ${data.color}30`;
      el.style.pointerEvents = "none";
      el.style.willChange = "transform, opacity";
      el.style.left = `${data.x}px`;
      el.style.top = `${data.y}px`;
      container.appendChild(el);

      return {
        el,
        ...data,
        opacity: data.opacity,
      };
    });

    // Animation
    let time = 0;
    const animate = () => {
      time++;
      const particles = particlesRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        
        p.x += p.speedX;
        p.y += p.speedY;
        
        // Drift
        p.x += Math.sin(time * p.driftFreq + p.phase) * 0.3;
        p.y += Math.cos(time * p.driftFreq * 0.7 + p.phase) * 0.2;
        
        // Opacity pulse
        p.opacity += Math.sin(time * p.opacitySpeed) * 0.005;
        p.opacity = Math.max(0.2, Math.min(0.9, p.opacity));

        // Wrap around screen
        if (p.x < -10) p.x = window.innerWidth + 10;
        if (p.x > window.innerWidth + 10) p.x = -10;
        if (p.y < -10) p.y = window.innerHeight + 10;
        if (p.y > window.innerHeight + 10) p.y = -10;

        p.el.style.transform = `translate(${p.x}px, ${p.y}px)`;
        p.el.style.opacity = String(p.opacity);
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      particlesRef.current.forEach((p) => p.el.remove());
      particlesRef.current = [];
    };
  }, [particleData]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-[3]"
      style={{ willChange: "transform" }}
    />
  );
}
