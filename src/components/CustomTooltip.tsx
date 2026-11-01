"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface CustomTooltipProps {
  children: ReactNode;
  content: ReactNode;
}

export default function CustomTooltip({
  children,
  content,
}: CustomTooltipProps) {
  const [show, setShow] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onFocus={() => setShow(true)}
      onBlur={() => setShow(false)}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setShow(false);
        }
      }}
    >
      {children}

      <AnimatePresence>
        {show && (
          <motion.div
            role="tooltip"
            initial={{
              opacity: 0,
              y: 12,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 8,
              scale: 0.95,
            }}
            transition={{
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="bg-primary pointer-events-none absolute top-full left-1/2 z-50 mt-3 hidden -translate-x-1/2 rounded-lg px-4 py-2 text-sm whitespace-nowrap text-white shadow-lg md:block"
          >
            {content}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
