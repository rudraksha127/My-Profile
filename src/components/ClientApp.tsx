"use client";

import { useRef, useEffect } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Journey from "@/components/Journey";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import SectionTeaser from "@/components/SectionTeaser";
import EasterEggs from "@/components/EasterEggs";
import { useScrollAnimation } from "@/hooks/useCustomHooks";
import { useGsapScroll } from "@/lib/gsap-animations";

// Lazy-loaded heavy components (ssr: false ensures they never run on server)
const CustomCursor = dynamic(() => import("@/components/CustomCursor"), { ssr: false });
const Preloader = dynamic(() => import("@/components/Preloader"), { ssr: false });
const FloatingParticles = dynamic(() => import("@/components/FloatingParticles"), { ssr: false });
const BattleScoreHUD = dynamic(() => import("@/components/BattleScoreHUD"), { ssr: false });

const SECTION_TEASERS = [
  { before: "hero", nextRanger: "Blue", nextSection: "about", nextColor: "blue" as const },
  { before: "about", nextRanger: "Purple", nextSection: "skills", nextColor: "purple" as const },
  { before: "skills", nextRanger: "Green", nextSection: "projects", nextColor: "green" as const },
  { before: "projects", nextRanger: "Yellow", nextSection: "journey", nextColor: "yellow" as const },
  { before: "journey", nextRanger: "Pink", nextSection: "achievements", nextColor: "pink" as const },
  { before: "achievements", nextRanger: "Blue", nextSection: "contact", nextColor: "blue" as const },
];

function SectionTeaserWrapper({ before, nextRanger, nextSection, nextColor }: typeof SECTION_TEASERS[0]) {
  return (
    <div id={`teaser-${before}`} className="teaser-reveal">
      <SectionTeaser nextRanger={nextRanger} nextSection={nextSection} nextColor={nextColor} />
    </div>
  );
}

export default function ClientApp() {
  const mainRef = useRef<HTMLDivElement>(null);
  
  useScrollAnimation();
  
  // Initialize GSAP ScrollTrigger animations scoped to the main wrapper
  useGsapScroll(mainRef);

  return (
    <>
      {/* Preloader */}
      <Preloader />

      {/* Custom cursor */}
      <CustomCursor />

      {/* Floating atmosphere particles */}
      <FloatingParticles />

      {/* Navigation */}
      <Navbar />

      {/* Main content - ref for GSAP scoping */}
      <main ref={mainRef} className="relative z-10">
        {/* Hero */}
        <Hero />
        <SectionTeaserWrapper {...SECTION_TEASERS[0]} />

        {/* About */}
        <About />
        <SectionTeaserWrapper {...SECTION_TEASERS[1]} />

        {/* Skills */}
        <Skills />
        <SectionTeaserWrapper {...SECTION_TEASERS[2]} />

        {/* Projects */}
        <Projects />
        <SectionTeaserWrapper {...SECTION_TEASERS[3]} />

        {/* Journey */}
        <Journey />
        <SectionTeaserWrapper {...SECTION_TEASERS[4]} />

        {/* Achievements */}
        <Achievements />
        <SectionTeaserWrapper {...SECTION_TEASERS[5]} />

        {/* Contact */}
        <Contact />
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center flex-shrink-0">
                <span className="text-white text-[8px] font-black font-orbitron">R</span>
              </div>
              <span className="text-[10px] md:text-xs text-white/30 font-mono">
                RUDRAKSH UDIYA · RED RANGER
              </span>
            </div>
            <div className="text-[8px] md:text-[10px] text-white/20 font-mono text-center px-4">
              IT&apos;S MORPHIN TIME! ⚡ Built with Next.js + Three.js + Love
            </div>
            <div className="text-[8px] md:text-[10px] text-white/20 font-mono">
              © {new Date().getFullYear()} · POWER RANGERS PORTFOLIO
            </div>
          </div>
        </div>
      </footer>

      {/* Battle Score HUD */}
      <BattleScoreHUD />

      {/* Easter eggs (global listeners) */}
      <EasterEggs />
    </>
  );
}
