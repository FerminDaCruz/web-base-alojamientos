"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
}

export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
}: RevealProps) {
  const reduce = useReducedMotion();

  const offset =
    direction === "up"
      ? 28
      : direction === "left"
        ? -28
        : direction === "right"
          ? 28
          : 0;
  const axis = direction === "up" ? "y" : "x";

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, [axis]: offset }}
      whileInView={{ opacity: 1, [axis]: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

interface RevealGroupProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}

export function RevealGroup({
  children,
  className,
  staggerDelay = 0.08,
}: RevealGroupProps) {
  const reduce = useReducedMotion();
  const items = React.Children.toArray(children);

  return (
    <>
      {items.map((child, i) => (
        <motion.div
          key={i}
          className={className}
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.65,
            delay: i * staggerDelay,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {child}
        </motion.div>
      ))}
    </>
  );
}
