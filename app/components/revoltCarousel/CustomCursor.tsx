"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import styles from "./CustomCursor.module.css";

interface CustomCursorProps {
  accentColor: string;
}

export default function CustomCursor({ accentColor }: CustomCursorProps) {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  const trailX = useSpring(cursorX, { damping: 40, stiffness: 90, mass: 1 });
  const trailY = useSpring(cursorY, { damping: 40, stiffness: 90, mass: 1 });

  const isTouchDevice = useRef(false);

  useEffect(() => {
    isTouchDevice.current =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;

    if (isTouchDevice.current) return;

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [cursorX, cursorY]);

  if (typeof window !== "undefined" && ("ontouchstart" in window || navigator.maxTouchPoints > 0)) {
    return null;
  }

  return (
    <>
      {/* Inner dot */}
      <motion.div
        className={styles.cursorDot}
        style={{
          x: smoothX,
          y: smoothY,
          backgroundColor: accentColor,
        }}
      />

      {/* Outer ring */}
      <motion.div
        className={styles.cursorRing}
        style={{
          x: smoothX,
          y: smoothY,
          borderColor: accentColor,
        }}
      />

      {/* Trailing glow */}
      <motion.div
        className={styles.cursorGlow}
        style={{
          x: trailX,
          y: trailY,
          background: `radial-gradient(circle, ${accentColor}33, transparent 70%)`,
        }}
      />
    </>
  );
}
