"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [show, setShow] = useState(true);
  const [phase, setPhase] = useState(0);

  const finish = useCallback(() => {
    document.body.style.overflow = "auto";
    setShow(false);
    try {
      sessionStorage.setItem("visited", "true");
    } catch {}
  }, []);

  useEffect(() => {
    // Check if already visited
    try {
      if (sessionStorage.getItem("visited")) {
        document.body.style.overflow = "auto";
        setShow(false);
        return;
      }
    } catch {}

    document.body.style.overflow = "hidden";

    const timers = [
      setTimeout(() => setPhase(1), 100),    // Flash
      setTimeout(() => setPhase(2), 200),    // "IT'S MORPHIN TIME!"
      setTimeout(() => setPhase(3), 500),    // Lightning bolts
      setTimeout(() => setPhase(4), 1000),   // Center flash
      setTimeout(() => setPhase(5), 1100),   // Megazord forms
      setTimeout(() => setPhase(6), 1600),   // "RUDRAKSH UDIYA"
      setTimeout(() => setPhase(7), 1900),   // "POWER LEVEL: MAXIMUM"
      setTimeout(() => setPhase(8), 2400),   // Screen shatter
      setTimeout(finish, 3000),
    ];

    return () => {
      timers.forEach(clearTimeout);
      document.body.style.overflow = "auto";
    };
  }, [finish]);

  const rangerCycle = ["#dc2626", "#2563eb", "#ca8a04", "#16a34a", "#db2777", "#7c3aed"];

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="preloader"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Phase 1: Flash */}
          {phase >= 1 && phase <= 1 && (
            <motion.div
              className="absolute inset-0 bg-white"
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.08 }}
            />
          )}

          {/* Phase 2: IT'S MORPHIN TIME! */}
          {phase >= 2 && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.1 }}
            >
              <h1
                className="text-4xl md:text-7xl font-orbitron font-black tracking-wider"
                style={{
                  animation: phase >= 2 ? "colorCycle 0.8s infinite" : "none",
                  fontFamily: "'Orbitron', sans-serif",
                }}
              >
                {"IT'S MORPHIN TIME!".split("").map((char, i) => (
                  <motion.span
                    key={i}
                    className="inline-block"
                    initial={{ y: 50, opacity: 0, rotateX: -90 }}
                    animate={{ y: 0, opacity: 1, rotateX: 0 }}
                    transition={{
                      delay: i * 0.03,
                      duration: 0.6,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    style={{
                      color: rangerCycle[i % rangerCycle.length],
                      textShadow: `0 0 20px ${rangerCycle[i % rangerCycle.length]}40`,
                    }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </h1>
            </motion.div>
          )}

          {/* Phase 3: Lightning bolts */}
          {phase >= 3 && phase < 6 && (
            <div className="absolute inset-0 flex items-center justify-center">
              {[0, 72, 144, 216, 288].map((angle, i) => (
                <motion.div
                  key={i}
                  className="absolute"
                  style={{
                    width: "2px",
                    height: "200px",
                    background: `linear-gradient(to top, ${
                      ["#dc2626", "#2563eb", "#ca8a04", "#1a1a2e", "#16a34a"][i]
                    }, transparent)`,
                    transform: `rotate(${angle}deg)`,
                    transformOrigin: "bottom center",
                    top: "50%",
                    left: "50%",
                    marginLeft: "-1px",
                  }}
                  initial={{ scaleY: 0, opacity: 0 }}
                  animate={{ scaleY: [0, 1, 0.8, 1], opacity: [0, 1, 0.8, 1] }}
                  transition={{ delay: 0.3, duration: 0.5, ease: "easeOut" }}
                />
              ))}
            </div>
          )}

          {/* Phase 4: Center flash */}
          {phase === 4 && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 1, 0], scale: [0, 2, 0] }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-32 h-32 rounded-full bg-white shadow-[0_0_100px_50px_rgba(255,255,255,0.5)]" />
            </motion.div>
          )}

          {/* Phase 5: Megazord formation */}
          {phase >= 5 && phase < 7 && (
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="relative w-40 h-60"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Head */}
                <motion.div
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-14 rounded-t-full"
                  style={{
                    background: "linear-gradient(180deg, #dc2626, #7f1d1d)",
                    boxShadow: "0 0 20px rgba(220,38,38,0.5)",
                  }}
                  initial={{ y: -100, rotate: -180 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
                />
                {/* Visor */}
                <motion.div
                  className="absolute top-6 left-1/2 -translate-x-1/2 w-10 h-3 rounded-full"
                  style={{
                    background: "#ff0000",
                    boxShadow: "0 0 15px rgba(255,0,0,0.8)",
                  }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.4, duration: 0.3 }}
                />
                {/* Body */}
                <motion.div
                  className="absolute top-12 left-1/2 -translate-x-1/2 w-20 h-20 rounded-lg"
                  style={{
                    background: "linear-gradient(180deg, #1a1a2e, #0f0f1a)",
                    border: "2px solid rgba(220,38,38,0.3)",
                  }}
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                />
                {/* Chest star */}
                <motion.div
                  className="absolute top-16 left-1/2 -translate-x-1/2"
                  initial={{ scale: 0, rotate: 180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.6, duration: 0.4 }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="#f59e0b">
                    <polygon points="12,2 15,9 22,9 16,14 18,22 12,17 6,22 8,14 2,9 9,9" />
                  </svg>
                </motion.div>
                {/* Arms */}
                {["-left-6", "-right-6"].map((pos, i) => (
                  <motion.div
                    key={i}
                    className={`absolute top-14 ${pos} w-4 h-16 rounded-full`}
                    style={{
                      background: ["linear-gradient(180deg, #2563eb, #1e3a8a)", "linear-gradient(180deg, #dc2626, #7f1d1d)"][i],
                    }}
                    initial={{ x: i === 0 ? -50 : 50, rotate: i === 0 ? 45 : -45 }}
                    animate={{ x: 0, rotate: i === 0 ? -10 : 10 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                  />
                ))}
                {/* Legs */}
                <motion.div
                  className="absolute bottom-0 left-1/3 -translate-x-1/2 w-7 h-16 rounded-b-lg"
                  style={{
                    background: "linear-gradient(180deg, #1a1a2e, #0f0f1a)",
                    border: "1px solid rgba(220,38,38,0.3)",
                  }}
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                />
                <motion.div
                  className="absolute bottom-0 right-1/3 translate-x-1/2 w-7 h-16 rounded-b-lg"
                  style={{
                    background: "linear-gradient(180deg, #1a1a2e, #0f0f1a)",
                    border: "1px solid rgba(220,38,38,0.3)",
                  }}
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.45, duration: 0.5 }}
                />
              </motion.div>
            </div>
          )}

          {/* Phase 6: Name burst */}
          {phase >= 6 && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <h1
                className="text-5xl md:text-8xl font-orbitron font-black text-center"
                style={{ fontFamily: "'Orbitron', sans-serif" }}
              >
                <motion.span
                  className="block"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: [0, 1.2, 1], opacity: 1 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    background: "linear-gradient(135deg, #ff4500, #ff8c00, #ffd700, #ff8c00, #ff4500)",
                    backgroundSize: "200% 200%",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    filter: "drop-shadow(0 0 30px rgba(255,69,0,0.6)) drop-shadow(0 0 60px rgba(220,38,38,0.3))",
                  }}
                >
                  RUDRAKSH UDIYA
                </motion.span>
              </h1>
            </motion.div>
          )}

          {/* Phase 7: Power level bar */}
          {phase >= 7 && (
            <motion.div
              className="absolute bottom-1/4 left-1/2 -translate-x-1/2 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <p
                className="text-sm md:text-base font-orbitron mb-2 text-white/80"
                style={{ fontFamily: "'Orbitron', sans-serif" }}
              >
                POWER LEVEL: MAXIMUM
              </p>
              <div className="w-48 md:w-64 h-3 bg-white/10 rounded-full overflow-hidden border border-white/20">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: "linear-gradient(90deg, #dc2626, #ff8c00, #ffd700, #22c55e, #2563eb, #7c3aed)",
                  }}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
              </div>
            </motion.div>
          )}

          {/* Phase 8: White ranger */}
          {phase >= 8 && (
            <motion.div
              className="absolute bottom-1/3 left-1/2 -translate-x-1/2 text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: [0, 1, 0], y: [30, 0, -20] }}
              transition={{ duration: 0.6 }}
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              <p
                className="text-lg md:text-2xl font-bold"
                style={{
                  background: "linear-gradient(135deg, #f8f8f8, #fef08a, #f8f8f8)",
                  backgroundSize: "200% 200%",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                WHITE RANGER — LEGENDARY
              </p>
            </motion.div>
          )}

          {/* Phase 8+: Screen shatter */}
          {phase >= 8 && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.5, 0] }}
              transition={{ duration: 0.3 }}
            >
              {/* Shatter pieces */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                <motion.div
                  key={i}
                  className="absolute top-1/2 left-1/2 w-1 h-1"
                  style={{
                    background: "rgba(255,255,255,0.1)",
                    clipPath: "polygon(0 0, 100% 50%, 0 100%)",
                  }}
                  initial={{ x: 0, y: 0, scale: 0 }}
                  animate={{
                    x: Math.cos((angle * Math.PI) / 180) * 800,
                    y: Math.sin((angle * Math.PI) / 180) * 800,
                    scale: [0, 2, 1],
                    opacity: [0, 1, 0],
                  }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
              ))}
            </motion.div>
          )}

          {/* Color cycle animation */}
          <style>{`
            @keyframes colorCycle {
              0% { color: #dc2626; }
              20% { color: #2563eb; }
              40% { color: #ca8a04; }
              60% { color: #16a34a; }
              80% { color: #7c3aed; }
              100% { color: #dc2626; }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
