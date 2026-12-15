import React from "react";
import BigCard, { SmallCard } from "./blog-section-card";
import { blogs } from "./blog";

export default function BlogSection() {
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

      <div className="grid grid-cols-1 md:grid-cols-4 gap-y-2 md:space-x-4">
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
      <div className="md:hidden full flex justify-center">
          <button className="flex gap-4 bg-gray-200 text-gray-800 text-lg px-8 py-1.5 rounded-full">
            <p>View all articles</p> <span className="text-gray-400 font-bold">+</span>
          </button>
        </div>
    </div>
  );
}
