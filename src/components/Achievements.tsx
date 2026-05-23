"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { ACHIEVEMENTS, RARITY_COLORS } from "@/lib/utils";
import { useInView } from "@/hooks/useCustomHooks";

export default function Achievements() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef);

  // Emit XP event
  useEffect(() => {
    if (inView) {
      window.dispatchEvent(new CustomEvent("xp-event", { detail: { type: "ACHIEVEMENTS_VIEWED" } }));
    }
  }, [inView]);

  const featured = ACHIEVEMENTS.find((a) => a.featured);
  const rest = ACHIEVEMENTS.filter((a) => !a.featured);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="gsap-reveal relative py-20 md:py-32 overflow-hidden"
    >
      {/* Gold particle rain overlay */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="power-coin-gsap absolute w-1.5 h-1.5 rounded-full"
            style={{
              background: "#f59e0b",
              boxShadow: "0 0 4px #f59e0b, 0 0 8px rgba(245,158,11,0.3)",
              left: `${typeof window !== 'undefined' ? Math.random() * 100 : 50}%`,
            }}
            animate={{
              y: typeof window !== 'undefined' ? [0, window.innerHeight + 100] : [0, 500],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.span
            className="inline-block text-xs font-mono text-pink-400 tracking-[0.2em] uppercase mb-4 section-badge-gsap"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            /achievements
          </motion.span>
          <h2
            className="text-3xl md:text-5xl lg:text-6xl font-black"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            <span className="text-gradient-gold">HALL OF POWER</span>
            <br />
            <span className="text-white/80 text-xl md:text-2xl lg:text-3xl mt-2 block font-mono font-normal">
              Legendary Power Coins
            </span>
          </h2>
        </motion.div>

        {/* Featured: AWS SME Card */}
        {featured && (
          <motion.div
            className="relative rounded-2xl p-8 md:p-12 mb-8 overflow-hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
              background: "linear-gradient(135deg, rgba(0,0,0,0.9), rgba(20,20,40,0.9))",
              border: "2px solid",
              borderImage: "linear-gradient(45deg, #dc2626, #2563eb, #ca8a04, #16a34a, #db2777, #7c3aed, #dc2626) 1",
              animation: "rainbowBorder 4s linear infinite",
            }}
          >
            {/* Shimmer sweep */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.03), transparent)",
                animation: "shimmer 3s ease-in-out infinite",
              }}
            />

            {/* White ranger ghost */}
            <div
              className="absolute right-4 bottom-4 text-[200px] font-black opacity-[0.03] select-none"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              WR
            </div>

            <div className="relative z-10 text-center">
              <motion.div
                className="text-4xl mb-4"
                animate={{ scale: [1, 1.1, 1], opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                ⭐⭐⭐
              </motion.div>
              <h3
                className="text-2xl md:text-3xl font-black mb-2 text-gradient-gold"
                style={{ fontFamily: "'Orbitron', sans-serif" }}
              >
                LEGENDARY POWER COIN
              </h3>
              <p className="text-lg text-white/80 font-bold mb-1">{featured.title}</p>
              <p className="text-sm text-white/50 font-mono mb-4">{featured.subtitle}</p>
              <p className="text-xs text-white/40 font-mono italic">{featured.description}</p>
              <div className="mt-4 inline-block px-4 py-2 rounded-full bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30">
                <span className="text-xs font-mono text-yellow-300 font-bold tracking-wider">
                  {featured.badge}
                </span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Achievement cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {rest.map((achievement, i) => {
            const rarity = RARITY_COLORS[achievement.rarity];
            return (
              <motion.div
                key={achievement.id}
                className={`glass-card rounded-xl p-5 relative overflow-hidden ${rarity.border}`}
                initial={{ opacity: 0, y: -50, rotate: Math.random() * 10 - 5 }}
                animate={inView ? { opacity: 1, y: 0, rotate: 0 } : {}}
                transition={{
                  delay: 0.5 + i * 0.08,
                  duration: 0.8,
                  ease: "easeOut",
                }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                {/* Rarity badge */}
                <div
                  className={`absolute -top-2 -right-2 px-2.5 py-0.5 rounded-full bg-gradient-to-r ${rarity.bg} text-[9px] font-bold ${rarity.text} tracking-wider uppercase`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {achievement.rarity}
                </div>

                <div className="text-3xl mb-3">{achievement.icon}</div>
                <h4
                  className="text-white font-bold text-sm mb-1"
                  style={{ fontFamily: "'Orbitron', sans-serif" }}
                >
                  {achievement.title}
                </h4>
                <p className="text-[11px] text-white/40 font-mono">{achievement.subtitle}</p>

                {/* XP glow bar */}
                <div className="mt-3 h-[2px] rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full w-3/4"
                    style={{
                      background: `linear-gradient(90deg, ${rarity.bg.includes("yellow") ? "#ca8a04" : rarity.bg.includes("purple") ? "#7c3aed" : rarity.bg.includes("blue") ? "#2563eb" : "#16a34a"}, transparent)`,
                    }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
