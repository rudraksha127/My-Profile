"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { RANGER_COLORS, type RangerColor } from "@/lib/utils";

interface RangerCardProps {
  skill: {
    id: string;
    name: string;
    color: RangerColor;
    level: number;
    description: string;
  };
  index: number;
  inView: boolean;
}

function RangerSuit({ color }: { color: RangerColor }) {
  const c = RANGER_COLORS[color];
  return (
    <svg
      width="80"
      height="100"
      viewBox="0 0 80 100"
      className="w-16 h-20 md:w-20 md:h-24"
      style={{ filter: `drop-shadow(0 0 12px ${c.glow}) drop-shadow(0 0 24px ${c.glow}40)` }}
    >
      {/* Helmet */}
      <ellipse cx="40" cy="18" rx="18" ry="16" fill={c.primary} />
      <rect x="22" y="12" width="36" height="12" rx="4" fill={c.secondary} />
      {/* Visor */}
      <rect x="28" y="14" width="24" height="6" rx="3" fill="#fff" opacity="0.9" />
      <rect x="30" y="15" width="20" height="4" rx="2" fill={c.primary} />
      {/* Chest */}
      <rect x="26" y="32" width="28" height="28" rx="6" fill={c.primary} />
      <rect x="28" y="34" width="24" height="24" rx="4" fill={c.secondary} />
      {/* Chest diamond */}
      <polygon
        points="40,36 46,44 40,52 34,44"
        fill="#f59e0b"
        opacity="0.8"
      />
      {/* Arms */}
      <rect x="14" y="34" width="12" height="22" rx="5" fill={c.primary} />
      <rect x="54" y="34" width="12" height="22" rx="5" fill={c.primary} />
      {/* Hands */}
      <circle cx="20" cy="58" r="4" fill={c.secondary} />
      <circle cx="60" cy="58" r="4" fill={c.secondary} />
      {/* Waist */}
      <rect x="28" y="58" width="24" height="8" rx="2" fill={c.secondary} />
      {/* Legs */}
      <rect x="30" y="64" width="8" height="28" rx="3" fill={c.primary} />
      <rect x="42" y="64" width="8" height="28" rx="3" fill={c.primary} />
      {/* Boots */}
      <rect x="28" y="88" width="12" height="8" rx="3" fill={c.secondary} />
      <rect x="40" y="88" width="12" height="8" rx="3" fill={c.secondary} />
    </svg>
  );
}

export default function RangerCard({ skill, index, inView }: RangerCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [, setHovered] = useState(false);
  const hoverTimerRef = useRef<NodeJS.Timeout>(undefined);
  const c = RANGER_COLORS[skill.color];

  const handleMouseMove = (e: React.MouseEvent) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    const rotateX = (relY - 0.5) * -20;
    const rotateY = (relX - 0.5) * 20;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

    // Spotlight follow
    card.style.background = `
      radial-gradient(
        circle at ${relX * 100}% ${relY * 100}%,
        ${c.glow} 0%,
        rgba(255,255,255,0.03) 40%,
        transparent 70%
      ),
      linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)
    `;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (card) {
      card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
      card.style.background = "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)";
    }
    setHovered(false);
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
  };

  const handleMouseEnter = () => {
    setHovered(true);
    // Easter egg: hover for 5 seconds triggers power-up
    hoverTimerRef.current = setTimeout(() => {
      window.dispatchEvent(new CustomEvent("easter-egg-powerup", { detail: { skill: skill.name } }));
    }, 5000);
  };

  return (
    <motion.div
      ref={cardRef}
      className="glass-card rounded-2xl p-4 md:p-6 flex flex-col items-center text-center cursor-pointer relative overflow-hidden group"
      style={{
        borderColor: `${c.primary}30`,
        transition: "transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), background 0.3s ease",
        willChange: "transform",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      initial={{ opacity: 0, y: 50, rotateX: 45 }}
      animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{
        delay: index * 0.08,
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {/* Ranger illustration */}
      <div className="mb-4 group-hover:scale-110 transition-transform duration-500">
        <RangerSuit color={skill.color} />
      </div>

      {/* Skill name */}
      <h3
        className="text-lg font-bold mb-1"
        style={{
          fontFamily: "'Orbitron', sans-serif",
          color: c.primary,
          textShadow: `0 0 20px ${c.glow}`,
        }}
      >
        {skill.name}
      </h3>

      {/* Description */}
      <p className="text-[10px] text-white/40 font-mono uppercase tracking-wider mb-4">
        {skill.description}
      </p>

      {/* Power level bar */}
      <div className="w-full">
        <div className="flex justify-between text-[10px] font-mono text-white/40 mb-1">
          <span>POWER</span>
          <span>{skill.level}%</span>
        </div>
        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{
              background: `linear-gradient(90deg, ${c.primary}, ${c.secondary})`,
              boxShadow: `0 0 8px ${c.glow}`,
            }}
            initial={{ width: "0%" }}
            animate={inView ? { width: `${skill.level}%` } : {}}
            transition={{ delay: 0.4 + index * 0.08, duration: 1.2, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Hover glow ring */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${c.glow}10, transparent 70%)`,
        }}
      />
    </motion.div>
  );
}
