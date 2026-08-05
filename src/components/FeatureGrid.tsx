"use client";

import { motion, useReducedMotion } from "framer-motion";

/** Large text-only feature labels that sharpen from dimmed-and-blurred on entry. */
export function FeatureGrid({ features }: { features: string[] }) {
  const reduce = useReducedMotion();
  return (
    <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {features.map((f, i) => (
        <motion.li
          key={f}
          initial={reduce ? false : { opacity: 0.2, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, delay: (i % 3) * 0.12, ease: "easeOut" }}
          className="text-xl font-semibold tracking-headline text-white sm:text-2xl"
        >
          {f}
        </motion.li>
      ))}
    </ul>
  );
}
