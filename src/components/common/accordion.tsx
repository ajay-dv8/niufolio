"use client";

import type React from "react";
import { createContext, useContext, useState } from "react";

type AccordionContextType = {
  openId: string | null;
  setOpenId: (id: string | null) => void;
};

const AccordionContext = createContext<AccordionContextType | null>(null);

interface AccordionProps {
  id: string | number | any;
  lIcon?: React.ReactNode | string;
  title: string;
  rIcon?: React.ReactNode | string;
  children: React.ReactNode;
}

interface AccordionGroupProps {
  children: React.ReactNode;
  defaultOpen?: string | null;
}

export function AccordionGroup({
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

export default function Accordion({
  id,
  lIcon,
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
    <div className="bg-gray-50 rounded-sm p-4">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => context.setOpenId(isOpen ? null : id)}
        className="title-div flex w-full justify-between items-center cursor-pointer text-left bg-transparent group"
      >
        <div className="flex items-center gap-x-4 md:text-xl text-gray-700 font-semibold">
          <span className="">{lIcon}</span>
          <span className="">{title}</span>
        </div>
        <span 
          className={(isOpen ? `rotate-45 text-lg font-bold text-gray-600 transition-transform ease-out duration-700` : `text-lg font-bold text-gray-600 transition-transform ease-out duration-700`)}
        >
          {rIcon}
        </span>
      </button>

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
