"use client";

import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface FadeInSectionProps {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  className?: string;
}

export const FadeInSection = ({
  children,
  delay = 0,
  direction = "up",
  className,
}: FadeInSectionProps) => {
  const { ref, inView } = useScrollAnimation();

  const directionOffset = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { y: 0, x: 40 },
    right: { y: 0, x: -40 },
  };

  return (
    <motion.div
      ref={ref}
      initial={{ 
        opacity: 0, 
        ...directionOffset[direction] 
      }}
      animate={
        inView
          ? { 
              opacity: 1, 
              y: 0, 
              x: 0 
            }
          : { 
              opacity: 0, 
              ...directionOffset[direction] 
            }
      }
      transition={{ 
        duration: 0.6, 
        delay, 
        ease: [0.25, 0.4, 0.25, 1] 
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
