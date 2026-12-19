"use client";

import { useEffect, useRef, useState } from "react";
import { APP_INFO } from "@/constants/app-info";

export default function Nav() {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    let frame = 0;

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        const delta = y - lastY.current;

        if (y > 80 && delta > 4) setHidden(true);
        else if (delta < -4 || y <= 80) setHidden(false);

        lastY.current = y;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      className={`sticky top-0 z-50 flex items-center justify-between w-full px-2 md:px-12 py-1 md:py-2 bg-gray-200 text-gray-900 transition-transform duration-300 will-change-transform ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <h1 className="text-lg md:text-2xl font-bold">{APP_INFO.name}</h1>

      <div className="flex gap-x-8">
        <button className="bg-gray-900 rounded-full text-gray-50 px-4">Start a project</button>
        <button className="text-2xl font-bold bg-gray-50 rounded-full px-2">+</button>
      </div>
    </div>
  );
}
