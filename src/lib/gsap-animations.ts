"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register plugin once (client-side only)
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Hook that runs GSAP ScrollTrigger animations scoped to a container ref.
 * Automatically cleans up on unmount and handles React 19 Strict Mode.
 */
export function useGsapScroll(scopeRef: React.RefObject<HTMLElement | null>) {
  const ctxRef = useRef<gsap.Context | null>(null);

  useEffect(() => {
    const el = scopeRef.current;
    if (!el) return;

    // Create a GSAP context scoped to this element for automatic cleanup
    const ctx = gsap.context(() => {
      // --- Section Reveal Animations ---
      gsap.utils.toArray<HTMLElement>(".gsap-reveal").forEach((section) => {
        const headers = section.querySelectorAll(".gsap-header-reveal");
        headers.forEach((header) => {
          // Split header text into characters
          const text = header.textContent || "";
          if (text.length > 0) {
            const chars = text.split("");
            header.innerHTML = chars
              .map(
                (c, i) =>
                  `<span class="gsap-char" style="display:inline-block">${
                    c === " " ? "\u00A0" : c
                  }</span>`
              )
              .join("");

            gsap.from(header.querySelectorAll(".gsap-char"), {
              scrollTrigger: {
                trigger: section,
                start: "top 80%",
                end: "top 30%",
                scrub: 1,
              },
              y: 80,
              opacity: 0,
              rotateX: -45,
              stagger: 0.02,
              ease: "power4.out",
            });
          }
        });
      });

      // --- Ranger Cards Stagger (skills section) ---
      gsap.utils.toArray<HTMLElement>(".ranger-card-stagger").forEach((card, i) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card.closest(".skills-section") || card.parentElement,
            start: "top 75%",
            end: "bottom 20%",
            scrub: 1,
          },
          y: 80,
          opacity: 0,
          rotateX: 45,
          transformPerspective: 1000,
          delay: i * 0.05,
          ease: "power4.out",
        });
      });

      // --- Timeline Line Drawing ---
      const timelineLine = el.querySelector<HTMLElement>(".timeline-line-draw");
      if (timelineLine) {
        gsap.from(timelineLine, {
          scrollTrigger: {
            trigger: timelineLine.closest("#journey"),
            start: "top 70%",
            end: "bottom 30%",
            scrub: 1.5,
          },
          scaleY: 0,
          transformOrigin: "top center",
          ease: "none",
        });
      }

      // --- Timeline nodes pop in ---
      gsap.utils.toArray<HTMLElement>(".timeline-node").forEach((node, i) => {
        gsap.from(node, {
          scrollTrigger: {
            trigger: node,
            start: "top 85%",
            end: "top 40%",
            scrub: 1,
          },
          scale: 0,
          opacity: 0,
          ease: "back.out(1.7)",
          duration: 1,
        });
      });

      // --- Project Cards ---
      gsap.utils.toArray<HTMLElement>(".project-card-gsap").forEach((card, i) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            end: "top 40%",
            scrub: 1,
          },
          y: 100,
          opacity: 0,
          rotateY: i % 2 === 0 ? -15 : 15,
          ease: "power3.out",
        });
      });

      // --- Achievement Coins Fall ---
      gsap.utils.toArray<HTMLElement>(".power-coin-gsap").forEach((coin) => {
        gsap.from(coin, {
          scrollTrigger: {
            trigger: coin.closest("#achievements"),
            start: "top 70%",
            end: "bottom 40%",
            scrub: 0.5,
          },
          y: -200,
          rotation: Math.random() * 360,
          opacity: 0,
          ease: "bounce.out",
          duration: 1.2,
        });
      });

      // Note: grid offset parallax is handled by useScrollAnimation in useCustomHooks.ts
      // to avoid conflicts with the GSAP ScrollTrigger version

      // --- Section teaser reveal ---
      gsap.utils.toArray<HTMLElement>(".teaser-reveal").forEach((teaser) => {
        gsap.from(teaser, {
          scrollTrigger: {
            trigger: teaser,
            start: "top 90%",
            end: "top 60%",
            scrub: 1,
          },
          y: 30,
          opacity: 0,
          ease: "power2.out",
        });
      });

      // --- Ranger silhouette clip reveal ---
      gsap.utils.toArray<HTMLElement>(".silhouette-reveal").forEach((sil) => {
        gsap.to(sil, {
          scrollTrigger: {
            trigger: sil.parentElement,
            start: "top 75%",
            end: "bottom 60%",
            scrub: 1,
          },
          clipPath: "inset(20% 0 0 0)",
          ease: "power2.out",
        });
      });

      // --- Stats bar animation (non-scrub to avoid flash) ---
      gsap.utils.toArray<HTMLElement>(".stat-bar-gsap").forEach((bar) => {
        gsap.fromTo(bar,
          { width: "0%" },
          {
            scrollTrigger: {
              trigger: bar.closest("#hero") || bar.parentElement,
              start: "top 70%",
            },
            width: "100%",
            duration: 1.5,
            ease: "power3.out",
          }
        );
      });

      // --- Contact form fields stagger ---
      gsap.utils.toArray<HTMLElement>(".form-field-gsap").forEach((field, i) => {
        gsap.from(field, {
          scrollTrigger: {
            trigger: field.closest("#contact"),
            start: "top 75%",
          },
          x: 30,
          opacity: 0,
          stagger: 0.1,
          duration: 0.6,
          ease: "power3.out",
        });
      });

      // --- Section badges stagger ---
      gsap.utils.toArray<HTMLElement>(".section-badge-gsap").forEach((badge) => {
        gsap.from(badge, {
          scrollTrigger: {
            trigger: badge.closest("section"),
            start: "top 80%",
          },
          y: -20,
          opacity: 0,
          duration: 0.8,
          ease: "back.out(1.7)",
        });
      });
    }, el); // scope context to the element

    ctxRef.current = ctx;

    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return ctxRef;
}

/**
 * Refresh ScrollTrigger after dynamic content changes.
 */
export function refreshScrollTrigger() {
  if (typeof window !== "undefined") {
    ScrollTrigger.refresh();
  }
}
