"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function EasterEggs() {
  const [konamiActive, setKonamiActive] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [terminalText, setTerminalText] = useState("");
  const [powerUpSkill, setPowerUpSkill] = useState<string | null>(null);
  const konamiRef = useRef<string[]>([]);

  // KONAMI CODE: ↑↑↓↓←→←→BA
  const handleKonami = useCallback((e: KeyboardEvent) => {
    const konamiCode = [
      "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
      "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
      "b", "a",
    ];
    
    konamiRef.current.push(e.key);
    if (konamiRef.current.length > konamiCode.length) {
      konamiRef.current.shift();
    }

    if (
      konamiRef.current.length === konamiCode.length &&
      konamiRef.current.every((k, i) => k === konamiCode[i])
    ) {
      setKonamiActive(true);
      konamiRef.current = [];
      const count = parseInt(localStorage.getItem("konamiCount") || "0") + 1;
      localStorage.setItem("konamiCount", String(count));
      setTimeout(() => setKonamiActive(false), 8000);
    }
  }, []);

  // TYPE "morphin"
  const morphinRef = useRef<string[]>([]);
  const handleMorphin = useCallback((e: KeyboardEvent) => {
    morphinRef.current.push(e.key.toLowerCase());
    if (morphinRef.current.length > 7) morphinRef.current.shift();
    
    if (morphinRef.current.join("") === "morphin") {
      morphinRef.current = [];
      // Trigger rainbow flash
      document.body.style.filter = "invert(1) hue-rotate(180deg)";
      setTimeout(() => {
        document.body.style.filter = "";
      }, 2000);
    }
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", handleKonami);
    window.addEventListener("keydown", handleMorphin);
    return () => {
      window.removeEventListener("keydown", handleKonami);
      window.removeEventListener("keydown", handleMorphin);
    };
  }, [handleKonami, handleMorphin]);

  // Terminal easter egg (triggered by rapid logo clicks)
  useEffect(() => {
    const handleTerminal = () => {
      setTerminalOpen(true);
      const text = [
        "AY-YI-YI! Secret Command Center accessed!",
        "",
        "> INITIALIZING ALPHA-5 INTERFACE...",
        "> SYSTEM STATUS: ONLINE",
        "> POWER LEVEL: 9001+",
        "> RANGER STATS:",
        "  - Konami Code Activations: " + (localStorage.getItem("konamiCount") || "0"),
        "  - Status: LEGENDARY",
        "  - Rank: RED RANGER",
        "> COMMAND CENTER READY.",
      ];
      
      let line = 0;
      const interval = setInterval(() => {
        if (line < text.length) {
          setTerminalText((prev) => prev + text[line] + "\n");
          line++;
        } else {
          clearInterval(interval);
        }
      }, 100);

      return () => clearInterval(interval);
    };

    window.addEventListener("easter-egg-terminal", handleTerminal);
    return () => window.removeEventListener("easter-egg-terminal", handleTerminal);
  }, []);

  // Power-up easter egg (hover ranger card for 5s)
  useEffect(() => {
    const handlePowerUp = (e: CustomEvent) => {
      setPowerUpSkill(e.detail?.skill || "Unknown");
      setTimeout(() => setPowerUpSkill(null), 3000);
    };

    window.addEventListener("easter-egg-powerup", handlePowerUp as EventListener);
    return () =>
      window.removeEventListener("easter-egg-powerup", handlePowerUp as EventListener);
  }, []);

  // Close terminal
  useEffect(() => {
    if (!terminalOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setTerminalOpen(false);
        setTerminalText("");
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [terminalOpen]);

  return (
    <>
      {/* KONAMI CODE OVERLAY */}
      <AnimatePresence>
        {konamiActive && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-center justify-center"
            style={{
              background: "radial-gradient(circle, rgba(0,0,0,0.85), rgba(0,0,0,0.95))",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Ranger colors flash */}
            <motion.div
              className="absolute inset-0"
              animate={{
                background: [
                  "rgba(220,38,38,0.3)",
                  "rgba(37,99,235,0.3)",
                  "rgba(202,138,4,0.3)",
                  "rgba(22,163,74,0.3)",
                  "rgba(219,39,119,0.3)",
                  "rgba(124,58,237,0.3)",
                  "rgba(220,38,38,0.3)",
                ],
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />

            {/* Text */}
            <div className="relative text-center">
              <motion.h1
                className="text-4xl md:text-7xl font-black mb-4"
                style={{ fontFamily: "'Orbitron', sans-serif" }}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="text-gradient-red">POWER RANGERS</span>
                <br />
                <span
                  className="text-white text-2xl md:text-4xl mt-2 block"
                  style={{ fontFamily: "'Orbitron', sans-serif" }}
                >
                  ASSEMBLE!
                </span>
              </motion.h1>

              {/* Ranger badges */}
              <div className="flex justify-center gap-2 md:gap-4 mt-8">
                {["#dc2626", "#2563eb", "#ca8a04", "#16a34a", "#db2777", "#7c3aed", "#1a1a2e", "#f8f8f8"].map(
                  (color, i) => (
                    <motion.div
                      key={i}
                      className="w-8 h-8 md:w-12 md:h-12 rounded-full"
                      style={{
                        background: color,
                        boxShadow: `0 0 20px ${color}80`,
                      }}
                      initial={{ y: -100, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: i * 0.1 }}
                    />
                  )
                )}
              </div>

              <p className="text-xs text-white/40 font-mono mt-6">
                {localStorage.getItem("konamiCount")
                  ? `ACTIVATED ${localStorage.getItem("konamiCount")} TIMES — DEDICATED RANGER!`
                  : "FIRST ACTIVATION — WELCOME RANGER!"}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TERMINAL OVERLAY */}
      <AnimatePresence>
        {terminalOpen && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-end justify-center bg-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setTerminalOpen(false);
              setTerminalText("");
            }}
          >
            <motion.div
              className="w-full max-w-2xl mx-4 mb-8 rounded-xl overflow-hidden border border-green-500/30"
              style={{
                background: "#0a0a0a",
                boxShadow: "0 0 30px rgba(0,255,0,0.1)",
              }}
              initial={{ y: 300, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 300, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Terminal header */}
              <div className="flex items-center gap-2 px-4 py-2 bg-green-900/30 border-b border-green-500/20">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-xs text-green-400/60 font-mono ml-2">
                  command-center — ALPHA-5
                </span>
              </div>

              {/* Terminal content */}
              <pre className="p-4 text-green-400 text-xs md:text-sm font-mono whitespace-pre-wrap overflow-auto max-h-[50vh]">
                {terminalText}
                <span className="animate-pulse">▌</span>
              </pre>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* POWER UP OVERLAY */}
      <AnimatePresence>
        {powerUpSkill && (
          <motion.div
            className="fixed inset-0 z-[150] flex items-center justify-center pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="text-center"
              initial={{ scale: 0 }}
              animate={{ scale: [1, 1.08, 1] }}
              exit={{ scale: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div
                className="inline-block rounded-2xl px-8 py-6"
                style={{
                  background: "rgba(0,0,0,0.9)",
                  border: "2px solid rgba(220,38,38,0.5)",
                  boxShadow: "0 0 50px rgba(220,38,38,0.3), 0 0 100px rgba(220,38,38,0.1)",
                }}
              >
                <h2
                  className="text-xl md:text-3xl font-black text-gradient-red"
                  style={{ fontFamily: "'Orbitron', sans-serif" }}
                >
                  POWER LEVEL RISING...
                </h2>
                <p className="text-sm text-white/60 font-mono mt-2">
                  {powerUpSkill} — Legendary Power Unlocked!
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Konami code styles */}
      <style>{`
        @keyframes invertScreen {
          0%, 100% { filter: invert(0); }
          50% { filter: invert(1); }
        }
      `}</style>
    </>
  );
}
