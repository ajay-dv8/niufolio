"use client";

import { useState } from "react";
import HoverBadge from "../ui/hover-badge";
import { testimonials } from "./testimonial-list";

export default function Testimonial() {
  const [index, setIndex] = useState(0);
  const testimonial = testimonials[index];

  const next = () => setIndex((i) => (i + 1) % testimonials.length);

  return (
    <div className="px-4 md:px-28 py-10 md:py-20 space-y-10 md:space-y-20">
      <div className="md:col-span-2 w-full">
        <p className="text-3xl md:text-5xl text-gray-800">
          Don't take our word for it,
        </p>
        <p className="text-3xl md:text-5xl text-gray-500">
          See what our clients are saying.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-0 md:px-32">
        {/* Rating */}
        <div className="bg-gray-200 aspect-square rounded-sm col-span-1 flex flex-col justify-center items-center">
          <h2 className="text-7xl font-bold text-gray-800">4.9</h2>
          <span className="text-amber-500 text-7xl">*****</span>
          <p className="text-gray-500 md:text-lg">100+ reviews</p>
        </div>

        {/* Testimonials */}
        <HoverBadge text="Next" onClick={next}>
          <div className="bg-gray-200 rounded-sm col-span-1 p-8 flex flex-col justify-between aspect-square">
            <div className=" space-y-8 md:space-y-12">
              <div className="flex gap-1">
                {testimonials.map((t, i) => (
                  <div
                    key={t.name}
                    className={`size-2 rounded-full ${i === index ? "bg-amber-500" : "bg-amber-500/70"}`}
                  ></div>
                ))}
              </div>

              <p className="text-gray-500 md:text-lg transition-all duration-800 ease-in-out">
                "{testimonial.testimonial}"
              </p>
            </div>

            <div className="">
              <p className="text-gray-800">{testimonial.name}</p>
              <p className="text-sm text-gray-500">{testimonial.title}</p>
            </div>
          </div>
        </HoverBadge>

        <div className="bg-gray-200 rounded-sm col-span-1 aspect-square p-8">
          <div className="flex flex-col items-center gap-y-8">
            <h4 className="text-xl font-bold text-gray-500 text-center">
              NOMINATED FOR
            </h4>
            <h3 className="text-amber-500 text-2xl md:text-3xl font-black w-62 md:w-xs text-center">
              SOFTWARE AGENCY OF THE YEAR
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
}
