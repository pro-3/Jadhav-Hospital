"use client";

import { motion, useReducedMotion, Variants } from "framer-motion";
import { ReactNode } from "react";

export default function Reveal({
  children,
  delay = 0,
  y = 12,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "span";
}) {
  const shouldReduce = useReducedMotion();

  const variants: Variants = {
    hidden: { opacity: 0, y: shouldReduce ? 0 : y },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduce ? 0.01 : 0.32,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const Comp = motion[as];

  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-48px" }}
      variants={variants}
    >
      {children}
    </Comp>
  );
}
