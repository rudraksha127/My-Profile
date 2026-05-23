"use client";

// Ranger color palette
export const RANGER_COLORS = {
  red: { primary: "#dc2626", secondary: "#7f1d1d", glow: "rgba(220,38,38,0.5)" },
  blue: { primary: "#2563eb", secondary: "#1e3a8a", glow: "rgba(37,99,235,0.5)" },
  yellow: { primary: "#ca8a04", secondary: "#713f12", glow: "rgba(202,138,4,0.5)" },
  green: { primary: "#16a34a", secondary: "#14532d", glow: "rgba(22,163,74,0.5)" },
  pink: { primary: "#db2777", secondary: "#831843", glow: "rgba(219,39,119,0.5)" },
  purple: { primary: "#7c3aed", secondary: "#3b0764", glow: "rgba(124,58,237,0.5)" },
  black: { primary: "#1a1a2e", secondary: "#0f0f1a", glow: "rgba(26,26,46,0.5)" },
  white: { primary: "#f8f8f8", secondary: "#cbd5e1", glow: "rgba(248,248,248,0.5)" },
} as const;

export type RangerColor = keyof typeof RANGER_COLORS;

// Section grid colors
export const SECTION_GRID_COLORS: Record<string, string> = {
  hero: "rgba(220,38,38,0.06)",
  about: "rgba(37,99,235,0.06)",
  skills: "rgba(124,58,237,0.06)",
  projects: "rgba(22,163,74,0.06)",
  journey: "rgba(202,138,4,0.06)",
  achievements: "rgba(219,39,119,0.06)",
  contact: "rgba(37,99,235,0.06)",
};

// Achievement rarity colors
export const RARITY_COLORS = {
  LEGENDARY: { bg: "from-yellow-500 to-orange-600", text: "text-yellow-300", border: "border-yellow-500/50" },
  "ULTRA RARE": { bg: "from-purple-600 to-pink-600", text: "text-purple-300", border: "border-purple-500/50" },
  EPIC: { bg: "from-blue-600 to-violet-600", text: "text-blue-300", border: "border-blue-500/50" },
  RARE: { bg: "from-green-600 to-emerald-600", text: "text-green-300", border: "border-green-500/50" },
};

// Achievement data
export const ACHIEVEMENTS = [
  {
    id: "aws-sme",
    title: "AWS Subject Matter Expert",
    subtitle: "Global Program · Amazon Web Services",
    stars: 3,
    rarity: "LEGENDARY" as keyof typeof RARITY_COLORS,
    description: "Power Granted By: The Power Itself (Amazon)",
    badge: "RANGERS HOLDING THIS: < 1% WORLDWIDE",
    featured: true,
  },
  {
    id: "aws-7x",
    title: "7× AWS Certified",
    subtitle: "Multiple AWS Domain Certifications",
    rarity: "ULTRA RARE" as keyof typeof RARITY_COLORS,
    icon: "🏆",
  },
  {
    id: "streak",
    title: "160-Day Coding Streak",
    subtitle: "Consistent Daily Contributions",
    rarity: "EPIC" as keyof typeof RARITY_COLORS,
    icon: "🔥",
  },
  {
    id: "copilot",
    title: "GitHub Copilot",
    subtitle: "AI-Powered Development Expert",
    rarity: "ULTRA RARE" as keyof typeof RARITY_COLORS,
    icon: "🤖",
  },
  {
    id: "dsa",
    title: "400+ DSA Problems",
    subtitle: "Data Structures & Algorithms",
    rarity: "EPIC" as keyof typeof RARITY_COLORS,
    icon: "⚡",
  },
  {
    id: "ncc",
    title: "NCC Certificate",
    subtitle: "National Cadet Corps",
    rarity: "RARE" as keyof typeof RARITY_COLORS,
    icon: "🎖️",
  },
  {
    id: "teaching",
    title: "SIDH Teaching",
    subtitle: "Technical Mentor & Educator",
    rarity: "RARE" as keyof typeof RARITY_COLORS,
    icon: "📚",
  },
];

