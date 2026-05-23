"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getRank, RANK_THRESHOLDS } from "@/lib/utils";

export default function BattleScoreHUD() {
  const [xp, setXp] = useState(0);
  const [rank, setRank] = useState(RANK_THRESHOLDS[0]);
  const [prevRank, setPrevRank] = useState(RANK_THRESHOLDS[0]);
  const [levelUp, setLevelUp] = useState(false);
  const [levelUpText, setLevelUpText] = useState("");

  const handleXPEvent = useCallback(
    (e: CustomEvent) => {
      const points: Record<string, number> = {
        HERO_VISIBLE: 100,
        ABOUT_VISITED: 150,
        RANGER_CARD_HOVERED: 50,
        PROJECT_EXPLORED: 100,
        ACHIEVEMENTS_VIEWED: 300,
        CONTACT_VISITED: 150,
      };

      const eventType = e.detail?.type;
      const addXp = points[eventType] || 0;

      setXp((prev) => {
        const newXp = prev + addXp;
        const newRank = getRank(newXp);
        const oldRank = getRank(prev);

        if (newRank.name !== oldRank.name) {
          setPrevRank(oldRank);
          setRank(newRank);
          setLevelUpText(`LEVEL UP! ${newRank.name}`);
          setLevelUp(true);
          setTimeout(() => setLevelUp(false), 2000);
        } else {
          setRank(newRank);
        }

        return newXp;
      });
    },
    []
  );

  useEffect(() => {
    window.addEventListener("xp-event", handleXPEvent as EventListener);
    return () =>
      window.removeEventListener("xp-event", handleXPEvent as EventListener);
  }, [handleXPEvent]);

  const maxXp = rank.max === Infinity ? rank.min + 1000 : rank.max;
  const xpProgress = ((xp - rank.min) / (maxXp - rank.min)) * 100;

  const getBorderStyle = () => {
    if (rank.name === "MEGAZORD") {
      return "2px solid rgba(124,58,237,0.8), 0 0 20px rgba(124,58,237,0.3)";
    }
    if (rank.name === "RED RANGER") {
      return "2px solid transparent, 0 0 20px rgba(220,38,38,0.3)";
    }
    return `1px solid ${rank.border}60`;
  };

  return (
    <>
      <motion.div
        className="fixed bottom-4 right-4 z-50"
        initial={{ x: 200, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className="glass-card rounded-xl p-3 md:p-4"
          style={{
            width: "140px",
            border: rank.name === "MEGAZORD" ? "2px solid #7c3aed" : `1px solid ${rank.border}60`,
            boxShadow:
              rank.name === "MEGAZORD"
                ? "0 0 20px rgba(124,58,237,0.3), 0 0 40px rgba(124,58,237,0.1)"
                : `0 0 15px ${rank.border}20`,
          }}
        >
          {/* Rank */}
          <div
            className="text-[10px] font-black text-center tracking-wider mb-2"
            style={{
              fontFamily: "'Orbitron', sans-serif",
              color: rank.border === "rainbow" ? "#dc2626" : rank.border,
              textShadow: `0 0 10px ${rank.border}`,
            }}
          >
            {rank.name}
          </div>

          {/* XP bar */}
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden mb-2">
            <motion.div
              className="h-full rounded-full"
              style={{
                background:
                  rank.name === "MEGAZORD"
                    ? "linear-gradient(90deg, #dc2626, #7c3aed, #2563eb, #16a34a, #ca8a04)"
                    : `linear-gradient(90deg, ${rank.border}, transparent)`,
              }}
              animate={{ width: `${Math.min(xpProgress, 100)}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>

          {/* XP text */}
          <div className="text-[9px] font-mono text-white/40 text-center">
            {xp} XP
          </div>

          {/* Next rank progress */}
          {rank.name !== "MEGAZORD" && (
            <div className="text-[8px] font-mono text-white/20 text-center mt-1">
              {xp}/{maxXp} → {RANK_THRESHOLDS[RANK_THRESHOLDS.indexOf(rank) + 1]?.name || "MAX"}
            </div>
          )}
        </div>
      </motion.div>

      {/* Level up overlay */}
      <AnimatePresence>
        {levelUp && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Flash */}
            <motion.div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(circle, ${rank.border}40, transparent)`,
              }}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: [0, 1, 0], scale: [0.5, 2, 0.5] }}
              transition={{ duration: 0.6 }}
            />
            
            {/* Text */}
            <motion.div
              className="relative"
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: [0, 1.2, 1], rotate: 0 }}
              exit={{ scale: 0, rotate: 10 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2
                className="text-3xl md:text-5xl font-black text-center"
                style={{
                  fontFamily: "'Orbitron', sans-serif",
                  color: rank.border,
                  textShadow: `0 0 30px ${rank.border}, 0 0 60px ${rank.border}60`,
                }}
              >
                {levelUpText}
              </h2>
            </motion.div>

            {/* Particles */}
            {["#dc2626", "#2563eb", "#ca8a04", "#16a34a", "#db2777", "#7c3aed"].map(
              (color, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 rounded-full"
                  style={{ background: color, boxShadow: `0 0 10px ${color}` }}
                  initial={{
                    x: 0,
                    y: 0,
                    opacity: 1,
                  }}
                  animate={{
                    x: Math.cos((i / 6) * Math.PI * 2) * 200,
                    y: Math.sin((i / 6) * Math.PI * 2) * 200,
                    opacity: 0,
                  }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              )
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
