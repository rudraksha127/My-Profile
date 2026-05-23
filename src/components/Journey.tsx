"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { JOURNEY } from "@/lib/utils";
import { useInView } from "@/hooks/useCustomHooks";

export default function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="gsap-reveal relative py-20 md:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.span
            className="inline-block text-xs font-mono text-yellow-400 tracking-[0.2em] uppercase mb-4 section-badge-gsap"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            /journey
          </motion.span>
          <h2
            className="text-3xl md:text-5xl lg:text-6xl font-black"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            <span className="text-gradient-gold">POWER RISE</span>
            <br />
            <span className="text-white/80 text-xl md:text-2xl lg:text-3xl mt-2 block font-mono font-normal">
              The Path to Red Ranger
            </span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Central line */}
          {/* Central line - GSAP ScrollTrigger draws this */}
          <div
            className="timeline-line-draw absolute left-[20px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-[2px] origin-top"
            style={{
              background: "linear-gradient(180deg, #dc2626, #2563eb, #ca8a04, #16a34a, #7c3aed)",
            }}
          />

          {/* Timeline items */}
          {JOURNEY.map((item, i) => (
            <motion.div
              key={i}
              className={`relative flex items-start gap-6 mb-12 md:mb-16 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{
                delay: i * 0.2,
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {/* Timeline dot */}
              <motion.div
                className="timeline-node relative z-10 flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center text-sm md:text-lg"
                style={{
                  background: `linear-gradient(135deg, ${
                    ["#dc2626", "#2563eb", "#ca8a04", "#16a34a", "#7c3aed"][i]
                  }, ${
                    ["#7f1d1d", "#1e3a8a", "#713f12", "#14532d", "#3b0764"][i]
                  })`,
                  boxShadow: `0 0 20px ${
                    ["rgba(220,38,38,0.5)", "rgba(37,99,235,0.5)", "rgba(202,138,4,0.5)", "rgba(22,163,74,0.5)", "rgba(124,58,237,0.5)"][i]
                  }`,
                }}
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{
                  delay: i * 0.2 + 0.2,
                  type: "spring",
                  stiffness: 200,
                  damping: 15,
                }}
              >
                <span className="select-none">{item.icon}</span>
              </motion.div>

              {/* Content card */}
              <div
                className="glass-card rounded-xl p-4 md:p-6 flex-1"
                style={{
                  marginLeft: i % 2 === 0 ? "0" : "auto",
                  maxWidth: "calc(100% - 60px)",
                }}
              >
                <span
                  className="text-xs font-mono font-bold tracking-wider"
                  style={{
                    color: ["#dc2626", "#2563eb", "#ca8a04", "#16a34a", "#7c3aed"][i],
                  }}
                >
                  {item.year}
                </span>
                <h3
                  className="text-white font-bold text-base md:text-lg mt-1"
                  style={{ fontFamily: "'Orbitron', sans-serif" }}
                >
                  {item.title}
                </h3>
                <p className="text-white/50 text-sm mt-1">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
