"use client";

import type React from "react";
import { createContext, useContext, useState } from "react";
import Image from "next/image";
import HoverBadge from "../ui/hover-badge";

type AccordionContextType = {
  openId: string | null;
  setOpenId: (id: string | null) => void;
};

const AccordionContext = createContext<AccordionContextType | null>(null);

interface AccordionProps {
  id: string | number | any;
  image: string;
  title: string;
  rIcon?: React.ReactNode | string;
  children: React.ReactNode;
}

interface AccordionGroupProps {
  children: React.ReactNode;
  defaultOpen?: string | null;
}

export function ServiceGroup({
  children,
  defaultOpen = null,
}: AccordionGroupProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpen);
  return (
    <AccordionContext.Provider value={{ openId, setOpenId }}>
      {children}
    </AccordionContext.Provider>
  );
}

export default function ServiceCard({
  id,
  image,
  title,
  rIcon,
  children,
}: AccordionProps) {
  const context = useContext(AccordionContext);
  if (!context) {
    console.error("Accordion must be used within an AccordionGroup");
    return null;
  }

  const isOpen = context.openId === id;

  return (
    <div className="">
      <HoverBadge text={isOpen ? "Close" : "Open"}>
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => context.setOpenId(isOpen ? null : id)}
        className="title-div flex w-full justify-between items-center cursor-pointer text-left bg-transparent group"
      >
       <div className="w-fit flex items-center gap-x-4">
         <span className="flex w-0 items-center overflow-hidden opacity-0 transition-all duration-300 ease-out group-hover:w-0 md:group-hover:w-24 group-hover:opacity-100">
           
              <Image
                alt="service-image"
                width={300}
                height={180}
                src={image}
                className="rounded-sm hidden md:block"
              />
           
         </span>
         <span className="text-3xl md:text-6xl text-semibold">{title}</span>
       </div>

        <div className="text-gray-50/20">
          <span className="group-hover:hidden text-4xl md:text-7xl">{id}</span>
          <span className="hidden group-hover:block text-4xl md:text-7xl">+</span>
        </div>
      </button>
      </HoverBadge>

      <div
        data-open={isOpen}
        inert={!isOpen}
        className="grid grid-rows-[0fr] overflow-hidden opacity-0 transition-[grid-template-rows,opacity] duration-600 ease-out data-[open=true]:grid-rows-[1fr] data-[open=true]:opacity-100"
      >
        <div className="min-h-0 overflow-hidden">
          <div className="text-gray-500 pt-2">{children}</div>
        </div>
      </div>
    </div>
  );
}