// XP System
export const XP_EVENTS = {
  HERO_VISIBLE: 100,
  ABOUT_VISITED: 150,
  RANGER_CARD_HOVERED: 50,
  PROJECT_EXPLORED: 100,
  ACHIEVEMENTS_VIEWED: 300,
  CONTACT_VISITED: 150,
};

export const RANK_THRESHOLDS = [
  { min: 0, max: 299, name: "ROOKIE", border: "#dc2626" },
  { min: 300, max: 799, name: "RANGER", border: "#2563eb" },
  { min: 800, max: 1499, name: "LEADER", border: "#ca8a04" },
  { min: 1500, max: 2999, name: "RED RANGER", border: "rainbow" },
  { min: 3000, max: Infinity, name: "MEGAZORD", border: "animated" },
];

export function getRank(xp: number) {
  return RANK_THRESHOLDS.find((r) => xp >= r.min && xp <= r.max) || RANK_THRESHOLDS[RANK_THRESHOLDS.length - 1];
}

// Stats data
export const STATS = [
  { label: "AWS Certified", value: "7×", bar: 100 },
  { label: "Coding Streak", value: "160", bar: 88, suffix: "days" },
  { label: "DSA Solved", value: "400+", bar: 75 },
  { label: "Experience", value: "3+", suffix: "years", bar: 60 },
];

// Skills data with ranger theme
export const SKILLS = [
  {
    id: "react",
    name: "React",
    color: "blue" as RangerColor,
    level: 92,
    description: "Frontend Sorcery",
  },
  {
    id: "node",
    name: "Node.js",
    color: "green" as RangerColor,
    level: 88,
    description: "Server Side Power",
  },
  {
    id: "aws",
    name: "AWS",
    color: "yellow" as RangerColor,
    level: 95,
    description: "Cloud Command",
  },
  {
    id: "python",
    name: "Python",
    color: "purple" as RangerColor,
    level: 85,
    description: "Scripting Mastery",
  },
  {
    id: "typescript",
    name: "TypeScript",
    color: "blue" as RangerColor,
    level: 90,
    description: "Type Safe Warrior",
  },
  {
    id: "mongodb",
    name: "MongoDB",
    color: "green" as RangerColor,
    level: 82,
    description: "Data Morphing",
  },
  {
    id: "nextjs",
    name: "Next.js",
    color: "black" as RangerColor,
    level: 88,
    description: "Full-Stack Fusion",
  },
  {
    id: "docker",
    name: "Docker",
    color: "blue" as RangerColor,
    level: 80,
    description: "Container Force",
  },
];

// Projects data
export const PROJECTS = [
  {
    id: "codebuff",
    title: "Codebuff",
    description: "AI-powered CLI tool that writes code with you. Built with TypeScript and Node.js.",
    tech: ["TypeScript", "Node.js", "AI"],
    color: "red" as RangerColor,
    link: "#",
  },
  {
    id: "neuralos",
    title: "NeuralOS",
    description: "Agent orchestration system with multi-model AI support and RAG pipelines.",
    tech: ["Python", "FastAPI", "RAG"],
    color: "purple" as RangerColor,
    link: "#",
  },
  {
    id: "omnivore",
    title: "OmniCore",
    description: "Intelligent agent framework with brain, RAG, and multi-agent orchestration.",
    tech: ["Python", "FastAPI", "AI"],
    color: "blue" as RangerColor,
    link: "#",
  },
  {
    id: "pyverse",
    title: "PyVerse",
    description: "Full-stack Python web application with modern architecture and best practices.",
    tech: ["Python", "Docker", "PostgreSQL"],
    color: "green" as RangerColor,
    link: "#",
  },
];

// Journey timeline
export const JOURNEY = [
  { year: "2021", title: "Started Coding", description: "First line of code — Python", icon: "🌱" },
  { year: "2022", title: "Full-Stack Journey", description: "MERN stack & React mastery", icon: "⚡" },
  { year: "2023", title: "AWS Certified", description: "Earned first AWS certification", icon: "☁️" },
  { year: "2024", title: "7× AWS SME", description: "Subject Matter Expert at Amazon", icon: "🏆" },
  { year: "2025", title: "AI & Agents", description: "Building intelligent agent systems", icon: "🤖" },
];
