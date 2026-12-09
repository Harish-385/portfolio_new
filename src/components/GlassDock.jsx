import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../lib/utils";
import {
  Home,
  Layers,
  Cpu,
  Sliders,
  Sparkles,
  Briefcase,
  Mail,
  Bot,
  FileText,
  Command
} from "lucide-react";

export function GlassDock({ onOpenResume, onOpenCopilot, onOpenCmd, className }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [direction, setDirection] = useState(0);

  const dockItems = [
    {
      title: "Home",
      icon: Home,
      onClick: () => {
        window.location.hash = "hero";
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    {
      title: "Projects",
      icon: Layers,
      onClick: () => {
        const el = document.getElementById("projects");
        el?.scrollIntoView({ behavior: "smooth" });
      }
    },
    {
      title: "Architecture",
      icon: Cpu,
      onClick: () => {
        const el = document.getElementById("architecture");
        el?.scrollIntoView({ behavior: "smooth" });
      }
    },
    {
      title: "Recruitment Lab",
      icon: Sliders,
      onClick: () => {
        const el = document.getElementById("sandbox");
        el?.scrollIntoView({ behavior: "smooth" });
      }
    },
    {
      title: "Skill Matrix",
      icon: Sparkles,
      onClick: () => {
        const el = document.getElementById("skills");
        el?.scrollIntoView({ behavior: "smooth" });
      }
    },
    {
      title: "Experience",
      icon: Briefcase,
      onClick: () => {
        const el = document.getElementById("experience");
        el?.scrollIntoView({ behavior: "smooth" });
      }
    },
    {
      title: "Contact",
      icon: Mail,
      onClick: () => {
        const el = document.getElementById("contact");
        el?.scrollIntoView({ behavior: "smooth" });
      }
    },
    {
      title: "AI Copilot",
      icon: Bot,
      highlight: true,
      onClick: onOpenCopilot
    },
    {
      title: "Resume PDF",
      icon: FileText,
      highlight: true,
      onClick: onOpenResume
    },
    {
      title: "Commands (⌘K)",
      icon: Command,
      onClick: onOpenCmd
    }
  ];

  const handleMouseEnter = (index) => {
    if (hoveredIndex !== null && index !== hoveredIndex) {
      setDirection(index > hoveredIndex ? 1 : -1);
    }
    setHoveredIndex(index);
  };

  const getTooltipPosition = (index) => {
    // 46px per icon item + padding offset
    return index * 48 + 14;
  };

  return (
    <div
      className={cn("fixed bottom-6 left-0 right-0 z-50 flex justify-center pointer-events-none px-4", className)}
    >
      <div
        className="pointer-events-auto relative flex gap-2.5 sm:gap-3 items-center px-4 sm:px-6 py-3 rounded-2xl"
        style={{
          backgroundColor: "rgba(245, 235, 208, 0.92)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1.5px solid rgba(127, 1, 31, 0.22)",
          boxShadow: "0 20px 45px -10px rgba(127, 1, 31, 0.25), 0 8px 20px -5px rgba(0, 0, 0, 0.08)"
        }}
        onMouseLeave={() => {
          setHoveredIndex(null);
          setDirection(0);
        }}
      >
        {/* Floating Animated Tooltip above active item */}
        <AnimatePresence>
          {hoveredIndex !== null && (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: -54,
                x: getTooltipPosition(hoveredIndex) - 45
              }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{ type: "spring", stiffness: 140, damping: 18 }}
              className="absolute top-0 left-0 pointer-events-none z-30"
            >
              <div
                style={{
                  background: "#7F011F",
                  color: "#F5EBD0",
                  padding: "0.4rem 0.95rem",
                  borderRadius: "8px",
                  border: "1px solid rgba(245, 235, 208, 0.3)",
                  boxShadow: "0 8px 20px rgba(127, 1, 31, 0.4)",
                  minWidth: "90px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                <div className="relative h-4 flex items-center justify-center overflow-hidden w-full">
                  <AnimatePresence mode="popLayout" custom={direction}>
                    <motion.span
                      key={dockItems[hoveredIndex].title}
                      custom={direction}
                      initial={{
                        x: direction > 0 ? 30 : -30,
                        opacity: 0,
                        filter: "blur(5px)"
                      }}
                      animate={{
                        x: 0,
                        opacity: 1,
                        filter: "blur(0px)"
                      }}
                      exit={{
                        x: direction > 0 ? -30 : 30,
                        opacity: 0,
                        filter: "blur(5px)"
                      }}
                      transition={{
                        duration: 0.25,
                        ease: "easeOut"
                      }}
                      style={{
                        fontSize: "0.78rem",
                        fontWeight: 600,
                        fontFamily: "var(--font-display)",
                        letterSpacing: "0.02em",
                        whiteSpace: "nowrap"
                      }}
                    >
                      {dockItems[hoveredIndex].title}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dock Icons */}
        {dockItems.map((item, index) => {
          const Icon = item.icon;
          const isHovered = hoveredIndex === index;

          return (
            <div
              key={item.title}
              onMouseEnter={() => handleMouseEnter(index)}
              onClick={item.onClick}
              className="relative w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center cursor-pointer select-none rounded-xl"
              style={{
                background: item.highlight
                  ? isHovered
                    ? "#7F011F"
                    : "rgba(127, 1, 31, 0.12)"
                  : isHovered
                  ? "rgba(127, 1, 31, 0.14)"
                  : "transparent",
                transition: "background 0.2s ease"
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  item.onClick?.();
                }
              }}
            >
              <motion.div
                whileTap={{ scale: 0.92 }}
                animate={{
                  scale: isHovered ? 1.18 : 1,
                  y: isHovered ? -3 : 0
                }}
                transition={{ type: "spring", stiffness: 350, damping: 22 }}
                className="flex items-center justify-center"
              >
                <Icon
                  size={item.highlight ? 18 : 19}
                  color={item.highlight && isHovered ? "#F5EBD0" : "#7F011F"}
                  strokeWidth={isHovered ? 2.4 : 2}
                />
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default GlassDock;
