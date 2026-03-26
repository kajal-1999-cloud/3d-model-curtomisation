"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import styles from "./RevoltCarousel.module.css";
import CustomCursor from "./CustomCursor";

interface SlideData {
  title: string;
  accentColor: string;
  glowColor: string;
  subtitle: string;
  models: string[];
}

const SLIDES: SlideData[] = [
  {
    title: "EMPOWER",
    accentColor: "#c0392b",
    glowColor: "rgba(192, 57, 43, 0.35)",
    subtitle:
      "Elevate your style with bold looks that challenge\nthe status quo. Power and elegance in every piece.",
    models: ["/models/model1.png", "/models/model2.png", "/models/model3.png"],
  },
  {
    title: "RESIST",
    accentColor: "#e67e22",
    glowColor: "rgba(230, 126, 34, 0.35)",
    subtitle:
      "Defy the ordinary. Embrace the new reality with\nfashion that rebels against the norm.",
    models: ["/models/model4.png", "/models/model5.png", "/models/model6.png"],
  },
  {
    title: "REFORM",
    accentColor: "#8e44ad",
    glowColor: "rgba(142, 68, 173, 0.35)",
    subtitle:
      "Break the mold. Redefine what it means to\ndress with purpose and conviction.",
    models: ["/models/model1.png", "/models/model4.png", "/models/model5.png"],
  },
];

