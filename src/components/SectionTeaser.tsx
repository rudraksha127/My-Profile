"use client";

import { motion } from "framer-motion";
import { RANGER_COLORS, type RangerColor } from "@/lib/utils";

interface SectionTeaserProps {
  nextRanger: string;
  nextSection: string;
  nextColor: RangerColor;
}

export default function SectionTeaser({
  nextRanger,
  nextSection,
  nextColor,
}: SectionTeaserProps) {
  const c = RANGER_COLORS[nextColor];

  return (
    <motion.div
      className="relative h-20 md:h-32 overflow-hidden cursor-pointer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      {/* Emerging ranger silhouette - GSAP reveals clip path */}
      <div
        className="silhouette-reveal absolute bottom-0 left-1/2 -translate-x-1/2"
        style={{
          clipPath: "inset(60% 0 0 0)",
          opacity: 0.12,
        }}
      >
        <svg width="60" height="100" viewBox="0 0 80 100">
          <ellipse cx="40" cy="18" rx="18" ry="16" fill={c.primary} />
          <rect x="26" y="32" width="28" height="28" rx="6" fill={c.primary} />
          <rect x="14" y="34" width="12" height="22" rx="5" fill={c.primary} />
          <rect x="30" y="64" width="8" height="28" rx="3" fill={c.primary} />
          <rect x="42" y="64" width="8" height="28" rx="3" fill={c.primary} />
        </svg>
      </div>

      {/* Text */}
      <motion.div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center"
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <p
          className="text-[9px] md:text-[10px] font-mono tracking-wider whitespace-nowrap"
          style={{ color: c.primary, opacity: 0.6 }}
        >
          {nextRanger}&apos;S INTEL AWAITS ↓
        </p>
        <p
          className="text-[7px] md:text-[8px] font-mono tracking-wider text-white/20 mt-1"
        >
          /{nextSection}
        </p>
      </motion.div>
    </motion.div>
  );
}
