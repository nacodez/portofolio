"use client";

import { useInView } from "../../hooks/useInView";

/** A page section that fades in the first time it scrolls into view. */
export default function Section({ id, className = "", children }) {
  const [inView, ref] = useInView();
  return (
    <section
      id={id}
      ref={ref}
      className={`transition-all duration-1000 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"} ${className}`}
    >
      {children}
    </section>
  );
}