export default function RevoltCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const isAnimating = useRef(false);

  // Raw mouse values (-1 to 1)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for parallax
  const springCfg = { damping: 30, stiffness: 120 };
  const smoothX = useSpring(mouseX, springCfg);
  const smoothY = useSpring(mouseY, springCfg);

  // Reactive derived transforms for each parallax layer
  const gridX = useTransform(smoothX, (v) => v * -2);
  const gridY = useTransform(smoothY, (v) => v * -2);

  const filledTxtX = useTransform(smoothX, (v) => v * -4);
  const filledTxtY = useTransform(smoothY, (v) => v * -4);

  const model0X = useTransform(smoothX, (v) => v * -6);
  const model0Y = useTransform(smoothY, (v) => v * -3);
  const model1X = useTransform(smoothX, (v) => v * -8);
  const model1Y = useTransform(smoothY, (v) => v * -4);
  const model2X = useTransform(smoothX, (v) => v * -6);
  const model2Y = useTransform(smoothY, (v) => v * -3);

  const outlinedTxtX = useTransform(smoothX, (v) => v * -2);
  const outlinedTxtY = useTransform(smoothY, (v) => v * -2);

  const modelParallax = [
    { x: model0X, y: model0Y },
    { x: model1X, y: model1Y },
    { x: model2X, y: model2Y },
  ];

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      mouseX.set(x);
      mouseY.set(y);
    },
    [mouseX, mouseY]
  );

  const goToSlide = useCallback((dir: number) => {
    if (isAnimating.current) return;
    isAnimating.current = true;
    setDirection(dir);
    setActiveSlide((prev) => {
      const next = prev + dir;
      if (next < 0) return SLIDES.length - 1;
      if (next >= SLIDES.length) return 0;
      return next;
    });
    setTimeout(() => {
      isAnimating.current = false;
    }, 1200);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") goToSlide(1);
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") goToSlide(-1);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goToSlide]);

  const slide = SLIDES[activeSlide];

  // --- Animation variants ---
  const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

  const filledTextVariants = {
    enter: (d: number) => ({
      x: d > 0 ? "60%" : "-60%",
      opacity: 0,
      scale: 0.85,
    }),
    center: {
      x: "0%",
      opacity: 1,
      scale: 1,
      transition: { duration: 0.9, ease },
    },
    exit: (d: number) => ({
      x: d > 0 ? "-60%" : "60%",
      opacity: 0,
      scale: 0.85,
      transition: { duration: 0.7, ease },
    }),
  };

  const modelVariants = (index: number) => ({
    enter: (d: number) => ({
      y: 200,
      opacity: 0,
      scale: 0.85,
    }),
    center: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.85,
        delay: 0.08 + index * 0.12,
        ease,
      },
    },
    exit: (d: number) => ({
      y: 150,
      opacity: 0,
      scale: 0.85,
      transition: {
        duration: 0.6,
        delay: index * 0.04,
        ease,
      },
    }),
  });

  const outlinedTextVariants = {
    enter: (d: number) => ({
      x: d > 0 ? "40%" : "-40%",
      opacity: 0,
    }),
    center: {
      x: "0%",
      opacity: 1,
      transition: { duration: 1, delay: 0.15, ease },
    },
    exit: (d: number) => ({
      x: d > 0 ? "-40%" : "40%",
      opacity: 0,
      transition: { duration: 0.65, ease },
    }),
  };

  const subtitleVariants = {
    enter: { y: 30, opacity: 0 },
    center: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.7, delay: 0.5, ease: "easeOut" as const },
    },
    exit: { y: -20, opacity: 0, transition: { duration: 0.4 } },
  };

  return (
    <div
      ref={containerRef}
      className={styles.container}
      onMouseMove={handleMouseMove}
    >
      <CustomCursor accentColor={slide.accentColor} />

      {/* Background grid — reactive parallax via useTransform */}
      <motion.div className={styles.gridBg} style={{ x: gridX, y: gridY }} />

      {/* Ambient glow */}
      <motion.div
        className={styles.ambientGlow}
        animate={{
          background: `radial-gradient(ellipse at 50% 55%, ${slide.glowColor}, transparent 70%)`,
        }}
        transition={{ duration: 0.8 }}
      />

      {/* ========== LAYER 1: FILLED TEXT (behind models) ========== */}
      <div className={styles.textLayerBack}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={`filled-${activeSlide}`}
            className={styles.filledText}
            style={{
              "--accent": slide.accentColor,
              x: filledTxtX,
              y: filledTxtY,
            } as any}
            custom={direction}
            variants={filledTextVariants}
            initial="enter"
            animate="center"
            exit="exit"
          >
            {slide.title}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ========== LAYER 2: MODEL IMAGES ========== */}
      <div className={styles.modelsLayer}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={`models-${activeSlide}`}
            className={styles.modelsRow}
          >
            {slide.models.map((src, i) => {
              const positions = [
                styles.modelLeft,
                styles.modelCenter,
                styles.modelRight,
              ];
              const mv = modelVariants(i);
              return (
                <motion.div
                  key={`${activeSlide}-model-${i}`}
                  className={`${styles.modelWrapper} ${positions[i]}`}
                  custom={direction}
                  variants={mv}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  style={{
                    x: modelParallax[i].x,
                    y: modelParallax[i].y,
                  }}
                >
                  <motion.div
                    className={styles.modelInner}
                    animate={{ scale: [1, 1.04] }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: "easeInOut",
                    }}
                  >
                    <Image
                      src={src}
                      alt={`Fashion model ${i + 1}`}
                      fill
                      sizes="(max-width: 768px) 40vw, 30vw"
                      className={styles.modelImage}
                      priority={i === 1}
                    />
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ========== LAYER 3: OUTLINED TEXT (in front of models) ========== */}
      <div className={styles.textLayerFront}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={`outlined-${activeSlide}`}
            className={styles.outlinedText}
            style={{
              "--accent": slide.accentColor,
              x: outlinedTxtX,
              y: outlinedTxtY,
            } as any}
            custom={direction}
            variants={outlinedTextVariants}
            initial="enter"
            animate="center"
            exit="exit"
          >
            {slide.title}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ========== SUBTITLE ========== */}
      <div className={styles.subtitleLayer}>
        <AnimatePresence mode="wait">
          <motion.p
            key={`sub-${activeSlide}`}
            className={styles.subtitle}
            variants={subtitleVariants}
            initial="enter"
            animate="center"
            exit="exit"
          >
            {slide.subtitle.split("\n").map((line, i) => (
              <span key={i}>
                {line}
                {i === 0 && <br />}
              </span>
            ))}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* ========== HEADER NAV ========== */}
      <header className={styles.header}>
        <nav className={styles.navLeft}>
          <a href="#" className={styles.navLink}>Shop</a>
          <a href="#" className={styles.navLink}>Collections</a>
        </nav>
        <div className={styles.logo}>
          <span className={styles.logoText}>REVOLT</span>
        </div>
        <nav className={styles.navRight}>
          <a href="#" className={styles.navLink}>About</a>
          <a href="#" className={styles.navLink}>Contact</a>
        </nav>
      </header>

      {/* ========== SIDE NAV ========== */}
      <button
        className={`${styles.sideNav} ${styles.sideNavLeft}`}
        onClick={() => goToSlide(-1)}
        aria-label="Previous slide"
      >
        <span className={styles.sideNavText}>PREVIOUS</span>
      </button>
      <button
        className={`${styles.sideNav} ${styles.sideNavRight}`}
        onClick={() => goToSlide(1)}
        aria-label="Next slide"
      >
        <span className={styles.sideNavText}>NEXT</span>
      </button>

      {/* ========== BOTTOM BAR ========== */}
      <div className={styles.bottomBar}>
        <div className={styles.socialLinks}>
          <a href="#" className={styles.socialLink}>FB</a>
          <a href="#" className={styles.socialLink}>IG</a>
          <a href="#" className={styles.socialLink}>YT</a>
        </div>

        <motion.button
          className={styles.ctaButton}
          style={{ "--accent": slide.accentColor } as React.CSSProperties}
          whileHover={{ scale: 1.03, borderColor: slide.accentColor }}
          whileTap={{ scale: 0.97 }}
        >
          EXPLORE THE COLLECTION
        </motion.button>

        <span className={styles.year}>2024</span>
      </div>

      {/* ========== SLIDE INDICATORS ========== */}
      <div className={styles.indicators}>
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={`${styles.indicator} ${i === activeSlide ? styles.indicatorActive : ""}`}
            style={
              i === activeSlide
                ? ({ "--accent": slide.accentColor } as React.CSSProperties)
                : undefined
            }
            onClick={() => {
              if (i === activeSlide) return;
              setDirection(i > activeSlide ? 1 : -1);
              setActiveSlide(i);
            }}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* ========== CORNER FRAMES ========== */}
      <div className={`${styles.corner} ${styles.cornerTL}`} />
      <div className={`${styles.corner} ${styles.cornerTR}`} />
      <div className={`${styles.corner} ${styles.cornerBL}`} />
      <div className={`${styles.corner} ${styles.cornerBR}`} />
    </div>
  );
}
