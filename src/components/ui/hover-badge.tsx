"use client";

import {
  domAnimation,
  LazyMotion,
  m,
  useMotionValue,
  useSpring,
} from "framer-motion";
import type React from "react";
import { useCallback, useRef, useState } from "react";

interface HoverBadgeProps {
  children: React.ReactNode;
  text?: string;
  className?: string;
  badgeClassName?: string;
  onClick?: () => void;
}

export default function HoverBadge({
  children,
  text = "View Project",
  className,
  badgeClassName,
  onClick,
}: HoverBadgeProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  // Smooth follow of the cursor (like data-cursor's eased ptr.x / ptr.y)
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const left = useSpring(targetX, { stiffness: 500, damping: 30 });
  const top = useSpring(targetY, { stiffness: 500, damping: 30 });

  // Base scale: 0 = hidden, 1 = visible
  const baseScale = visible ? 1 : 0;
  // Pressed scale: 0.85 = down, 1 = normal
  const pressScale = pressed ? 0.85 : 1;
  const finalScale = baseScale * pressScale;

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!wrapperRef.current) return;
      const rect = wrapperRef.current.getBoundingClientRect();
      targetX.set(e.clientX - rect.left);
      targetY.set(e.clientY - rect.top);
      setVisible(true);
    },
    [targetX.set, targetY.set],
  );

  const handlePointerLeave = useCallback(() => {
    setVisible(false);
    setPressed(false);
  }, []);

  const handlePointerDown = () => setPressed(true);
  const handlePointerUp = () => setPressed(false);

  return (
    <LazyMotion features={domAnimation}>
      <section
        ref={wrapperRef}
        aria-label="image hover badge"
        className={`relative flex items-center justify-center cursor-pointer ${className ?? ""}`}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onClick={onClick}
        onKeyUp={(e) => {
          if (e.key === "Enter" && onClick) onClick();
        }}
      >
        {children}
        <m.div
          style={{ left, top }}
          animate={{ scale: finalScale }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className={`absolute size-18 rounded-full bg-gray-200 flex items-center justify-center text-gray-700 shadow-md border border-gray-50 pointer-events-none z-10 ${badgeClassName ?? ""}`}
        >
          {text}
        </m.div>
      </section>
    </LazyMotion>
  );
}
