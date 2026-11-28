import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface MarkProps {
  children: ReactNode;
  /** Seconds to wait before the highlighter sweeps across. */
  delay?: number;
}

/** Text with a highlighter stroke that draws itself once on load. */
export default function Mark({ children, delay = 0 }: MarkProps) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      className="mark"
      initial={{ backgroundSize: reduce ? "100% 100%" : "0% 100%" }}
      animate={{ backgroundSize: "100% 100%" }}
      transition={{ delay: reduce ? 0 : delay, duration: reduce ? 0 : 0.45, ease: "easeOut" }}
    >
      {children}
    </motion.span>
  );
}