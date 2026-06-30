import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function CustomCursor() {
  const [cursorType, setCursorType] = useState<"default" | "pointer" | "image" | "text">("default");
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth springs for high-end organic cursor inertia
  const springConfig = { damping: 30, stiffness: 350, mass: 0.6 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  const outerX = useSpring(mouseX, { damping: 40, stiffness: 250, mass: 1 });
  const outerY = useSpring(mouseY, { damping: 40, stiffness: 250, mass: 1 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // Check if hovering over buttons, links, or clickable components
      const isPointer = 
        target.tagName === "BUTTON" || 
        target.tagName === "A" || 
        target.closest("button") || 
        target.closest("a") || 
        target.classList.contains("cursor-pointer") ||
        target.closest(".interactive-click");

      const isImage = 
        target.tagName === "IMG" || 
        target.closest(".interactive-image") ||
        target.closest("[data-cursor='image']");

      const isText = 
        target.closest("[data-cursor='text']") ||
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA";

      if (isImage) {
        setCursorType("image");
      } else if (isPointer) {
        setCursorType("pointer");
      } else if (isText) {
        setCursorType("text");
      } else {
        setCursorType("default");
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [mouseX, mouseY, isVisible]);

  if (!isVisible) return null;

  // Custom cursor styles based on hover state
  const getCursorStyle = () => {
    switch (cursorType) {
      case "pointer":
        return {
          width: 48,
          height: 48,
          backgroundColor: "rgba(42, 59, 255, 0.2)",
          border: "1px solid rgba(42, 59, 255, 0.8)",
        };
      case "image":
        return {
          width: 80,
          height: 80,
          backgroundColor: "rgba(42, 59, 255, 0.15)",
          border: "2px solid #2A3BFF",
          content: "'VIEW'",
        };
      case "text":
        return {
          width: 4,
          height: 24,
          backgroundColor: "#2A3BFF",
          borderRadius: "2px",
        };
      default:
        return {
          width: 12,
          height: 12,
          backgroundColor: "#2A3BFF",
        };
    }
  };

  const getOuterStyle = () => {
    if (cursorType === "pointer") {
      return { scale: 0, opacity: 0 };
    }
    if (cursorType === "image") {
      return { scale: 0, opacity: 0 };
    }
    if (cursorType === "text") {
      return { scale: 0, opacity: 0 };
    }
    return { scale: 1, opacity: 1 };
  };

  return (
    <>
      {/* Primary solid dot */}
      <motion.div
        className="custom-cursor flex items-center justify-center text-[10px] font-mono font-bold text-electric-blue select-none uppercase pointer-events-none"
        style={{
          x: cursorX,
          y: cursorY,
        }}
        animate={getCursorStyle()}
        transition={{ type: "tween", duration: 0.15, ease: "easeOut" }}
      >
        {cursorType === "image" && (
          <span className="text-white tracking-wider text-[11px] font-mono">VIEW</span>
        )}
      </motion.div>

      {/* Floating external tracking ring */}
      <motion.div
        className="custom-cursor-ring pointer-events-none"
        style={{
          x: outerX,
          y: outerY,
        }}
        animate={getOuterStyle()}
        transition={{ type: "tween", duration: 0.15, ease: "easeOut" }}
      />
    </>
  );
}
