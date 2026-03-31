"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import styles from "./EmpowerText.module.css";

interface EmpowerTextProps {
  text?: string;
  strokeColor?: string;
  glowColor?: string;
}

export default function EmpowerText({
  text = "EMPOWER",
  strokeColor = "#c0392b",
  glowColor = "rgba(192, 57, 43, 0.4)",
}: EmpowerTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const controls = useAnimation();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 20,
    });
  };

  const letters = text.split("");

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
  };

  const letterVariants = {
    hidden: {
      opacity: 0,
      y: 80,
      rotateX: -90,
      scale: 0.5,
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        damping: 12,
        stiffness: 100,
        mass: 1,
      },
    },
  };

  const scanLineVariants = {
    hidden: { left: "-100%" },
    visible: {
      left: "120%",
      transition: {
        duration: 2,
        delay: 1.2,
        ease: "easeInOut" as const,
        repeat: Infinity,
        repeatDelay: 4,
      },
    },
  };

  return (
    <div
      ref={containerRef}
      className={styles.wrapper}
      onMouseMove={handleMouseMove}
    >
      {/* Background grain/noise overlay */}
      <div className={styles.noiseOverlay} />

      {/* Ambient glow behind text */}
      <motion.div
        className={styles.ambientGlow}
        style={{
          background: `radial-gradient(ellipse at ${50 + mousePos.x}% ${50 + mousePos.y}%, ${glowColor}, transparent 70%)`,
        }}
        animate={{ opacity: isInView ? 0.6 : 0 }}
        transition={{ duration: 1.5, delay: 0.8 }}
      />

      {/* Navigation arrows */}
      <motion.div
        className={styles.prevArrow}
        initial={{ opacity: 0, x: -30 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ delay: 1.5, duration: 0.6 }}
      >
        <span className={styles.arrowText}>PREVIOUS</span>
      </motion.div>

      <motion.div
        className={styles.nextArrow}
        initial={{ opacity: 0, x: 30 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ delay: 1.5, duration: 0.6 }}
      >
        <span className={styles.arrowText}>NEXT</span>
      </motion.div>

      {/* Main animated text */}
      <motion.div
        className={styles.textContainer}
        variants={containerVariants}
        initial="hidden"
        animate={controls}
        style={{
          transform: `perspective(1000px) rotateY(${mousePos.x * 0.1}deg) rotateX(${-mousePos.y * 0.1}deg)`,
        }}
      >
        {letters.map((letter, index) => (
          <motion.span
            key={index}
            className={styles.letter}
            variants={letterVariants}
            style={
              {
                "--stroke-color": strokeColor,
                "--glow-color": glowColor,
              } as React.CSSProperties
            }
          >
            {letter}
          </motion.span>
        ))}

        {/* Scanning light effect */}
        <motion.div
          className={styles.scanLine}
          variants={scanLineVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          style={
            {
              "--glow-color": glowColor,
            } as React.CSSProperties
          }
        />
      </motion.div>

      {/* Subtitle text */}
      <motion.p
        className={styles.subtitle}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        Elevate your style with bold looks that challenge
        <br />
        the status quo. Power and elegance in every piece.
      </motion.p>

      {/* Bottom bar */}
      <motion.div
        className={styles.bottomBar}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 1.8, duration: 0.6 }}
      >
        <div className={styles.socialLinks}>
          <span>FB</span>
          <span>IG</span>
          <span>YT</span>
        </div>
        <motion.div
          className={styles.ctaButton}
          whileHover={{ scale: 1.02, backgroundColor: strokeColor }}
          whileTap={{ scale: 0.98 }}
        >
          EXPLORE THE COLLECTION
        </motion.div>
        <div className={styles.year}>2024</div>
      </motion.div>

      {/* Corner frame decorations */}
      <motion.div
        className={`${styles.cornerFrame} ${styles.topLeft}`}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.3 } : {}}
        transition={{ delay: 2, duration: 0.5 }}
      />
      <motion.div
        className={`${styles.cornerFrame} ${styles.topRight}`}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.3 } : {}}
        transition={{ delay: 2.1, duration: 0.5 }}
      />
      <motion.div
        className={`${styles.cornerFrame} ${styles.bottomLeft}`}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.3 } : {}}
        transition={{ delay: 2.2, duration: 0.5 }}
      />
      <motion.div
        className={`${styles.cornerFrame} ${styles.bottomRight}`}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.3 } : {}}
        transition={{ delay: 2.3, duration: 0.5 }}
      />
    </div>
  );
}
