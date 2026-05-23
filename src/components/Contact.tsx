"use client";

import { useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useCustomHooks";
import { useIsTouchDevice } from "@/lib/mobile-ux";
import type { ContactFormState } from "@/lib/validations";

const CITIES = [
  { name: "Indore", lat: 22.7196, lng: 75.8577, isMain: true },
  { name: "Mumbai", lat: 19.076, lng: 72.8777 },
  { name: "Delhi", lat: 28.7041, lng: 77.1025 },
  { name: "Bangalore", lat: 12.9716, lng: 77.5946 },
  { name: "New York", lat: 40.7128, lng: -74.006 },
  { name: "London", lat: 51.5074, lng: -0.1278 },
  { name: "Singapore", lat: 1.3521, lng: 103.8198 },
  { name: "Tokyo", lat: 35.6762, lng: 139.6503 },
  { name: "Dubai", lat: 25.2048, lng: 55.2708 },
  { name: "Sydney", lat: -33.8688, lng: 151.2093 },
  { name: "San Francisco", lat: 37.7749, lng: -122.4194 },
  { name: "Berlin", lat: 52.52, lng: 13.405 },
];

function projectToXY(lat: number, lng: number, width: number, height: number) {
  const x = ((lng + 180) / 360) * width;
  const y = ((90 - lat) / 180) * height;
  return { x, y };
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const inView = useInView(sectionRef);
  const [focused, setFocused] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const isTouch = useIsTouchDevice();

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate locally first
    if (!formData.name || formData.name.length < 2) return;
    if (!formData.email || !formData.email.includes("@")) return;
    if (!formData.message || formData.message.length < 10) return;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data: ContactFormState & { demo?: boolean } = await res.json();

      if (data.success) {
        setSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setSubmitted(false), data.demo ? 4000 : 3000);
      } else {
        alert(data.error || "Failed to send message");
      }
    } catch (err) {
      console.error("Contact form error:", err);
      alert("⚠️ Failed to transmit message. Check console or try again later.");
    }
  }, [formData]);

  return (
    <section
      id="contact"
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
            /contact
          </motion.span>
          <h2
            className="text-3xl md:text-5xl lg:text-6xl font-black"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            <span className="text-gradient-blue">COMMAND CENTER</span>
            <br />
            <span className="text-white/80 text-xl md:text-2xl lg:text-3xl mt-2 block font-mono font-normal">
              Transmit Your Signal
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-start">
          {/* LEFT: Earth Globe (canvas-based) */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative w-full aspect-square max-w-[400px] mx-auto">
              {/* Globe */}
              <div
                className="w-full h-full rounded-full relative overflow-hidden"
                style={{
                  background:
                    "radial-gradient(circle at 30% 30%, #1a3a5c, #0a1628)",
                  boxShadow: "0 0 60px rgba(37,99,235,0.3), inset 0 0 60px rgba(37,99,235,0.1)",
                }}
              >
                {/* Grid lines */}
                <svg
                  className="absolute inset-0 w-full h-full"
                  viewBox="0 0 400 400"
                  style={{ opacity: 0.15 }}
                >
                  {/* Latitude lines */}
                  {[-60, -30, 0, 30, 60].map((lat, i) => {
                    const y = ((90 - lat) / 180) * 400;
                    return (
                      <ellipse
                        key={`lat-${i}`}
                        cx="200"
                        cy={y}
                        rx={Math.cos((lat * Math.PI) / 180) * 200}
                        ry="3"
                        fill="none"
                        stroke="#3b82f6"
                        strokeWidth="0.5"
                      />
                    );
                  })}
                  {/* Longitude lines */}
                  {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((lng, i) => (
                    <ellipse
                      key={`lng-${i}`}
                      cx="200"
                      cy="200"
                      rx="200"
                      ry="200"
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="0.5"
                      style={{
                        transform: `rotate(${lng}deg)`,
                        transformOrigin: "200px 200px",
                      }}
                    />
                  ))}
                </svg>

                {/* City dots */}
                {CITIES.map((city, i) => {
                  const { x, y } = projectToXY(city.lat, city.lng, 400, 400);
                  return (
                    <motion.div
                      key={i}
                      className="absolute"
                      style={{
                        left: `${x}px`,
                        top: `${y}px`,
                        transform: "translate(-50%, -50%)",
                      }}
                      animate={{
                        scale: city.isMain ? [1, 1.5, 1] : [1, 1.2, 1],
                        opacity: city.isMain ? [0.8, 1, 0.8] : [0.4, 0.8, 0.4],
                      }}
                      transition={{
                        duration: city.isMain ? 2 : 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <div
                        className="rounded-full"
                        style={{
                          width: city.isMain ? "12px" : "4px",
                          height: city.isMain ? "12px" : "4px",
                          background: city.isMain
                            ? "#dc2626"
                            : "#3b82f6",
                          boxShadow: city.isMain
                            ? "0 0 20px rgba(220,38,38,0.8), 0 0 40px rgba(220,38,38,0.4)"
                            : "0 0 8px rgba(59,130,246,0.5)",
                        }}
                      />
                      {city.isMain && (
                        <>
                          <div
                            className="absolute rounded-full animate-ping"
                            style={{
                              width: "24px",
                              height: "24px",
                              top: "-6px",
                              left: "-6px",
                              border: "2px solid rgba(220,38,38,0.5)",
                            }}
                          />
                          <div
                            className="absolute rounded-full"
                            style={{
                              width: "40px",
                              height: "40px",
                              top: "-14px",
                              left: "-14px",
                              border: "1px solid rgba(220,38,38,0.2)",
                            }}
                          />
                        </>
                      )}
                    </motion.div>
                  );
                })}

                {/* Atmosphere glow */}
                <div
                  className="absolute -inset-4 rounded-full"
                  style={{
                    background: "radial-gradient(circle, rgba(37,99,235,0.15) 0%, transparent 70%)",
                    pointerEvents: "none",
                  }}
                />
              </div>

              {/* Label */}
              <motion.div
                className="text-center mt-4"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.6 }}
              >
                <p className="text-xs font-mono text-blue-400/60">
                  📡 SIGNAL ACTIVE · BASE LOCATION: INDORE, INDIA
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <form ref={formRef} onSubmit={handleSubmit} className="glass-card rounded-2xl p-5 md:p-8 space-y-5 md:space-y-6">
              {["name", "email", "message"].map((field) => (
                <div key={field} className="relative form-field-gsap">
                  <label
                    htmlFor={field}
                    className={`absolute left-4 transition-all duration-300 pointer-events-none font-mono text-xs ${
                      focused === field || formData[field as keyof typeof formData]
                        ? "-top-2 text-xs bg-black px-2 text-orange-400"
                        : "top-4 text-white/30"
                    }`}
                    style={{
                      transform:
                        focused === field || formData[field as keyof typeof formData]
                          ? "translateY(0)"
                          : "translateY(0)",
                    }}
                  >
                    {field.charAt(0).toUpperCase() + field.slice(1)}
                  </label>
                  {field === "message" ? (
                    <textarea
                      id={field}
                      rows={4}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 pt-4 pb-3 text-white text-sm font-mono outline-none transition-all duration-300 resize-none"
                      style={{
                        borderColor:
                          focused === field ? "#ff4500" : "rgba(255,255,255,0.1)",
                        boxShadow:
                          focused === field
                            ? "0 0 20px rgba(255,69,0,0.1), inset 0 0 0 1px rgba(255,69,0,0.2)"
                            : "none",
                      }}
                      onFocus={() => setFocused(field)}
                      onBlur={() => setFocused(null)}
                      onChange={(e) =>
                        setFormData({ ...formData, [field]: e.target.value })
                      }
                      value={formData[field as keyof typeof formData]}
                    />
                  ) : (
                    <input
                      id={field}
                      type={field === "email" ? "email" : "text"}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white text-sm font-mono outline-none transition-all duration-300"
                      style={{
                        borderColor:
                          focused === field ? "#ff4500" : "rgba(255,255,255,0.1)",
                        boxShadow:
                          focused === field
                            ? "0 0 20px rgba(255,69,0,0.1), inset 0 0 0 1px rgba(255,69,0,0.2)"
                            : "none",
                      }}
                      onFocus={() => setFocused(field)}
                      onBlur={() => setFocused(null)}
                      onChange={(e) =>
                        setFormData({ ...formData, [field]: e.target.value })
                      }
                      value={formData[field as keyof typeof formData]}
                    />
                  )}
                </div>
              ))}

              <motion.button
                type="submit"
                className="w-full py-3 md:py-4 rounded-xl text-xs md:text-sm font-bold font-mono tracking-wider uppercase relative overflow-hidden group"
                style={{
                  background: "linear-gradient(135deg, #dc2626, #ff4500)",
                  boxShadow:
                    "0 0 20px rgba(220,38,38,0.4), 0 0 40px rgba(220,38,38,0.2)",
                }}
                whileHover={{ scale: isTouch ? 1 : 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {submitted ? (
                  <span className="flex items-center justify-center gap-2">
                    ✅ MISSION TRANSMITTED
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2 group-hover:gap-3 transition-all">
                    📡 TRANSMIT MESSAGE
                  </span>
                )}
              </motion.button>
            </form>

            {/* Social links */}
            <motion.div
              className="flex justify-center gap-2 md:gap-4 mt-4 md:mt-6"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8 }}
            >
              {[
                { icon: "🐙", label: "GitHub", href: "#" },
                { icon: "🔗", label: "LinkedIn", href: "#" },
                { icon: "🐦", label: "Twitter", href: "#" },
                { icon: "📧", label: "Email", href: "#" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card rounded-xl px-3 md:px-4 py-2 md:py-3 text-center hover:border-white/30 transition-all duration-300 clickable"
                  style={{ minWidth: "60px" }}
                >
                  <div className="text-base md:text-lg">{social.icon}</div>
                  <div className="text-[7px] md:text-[8px] text-white/40 font-mono uppercase tracking-wider mt-1">
                    {social.label}
                  </div>
                </a>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
