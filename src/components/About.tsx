"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useCustomHooks";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef);

  return (
    <section
      id="about"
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
            className="inline-block text-xs font-mono text-blue-400 tracking-[0.2em] uppercase mb-4 section-badge-gsap"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            /about
          </motion.span>
          <h2
            className="text-3xl md:text-5xl lg:text-6xl font-black"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            <span className="text-gradient-blue">BLUE RANGER</span>
            <br />
            <span className="text-white/80 text-xl md:text-2xl lg:text-3xl mt-2 block font-mono font-normal">
              Classified Profile
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left - Bio card */}
          <motion.div
            className="glass-card rounded-2xl p-6 md:p-8"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
                <span className="text-white text-lg">👤</span>
              </div>
              <div>
                <h3 className="text-white font-bold text-lg" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                  Rudraksh Udiya
                </h3>
                <p className="text-xs text-white/40 font-mono">RED RANGER · COMMANDER</p>
              </div>
            </div>

            <div className="space-y-4 text-white/70 text-sm md:text-base leading-relaxed">
              <p>
                A <span className="text-red-400 font-bold">full-stack developer</span> and{" "}
                <span className="text-yellow-400 font-bold">AWS Subject Matter Expert</span> who morphs complex problems
                into elegant, production-ready solutions.
              </p>
              <p>
                With <span className="text-blue-400 font-bold">7× AWS certifications</span> and mastery across the
                modern web stack, I architect systems that scale — from serverless backends to immersive 3D frontends.
              </p>
              <p>
                Currently serving as an <span className="text-purple-400 font-bold">SME at Amazon Web Services</span>,
                I bring enterprise-grade reliability to every project. My mission: build the future, one commit at a time.
              </p>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/10">
              {[
                { label: "Projects", value: "12+" },
                { label: "Languages", value: "8" },
                { label: "Countries", value: "3+" },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <div className="text-xl font-black text-gradient-blue">{item.value}</div>
                  <div className="text-[10px] text-white/40 font-mono uppercase tracking-wider">{item.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right - Ranger identity cards */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {[
              {
                title: "MERN Stack Mastery",
                desc: "MongoDB, Express, React, Node.js — full-stack sorcery",
                color: "from-green-500 to-emerald-700",
                accent: "#16a34a",
              },
              {
                title: "Cloud Architecture",
                desc: "AWS, Docker, Kubernetes — enterprise-scale infrastructure",
                color: "from-orange-500 to-red-700",
                accent: "#dc2626",
              },
              {
                title: "AI & Agent Systems",
                desc: "LLMs, RAG pipelines, multi-agent orchestration",
                color: "from-purple-500 to-violet-700",
                accent: "#7c3aed",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="glass-card rounded-xl p-4 md:p-5 flex items-center gap-4 cursor-pointer"
                style={{
                  borderLeft: `3px solid ${item.accent}`,
                }}
                whileHover={{
                  x: 10,
                  transition: { duration: 0.3 },
                }}
              >
                <div
                  className={`w-12 h-12 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0`}
                >
                  <span className="text-white text-xl">
                    {["⚛️", "☁️", "🤖"][i]}
                  </span>
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                    {item.title}
                  </h4>
                  <p className="text-xs text-white/50 font-mono mt-1">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
