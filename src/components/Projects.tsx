"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { PROJECTS, RANGER_COLORS } from "@/lib/utils";
import { useInView } from "@/hooks/useCustomHooks";

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef);

  return (
    <section
      id="projects"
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
            className="inline-block text-xs font-mono text-green-400 tracking-[0.2em] uppercase mb-4 section-badge-gsap"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            /projects
          </motion.span>
          <h2
            className="text-3xl md:text-5xl lg:text-6xl font-black"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            <span className="text-gradient-red">MISSIONS</span>
            <br />
            <span className="text-white/80 text-xl md:text-2xl lg:text-3xl mt-2 block font-mono font-normal">
              Deployed Operations
            </span>
          </h2>
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-4 md:gap-6">
          {PROJECTS.map((project, i) => {
            const c = RANGER_COLORS[project.color];
            return (
              <motion.a
                key={project.id}
                href={project.link}
                className="project-card-gsap glass-card rounded-2xl p-5 md:p-8 group relative overflow-hidden"
                style={{
                  borderColor: `${c.primary}20`,
                  transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
                initial={{ opacity: 0, y: 60, rotateY: i % 2 === 0 ? -10 : 10 }}
                animate={inView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
                transition={{
                  delay: i * 0.15,
                  duration: 0.8,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.3 },
                }}
              >
                {/* Project number */}
                <div
                  className="text-6xl md:text-8xl font-black absolute -top-4 -right-2 opacity-5"
                  style={{ fontFamily: "'Orbitron', sans-serif", color: c.primary }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>

                {/* Ranger color strip */}
                <div
                  className="absolute top-0 left-0 w-1 h-full rounded-l-2xl"
                  style={{
                    background: `linear-gradient(180deg, ${c.primary}, ${c.secondary})`,
                    boxShadow: `0 0 15px ${c.glow}`,
                  }}
                />

                {/* Content */}
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${c.primary}, ${c.secondary})`,
                      boxShadow: `0 0 20px ${c.glow}`,
                    }}
                  >
                    <span className="text-white text-lg font-black font-orbitron">
                      {project.id.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <h3
                      className="text-lg md:text-xl font-bold text-white group-hover:text-transparent transition-all duration-300"
                      style={{
                        fontFamily: "'Orbitron', sans-serif",
                      }}
                    >
                      {project.title}
                    </h3>
                    <p className="text-xs md:text-sm text-white/50 mt-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-mono px-2.5 py-1 rounded-full uppercase tracking-wider"
                      style={{
                        background: `${c.primary}15`,
                        color: c.primary,
                        border: `1px solid ${c.primary}30`,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Arrow */}
                <div
                  className="absolute bottom-4 right-4 text-lg opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"
                  style={{ color: c.primary }}
                >
                  → →
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
