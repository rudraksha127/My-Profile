"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { STATS } from "@/lib/utils";
import { useInView, useCountUp } from "@/hooks/useCustomHooks";

const MegazordScene = dynamic(() => import("@/components/Megazord"), { ssr: false });

// Name letters for split-text animation
const FIRST_NAME = "RUDRAKSH".split("");
const LAST_NAME = "UDIYA".split("");

function MagneticButton({
  children,
  href,
  primary = false,
}: {
  children: React.ReactNode;
  href: string;
  primary?: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - rect.left - rect.width / 2;
    const dy = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${dx * 0.3}px, ${dy * 0.3}px)`;
  };

  const handleMouseLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`magnetic-btn inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold tracking-wider uppercase transition-all duration-300 clickable ${
        primary
          ? "bg-gradient-to-r from-red-600 to-orange-600 text-white hover:from-red-500 hover:to-orange-500"
          : "border border-white/20 text-white/80 hover:bg-white/5 hover:border-white/40"
      }`}
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        boxShadow: primary
          ? "0 0 20px rgba(220,38,38,0.5), 0 0 60px rgba(220,38,38,0.3), 0 0 100px rgba(220,38,38,0.1), inset 0 1px 0 rgba(255,255,255,0.15)"
          : "none",
      }}
    >
      {children}
    </a>
  );
}

function StatCard({
  stat,
  index,
  inView,
}: {
  stat: (typeof STATS)[0];
  index: number;
  inView: boolean;
}) {
  const count = useCountUp(
    parseInt(stat.value.replace("+", "")),
    1.5,
    inView
  );

  return (
    <motion.div
      className="glass-card rounded-xl p-3 md:p-4 text-center min-w-[100px] flex-1"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.3 + index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="text-xl md:text-2xl font-black font-orbitron text-gradient-red">
        {count}{stat.suffix ? `+` : stat.value.includes("+") ? "+" : stat.value.includes("×") ? "×" : ""}
      </div>
      <div className="text-[10px] md:text-xs text-white/60 mt-1 font-mono uppercase tracking-wider">
        {stat.label}
      </div>
      <div className="mt-2 h-1 bg-white/10 rounded-full overflow-hidden">
        <div
          className="stats-bar h-full"
          style={{ width: inView ? `${stat.bar}%` : "0%" }}
        />
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef);

  // Emit XP event
  useEffect(() => {
    if (inView) {
      window.dispatchEvent(new CustomEvent("xp-event", { detail: { type: "HERO_VISIBLE" } }));
    }
  }, [inView]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="gsap-reveal relative min-h-screen flex items-center pt-24 pb-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* LEFT PANEL */}
          <div className="relative z-10">
            {/* Ranger badge */}
            <motion.div
              className="inline-flex items-center gap-3 px-3 md:px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-4 md:mb-6 section-badge-gsap"
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="ranger-dot" />
              <span className="text-xs font-mono text-white/80 tracking-wider uppercase">
                Red Ranger — Active Duty
              </span>
            </motion.div>

            {/* Name - Split letter animation */}
            <div className="mb-4 md:mb-6">
              <h1 className="overflow-hidden">
                <span className="block">
                  {FIRST_NAME.map((letter, i) => (
                    <motion.span
                      key={`first-${i}`}
                      className="inline-block text-[clamp(3rem,_12vw,_8rem)] font-black leading-[0.85] tracking-[-0.02em]"
                      style={{
                        fontFamily: "'Orbitron', sans-serif",
                        background:
                          "linear-gradient(135deg, #ff4500 0%, #ff8c00 25%, #ffd700 50%, #ff8c00 75%, #ff4500 100%)",
                        backgroundSize: "200% 200%",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        animation: "gradientShift 4s ease-in-out infinite",
                        filter:
                          "drop-shadow(0 0 40px rgba(255,100,0,0.6)) drop-shadow(0 0 80px rgba(220,38,38,0.3))",
                      }}
                      initial={{ y: 120, opacity: 0, rotateX: -90 }}
                      animate={{ y: 0, opacity: 1, rotateX: 0 }}
                      transition={{
                        delay: i * 0.04,
                        duration: 0.8,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </span>
                <span className="block pl-0 lg:pl-8">
                  {LAST_NAME.map((letter, i) => (
                    <motion.span
                      key={`last-${i}`}
                      className="inline-block text-[clamp(3rem,_12vw,_8rem)] font-black leading-[0.85] tracking-[-0.02em]"
                      style={{
                        fontFamily: "'Orbitron', sans-serif",
                        background:
                          "linear-gradient(135deg, #ff4500 0%, #ff8c00 25%, #ffd700 50%, #ff8c00 75%, #ff4500 100%)",
                        backgroundSize: "200% 200%",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        animation: "gradientShift 4s ease-in-out infinite",
                        filter:
                          "drop-shadow(0 0 40px rgba(255,100,0,0.6)) drop-shadow(0 0 80px rgba(220,38,38,0.3))",
                      }}
                      initial={{ y: 120, opacity: 0, rotateX: -90 }}
                      animate={{ y: 0, opacity: 1, rotateX: 0 }}
                      transition={{
                        delay: FIRST_NAME.length * 0.04 + i * 0.04,
                        duration: 0.8,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <motion.p
              className="text-xs md:text-base text-white/50 font-mono tracking-wider mb-6 md:mb-8 max-w-md"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              Full-Stack Developer · AWS SME · 7× Certified
              <br className="hidden sm:block" />
              <span className="text-red-400/60 text-[11px] md:text-sm">
                Building the future, one morph at a time ⚡
              </span>
            </motion.p>

            {/* Stats row */}
            <motion.div
              className="flex flex-wrap gap-2 md:gap-3 mb-6 md:mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.0, duration: 0.6 }}
            >
              {STATS.map((stat, i) => (
                <StatCard key={stat.label} stat={stat} index={i} inView={inView} />
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap gap-2 md:gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
            >
              <MagneticButton href="#projects" primary>
                ⚡ Explore
              </MagneticButton>
              <MagneticButton href="#contact">
                📡 Contact
              </MagneticButton>
              <MagneticButton href="#achievements">
                🏆 Power Coins
              </MagneticButton>
            </motion.div>
          </div>

          {/* RIGHT PANEL — 3D Megazord */}
          <motion.div
            className="relative h-[400px] md:h-[600px] lg:h-[700px]"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <MegazordScene />

            {/* Ranger badges at bottom */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 md:gap-3">
              {[
                { color: "#dc2626", label: "R" },
                { color: "#2563eb", label: "B" },
                { color: "#ca8a04", label: "Y" },
                { color: "#16a34a", label: "G" },
                { color: "#db2777", label: "P" },
                { color: "#7c3aed", label: "V" },
              ].map((badge, i) => (
                <motion.div
                  key={i}
                  className="w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center text-xs font-black font-orbitron cursor-pointer"
                  style={{
                    background: `linear-gradient(135deg, ${badge.color}, ${badge.color}dd)`,
                    boxShadow: `0 0 15px ${badge.color}60`,
                    fontFamily: "'Orbitron', sans-serif",
                  }}
                  whileHover={{ rotateY: 360, scale: 1.2 }}
                  transition={{ duration: 0.6 }}
                >
                  {badge.label}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
