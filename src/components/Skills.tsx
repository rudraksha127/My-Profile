"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import RangerCard from "./RangerCard";
import { SKILLS } from "@/lib/utils";
import { useInView } from "@/hooks/useCustomHooks";

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="gsap-reveal skills-section relative py-20 md:py-32 overflow-hidden"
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
            className="inline-block text-xs font-mono text-purple-400 tracking-[0.2em] uppercase mb-4 section-badge-gsap"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            /skills
          </motion.span>
          <h2
            className="text-3xl md:text-5xl lg:text-6xl font-black"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            <span className="text-gradient-gold">RANGER SKILLS</span>
            <br />
            <span className="text-white/80 text-xl md:text-2xl lg:text-3xl mt-2 block font-mono font-normal">
              Power Level: Maximum
            </span>
          </h2>
        </motion.div>

        {/* Skills grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {SKILLS.map((skill, i) => (
            <div className="ranger-card-stagger">
              <RangerCard key={skill.id} skill={skill} index={i} inView={inView} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
