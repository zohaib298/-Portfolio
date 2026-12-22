"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import Image from "next/image";

export default function Portrait() {
  const reduced = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });
  const x = useTransform(springX, [-1, 1], [-14, 14]);
  const y = useTransform(springY, [-1, 1], [-10, 10]);

  useEffect(() => {
    if (reduced) return;
    const handleMove = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth) * 2 - 1);
      mouseY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [reduced, mouseX, mouseY]);

  return (
    <motion.div style={reduced ? undefined : { x, y }} className="group relative">
      <div className="relative overflow-hidden rounded-3xl">
        <Image
          src="/profile.jpeg"
          alt="Zohaib Mustafa"
          width={420}
          height={520}
          priority
          className="h-auto w-full object-cover"
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-accent/30 shadow-glow-md transition-shadow duration-300 group-hover:shadow-glow-lg group-hover:ring-accent/60"
      />
    </motion.div>
  );
}
