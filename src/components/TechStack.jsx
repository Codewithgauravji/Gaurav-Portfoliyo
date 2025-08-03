import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiGit,
  SiGithub,
  SiGreensock,
  SiMongodb,
  SiExpress,
  SiNodedotjs,
  SiPhp,
  SiMysql,
} from "react-icons/si";

const skills = [
  { icon: SiHtml5, label: "HTML", color: "text-orange-500" },
  { icon: SiCss3, label: "CSS", color: "text-blue-500" },
  { icon: SiJavascript, label: "JavaScript", color: "text-yellow-400" },
  { icon: SiPhp, label: "PHP", color: "text-violet-600" },
  { icon: SiMysql, label: "MySQL", color: "text-sky-700" },
  { icon: SiReact, label: "React", color: "text-sky-500" },
  { icon: SiTailwindcss, label: "Tailwind", color: "text-teal-400" },
  { icon: SiGit, label: "Git", color: "text-red-500" },
  { icon: SiGithub, label: "GitHub", color: "text-gray-800" },
  { icon: SiGreensock, label: "GSAP", color: "text-green-600" },
  { icon: SiMongodb, label: "MongoDB", color: "text-green-700" },
  { icon: SiExpress, label: "Express", color: "text-gray-700" },
  { icon: SiNodedotjs, label: "Node.js", color: "text-green-600" },
];

// Micro taglines for tooltips
const skillTaglines = {
  HTML: "Structure & Semantics",
  CSS: "Styling with Precision",
  JavaScript: "Logic & Interactivity",
  PHP: "Server-side Scripting",
  MySQL: "Relational Data Storage",
  React: "Component-driven UI",
  Tailwind: "Utility-first Design",
  Git: "Version Control",
  GitHub: "Collaboration Hub",
  GSAP: "Smooth Animations",
  MongoDB: "Flexible Storage",
  Express: "Lightweight APIs",
  "Node.js": "Server-side JavaScript",
};

// Neighbor scaling logic
const getScale = (hovered, idx) => {
  if (hovered === null) return 1;
  const distance = Math.abs(hovered - idx);
  if (distance === 0) return 1.45; // hovered
  if (distance === 1) return 1.2; // neighbors
  if (distance === 2) return 1.1; // next neighbors
  return 1;
};

const TechStack = () => {
  const [hovered, setHovered] = useState(null);

  return (
    <section className="mt-16 py-20 px-6 max-w-7xl mx-auto text-center">
      {/* Heading + subtitle */}
      <div className="mb-10">
        <h2 className="text-4xl sm:text-5xl font-extrabold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-pink-600 to-cyan-400 tracking-tight drop-shadow-lg">
          🛠️ Tech Arsenal
        </h2>
        <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
          Tools I wield to build fast, beautiful, and resilient web experiences.
        </p>
      </div>

      {/* Skill icons */}
      <div className="flex flex-wrap justify-center gap-10 mt-8">
        {skills.map(({ icon: Icon, label, color }, index) => {
          const scale = getScale(hovered, index);
          return (
            <motion.div
              key={label}
              className="relative flex flex-col items-center outline-none"
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(index)}
              onBlur={() => setHovered(null)}
              tabIndex={0}
              aria-label={label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
            >
              {/* Icon container with glow */}
              <motion.div
                aria-hidden="true"
                className="rounded-full p-4 relative flex items-center justify-center"
                animate={{
                  scale,
                  boxShadow:
                    hovered === index
                      ? "0 30px 60px -5px rgba(125, 106, 255, 0.35)"
                      : "0 14px 30px -5px rgba(0,0,0,0.08)",
                }}
                transition={{ type: "spring", stiffness: 240, damping: 24 }}
              >
                {/* Gradient glow backdrop */}
                <div className="absolute inset-0 rounded-full blur-3xl opacity-60 bg-gradient-to-tr from-purple-400 via-pink-500 to-indigo-300" />
                <Icon className={`relative w-12 h-12 ${color}`} aria-hidden="true" />
              </motion.div>

              {/* Label */}
              <span className="mt-2 text-sm font-semibold text-gray-800">{label}</span>

              {/* Tooltip micro-tagline */}
              <AnimatePresence>
                {hovered === index && (
                  <motion.div
                    className="absolute bottom-full mb-2 px-3 py-1 rounded-full bg-white text-[10px] font-medium shadow-lg text-gray-800 whitespace-nowrap ring-1 ring-gray-100"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                  >
                    {skillTaglines[label]}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Optional footer line */}
      <p className="mt-12 text-sm text-gray-500 italic">
        From first pixel to final line of code — every detail powered by these technologies.
      </p>
    </section>
  );
};

export default TechStack;
