import Image from "next/image";
import React from "react";

interface ServiceCardProps {
  id: number
  image: string;
  children: React.ReactNode;
}

export default function ServiceCard({ id, image, children }: ServiceCardProps) {
  return (
    <div className="group flex justify-between">
      <div className="w-fit flex items-center gap-x-4">
        <span className="flex w-0 items-center overflow-hidden opacity-0 transition-all duration-300 ease-out group-hover:w-14 md:group-hover:w-24 group-hover:opacity-100">
          <Image
            alt="service-image"
            width={300}
            height={180}
            src={image}
            className="rounded-sm hidden md:block"
          />
        </span>
        <span className="text-3xl md:text-6xl text-semibold">{children}</span>
      </div>

      <div className="text-gray-50/20">
        <span className="group-hover:hidden text-4xl md:text-7xl">{id}</span>
        <span className="hidden group-hover:block text-4xl md:text-7xl">+</span>
      </div>
    </div>
  );
}
