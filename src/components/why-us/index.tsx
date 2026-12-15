"use client";

import Image from "next/image";
import MiniCard, { cardItems } from "../common/mini-card";
import { useState, useEffect } from "react";
import CountUp from "../ui/count-up";

const stats = [
  { label: "Projects delivered", value: 50, extention: "+" },
  { label: "Client satisfaction", value: 98, extention: "%" },
  { label: "Industry experience", value: 5, extention: "+ yrs" },
];

const whyList = [
  "Collaborative Approach",
  "Clear Communication",
  "Consistent Quality",
  "Timely Delivery",
  "Reliable Support",
];

export default function WhyUs() {
  const [year, setYear] = useState<number>(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  return (
    <div className="px-4 md:px-28 py-10 md:py-20">
      <div className="">
        <h2 className="text-3xl md:text-6xl text-gray-800">
          We cut through noise to create designs
          <span className="text-gray-500 md:hidden">
            {" "}
            that are thoughtful, timeless, and impactful.
          </span>
        </h2>
        <h2 className="text-3xl md:text-6xl text-gray-500 hidden md:block">
          that are thoughtful, timeless, and impactful.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-10 md:py-20">
        <div className="grid grid-rows-3 bg-gray-200 rounded-lg p-2">
          {/* First card */}
          <div className="row-span-2 relative">
            <Image
              alt="image"
              src="/img/des.jpg"
              height={720}
              width={515}
              className="w-full h-full rounded-sm object-cover"
            />
            <div className="absolute top-4 left-4 text-gray-100 font-bold w-40 md:w-[18rem] text-xl md:text-3xl text-shadow-2xs md:text-shadow-amber-800">
              Timeless Design for Modern Brands
            </div>
            <div className="absolute bottom-4 left-4 text-gray-200 text-xs md:text-sm">
              &copy; {year}
            </div>
            <div className="absolute bottom-4 right-4">
              <button className="bg-gray-200 text-gray-800 text-sm md:text-base px-4 py-1.5 rounded-full">
                Start Projects{" "}
                <span className="text-gray-400 font-bold">+</span>
              </button>
            </div>
          </div>

          <div className="text-gray-800 bg-gray-50 grid row-span-1 mt-2 rounded-sm px-3 py-1">
            {whyList.map((item) => (
              <li
                key={item}
                className="text-base list-none flex items-center gap-2"
              >
                <span className="font-bold text-gray-400">+</span> {item}
              </li>
            ))}
          </div>
        </div>

        {/* Second card */}
        <div className="bg-gray-200 rounded-lg h-120 relative">
          <Image
            alt="image"
            src={"/img/person.webp"}
            width={480}
            height={720}
            className="w-full h-full rounded-lg object-cover"
          />
          <h3 className="absolute top-4 left-1/2 -translate-x-1/2 text-gray-50 font-semibold text-lg md:text-xl">
            Niuaim
          </h3>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-200 text-xs md:text-sm flex flex-col items-center gap-1">
            <h3 className="text-gray-50 font-semibold text-lg md:text-2xl">
              Build with Intent
            </h3>
            <div className="text-gray-400 text-sm md:text-base font-semibold">
              No excess, No bs
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center bg-gray-200 rounded-lg h-104 md:h-120 p-2 space-y-2.5">
          {cardItems.map((item, idx) => (
            <MiniCard
              key={idx}
              icon={item.icon || "O"}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
        <div className="bg-gray-200 rounded-lg h-120 relative">
          <Image
            alt="image"
            src={"/img/wall.jpeg"}
            width={480}
            height={720}
            className="w-full h-full rounded-lg object-cover"
          />

          {/* Stat */}
          <div className="absolute inset-0 flex items-center justify-center p-8 md:p-18">
            <div className="w-full md:w-105">
              {stats.map((stat) => (
                <div key={stat.label} className="border-t border-white/40 pt-3 pb-7">
                  <p className="text-gray-700">{stat.label}</p>
                  <div className="mt-1 flex items-start justify-between">
                    <span className="text-7xl font-medium tracking-tight text-gray-700">
                      <CountUp
                        from={0}
                        to={stat.value}
                        separator=","
                        direction="up"
                        duration={1}
                        className="count-up-text"
                      />
                      <span className="">{stat.extention}</span>
                    </span>
                    <span className="pt-2 text-gray-700">•••</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
