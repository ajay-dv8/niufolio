"use client";

import type React from "react";
import { useCallback, useRef, useState } from "react";

interface HoverBadgeProps {
  children: React.ReactNode;
  text?: string;
  className?: string;
  badgeClassName?: string;
}

export default function HoverBadge({
  children,
  text = "View Project",
  className,
  badgeClassName,
}: HoverBadgeProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    setVisible(true);
  }, []);

  const handleMouseLeave = useCallback(() => setVisible(false), []);

  return (
    <section
      ref={wrapperRef}
      aria-label="image hover badge"
      className={`relative flex items-center justify-center ${className ?? ""}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
      {visible && (
        <div
          style={{ left: position.x, top: position.y }}
          className={`absolute p-2 text-center font-semibold -translate-x-1/14 -translate-y-1/10 size-20 rounded-full bg-gray-200 flex items-center justify-center text-gray-700 shadow-sm pointer-events-none transition-opacity duration-500 ${badgeClassName ?? ""}`}
        >
          {text}
        </div>
      )}
    </section>
  );
}
