"use client";

import React, { useRef } from "react";
import BigCard, { SmallCard } from "./blog-section-card";
import { blogs } from "./blog";
import { ArrowLeftIcon } from "@/components/ui/icons/arrow-left";
import { ArrowRightIcon } from "@/components/ui/icons/arrow-right";

export default function BlogSection() {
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
    <div className="px-4 md:px-28 py-10 md:py-20 space-y-10 md:space-y-20">
      <div className="flex justify-between items-end">
        <div className="space-y-2 md:space-y-4">
          <h2 className="text-3xl md:text-5xl text-gray-800">
            Latest insight from our blog
          </h2>
          <p className="md:text-lg text-gray-500 w-sm">
            Thoughts, ideas, and perspectives on design, simplicity, and
            creative process.
          </p>
        </div>

        <div className=" hidden md:block">
          <button className="bg-gray-200 text-gray-800 text-lg px-4 py-1.5 rounded-full">
            View all articles <span className="text-gray-400 font-bold">+</span>
          </button>
        </div>
      </div>

      {/* Mobile: drag + snap carousel */}
      <div className="md:hidden">
        <div
          ref={scrollerRef}
          className="flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-smooth px-[7.5vw] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="w-[85vw] shrink-0 snap-center">
            <BigCard />
          </div>
          {blogs.map((blog) => (
            <div key={blog.id} className="w-[85vw] shrink-0 snap-center">
              <SmallCard
                title={blog.title}
                date={blog.date}
                description={blog.description}
              />
            </div>
          ))}
        </div>

        <div className="flex justify-between gap-3 mt-4 items-center">
          <div className="md:hidden full flex justify-center">
            <button className="flex gap-4 bg-gray-200 text-gray-800 text-lg px-4 py-1.5 rounded-full">
              <p>View all articles</p>{" "}
              <span className="text-gray-400 font-bold">+</span>
            </button>
          </div>
          <div className="flex gap-2  mt-4 ">
            <button
              type="button"
              aria-label="Previous article"
              onClick={() => scrollByCard(-1)}
              className="w-11 h-11 rounded-full bg-gray-200 text-gray-800 flex items-center justify-center"
            >
              <ArrowLeftIcon size={20} />
            </button>
            <button
              type="button"
              aria-label="Next article"
              onClick={() => scrollByCard(1)}
              className="w-11 h-11 rounded-full bg-gray-200 text-gray-800 flex items-center justify-center"
            >
              <ArrowRightIcon size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop: grid */}
      <div className="hidden md:grid grid-cols-4 gap-y-2 space-x-4">
        <div className="col-span-2">
          <BigCard />
        </div>

        <div className="col-span-2 flex gap-x-2">
          {blogs.map((blog, idx) => (
            <SmallCard
              key={idx}
              title={blog.title}
              date={blog.date}
              description={blog.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
