"use client";

import { useEffect, useRef, useCallback } from "react";
import { useMousePosition } from "@/hooks/useCustomHooks";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sparksRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const trailPositions = useRef<{ x: number; y: number }[]>(
    Array.from({ length: 8 }, () => ({ x: 0, y: 0 }))
  );
  const { x, y } = useMousePosition();

  const handleHover = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    const isClickable =
      target.tagName === "A" ||
      target.tagName === "BUTTON" ||
      target.closest("a") ||
      target.closest("button") ||
      target.getAttribute("role") === "button" ||
      target.classList.contains("clickable");

    const isCanvas = target.closest("canvas");

    if (ringRef.current) {
      if (isClickable) {
        ringRef.current.style.width = "60px";
        ringRef.current.style.height = "60px";
        ringRef.current.style.background = "rgba(220, 38, 38, 0.1)";
        ringRef.current.style.borderColor = "rgba(220, 38, 38, 0.6)";
        ringRef.current.textContent = "CLICK";
        ringRef.current.style.fontSize = "8px";
        ringRef.current.style.display = "flex";
        if (dotRef.current) dotRef.current.style.opacity = "0";
      } else if (isCanvas) {
        ringRef.current.style.width = "60px";
        ringRef.current.style.height = "60px";
        ringRef.current.style.background = "rgba(124, 58, 237, 0.15)";
        ringRef.current.style.borderColor = "#7c3aed";
        ringRef.current.textContent = "GRAB";
        ringRef.current.style.fontSize = "8px";
        ringRef.current.style.display = "flex";
        if (dotRef.current) dotRef.current.style.opacity = "0";
      } else {
        ringRef.current.style.width = "40px";
        ringRef.current.style.height = "40px";
        ringRef.current.style.background = "transparent";
        ringRef.current.style.borderColor = "rgba(220, 38, 38, 0.4)";
        ringRef.current.textContent = "";
        if (dotRef.current) dotRef.current.style.opacity = "1";
      }
    }
  }, []);

  const createSparks = useCallback((e: MouseEvent) => {
    const sparkColors = [
      "#dc2626", "#2563eb", "#ca8a04", "#16a34a",
      "#db2777", "#7c3aed", "#1a1a2e", "#f8f8f8"
    ];
    if (!sparksRef.current) return;

    for (let i = 0; i < 8; i++) {
      const spark = document.createElement("div");
      spark.style.position = "fixed";
      spark.style.width = "4px";
      spark.style.height = "4px";
      spark.style.borderRadius = "50%";
      spark.style.background = sparkColors[i];
      spark.style.pointerEvents = "none";
      spark.style.zIndex = "99998";
      spark.style.left = `${e.clientX}px`;
      spark.style.top = `${e.clientY}px`;

      const angle = (i / 8) * Math.PI * 2;
      const distance = 60 + Math.random() * 40;
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance;

      spark.animate(
        [
          { transform: "translate(0, 0) scale(1)", opacity: 1 },
          { transform: `translate(${dx}px, ${dy}px) scale(0)`, opacity: 0 },
        ],
        { duration: 400, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" }
      );

      sparksRef.current.appendChild(spark);
      setTimeout(() => spark.remove(), 500);
    }
  }, []);

  useEffect(() => {
    document.addEventListener("mouseover", handleHover);
    document.addEventListener("click", createSparks);
    return () => {
      document.removeEventListener("mouseover", handleHover);
      document.removeEventListener("click", createSparks);
    };
  }, [handleHover, createSparks]);

  useEffect(() => {
    mousePos.current = { x, y };
  }, [x, y]);

  useEffect(() => {
    let rafId: number;
    const animate = () => {
      const ring = ringRef.current;
      const dot = dotRef.current;

      if (ring) {
        const factor = 0.08;
        ringPos.current.x += (mousePos.current.x - ringPos.current.x) * factor;
        ringPos.current.y += (mousePos.current.y - ringPos.current.y) * factor;
        ring.style.left = `${ringPos.current.x - 20}px`;
        ring.style.top = `${ringPos.current.y - 20}px`;
      }

      if (dot) {
        dot.style.left = `${mousePos.current.x - 4}px`;
        dot.style.top = `${mousePos.current.y - 4}px`;
      }

      // Trail
      trailPositions.current[0] = { x: mousePos.current.x, y: mousePos.current.y };
      for (let i = 1; i < 8; i++) {
        trailPositions.current[i].x +=
          (trailPositions.current[i - 1].x - trailPositions.current[i].x) * 0.2;
        trailPositions.current[i].y +=
          (trailPositions.current[i - 1].y - trailPositions.current[i].y) * 0.2;
      }

      trailRefs.current.forEach((trail, i) => {
        if (trail) {
          trail.style.left = `${trailPositions.current[i].x - 3}px`;
          trail.style.top = `${trailPositions.current[i].y - 3}px`;
          trail.style.opacity = `${1 - i * 0.1}`;
          trail.style.transform = `scale(${1 - i * 0.08})`;
        }
      });

      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <>
      {/* Sparks container */}
      <div ref={sparksRef} />

      {/* Trail rings */}
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          ref={(el) => { trailRefs.current[i] = el; }}
          className="custom-cursor"
          style={{
            position: "fixed",
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            background: `rgba(220, 38, 38, ${0.3 - i * 0.03})`,
            pointerEvents: "none",
            zIndex: 99996,
            transition: "opacity 0.1s",
            willChange: "transform",
          }}
        />
      ))}

      {/* Dot */}
      <div
        ref={dotRef}
        className="custom-cursor"
        style={{
          position: "fixed",
          width: "8px",
          height: "8px",
          borderRadius: "50%",
          background: "#dc2626",
          boxShadow: "0 0 10px rgba(220, 38, 38, 0.8), 0 0 20px rgba(220, 38, 38, 0.4)",
          pointerEvents: "none",
          zIndex: 99997,
          willChange: "transform",
        }}
      />

      {/* Ring */}
      <div
        ref={ringRef}
        className="custom-cursor flex items-center justify-center"
        style={{
          position: "fixed",
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          border: "1.5px solid rgba(220, 38, 38, 0.4)",
          pointerEvents: "none",
          zIndex: 99997,
          fontFamily: "'JetBrains Mono', monospace",
          fontWeight: 700,
          color: "#dc2626",
          letterSpacing: "1px",
          transition: "width 0.3s, height 0.3s, background 0.3s, border-color 0.3s",
          willChange: "transform",
        }}
      />
    </>
  );
}
