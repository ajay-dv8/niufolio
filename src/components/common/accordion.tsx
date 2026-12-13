import React from "react";

interface AccordionProps {
  lIcon?: React.ReactNode | string
  title: string
  rIcon?: React.ReactNode
  children: React.ReactNode
}

export default function Accordion({ lIcon, rIcon, title, children }: AccordionProps) {
  return (
    <div className="">
      <div className="title-div">
        <span className="">{lIcon}</span>
        <h3 className="text-xl text-gray-700 font-semibold">{title}</h3>
        <span className="">{rIcon}</span>
      </div>

      <div className="">
        {children}
      </div>
    </div>
  );
}
