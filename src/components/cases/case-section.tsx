"use client";

import React, { useRef } from "react";
import CaseCard from "./case-card";
import { projects } from "@/constants/projects";
import { ArrowLeftIcon } from "@/components/ui/icons/arrow-left";
import { ArrowRightIcon } from "@/components/ui/icons/arrow-right";

export default function CaseSection() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;

    const [first, second] = Array.from(el.children);
    const step = second
      ? second.getBoundingClientRect().left - first.getBoundingClientRect().left
      : el.clientWidth * 0.85;

    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <div className="flex flex-col gap-y-12 md:gap-y-20">
      <div className="px-4 md:px-28 flex md:justify-between md:items-end">
        <div className="">
          <h2 className="text-3xl md:text-5xl text-gray-800">
            We connect strategy, design and development to
            <span className="text-3xl md:text-5xl text-gray-500 md:hidden">
              {" "}
              create a digital presence with character
            </span>
          </h2>
          <h2 className="text-3xl md:text-5xl text-gray-500 hidden md:block">
            create a digital presence with character
          </h2>
        </div>

        <div className="hidden md:block">
          <button className="bg-gray-200 text-gray-800 text-lg px-4 py-1.5 rounded-full">
            View all projects <span className="text-gray-400 font-bold">+</span>
          </button>
        </div>
      </div>

      {/* Mobile: drag + snap carousel */}
      <div className="md:hidden">
        <div
          ref={scrollerRef}
          className="flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-smooth px-[7.5vw] scrollbar-none [&::-webkit-scrollbar]:hidden"
        >
          {projects.map((project) => (
            <div key={project.id} className="w-[85vw] shrink-0 snap-center">
              <CaseCard
                name={project.name}
                caseImage={project.image}
                caseType={project.type}
                caseYear={project.year}
              />
            </div>
          ))}
        </div>

        <div className="flex justify-between mt-6 px-4">
          <div className="w-full flex md:hidden">
            <button className="flex bg-gray-200 text-gray-800 text-lg px-4 py-1.5 rounded-full space-x-2">
              <p>View all projects</p>{" "}
              <span className="text-gray-400 font-bold">+</span>
            </button>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              aria-label="Previous project"
              onClick={() => scrollByCard(-1)}
              className="w-11 h-11 rounded-full bg-gray-200 text-gray-800 flex items-center justify-center"
            >
              <ArrowLeftIcon size={20} />
            </button>
            <button
              type="button"
              aria-label="Next project"
              onClick={() => scrollByCard(1)}
              className="w-11 h-11 rounded-full bg-gray-200 text-gray-800 flex items-center justify-center"
            >
              <ArrowRightIcon size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop: grid */}
      <div className="hidden md:grid px-32 grid-cols-2 gap-4">
        {projects.map((project) => (
          <CaseCard
            key={project.id}
            name={project.name}
            caseImage={project.image}
            caseType={project.type}
            caseYear={project.year}
          />
        ))}
      </div>
    </div>
  );
}
