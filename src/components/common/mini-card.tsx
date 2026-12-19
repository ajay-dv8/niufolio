import { cn } from "@/lib/utils";
import React from "react";

interface MiniCardProps {
  id?: number;
  icon?: React.ReactNode;
  title: string;
  description: string;
  className?: string;
}

export const cardItems = [
  {
    id: 1,
    icon: "",
    title: "Streamlined Process",
    description:
      "Our focused, step-by-step approach saves time and keeps projects moving smoothly.",
  },
  {
    id: 2,
    icon: "",
    title: "Scalable Design",
    description:
      "We create systems that grow with your brand and stay effective over time",
  },
  {
    id: 3,
    icon: "",
    title: "24/7 Dedicated Support",
    description:
      "We're always here when you need us, ready to answer questions, provide updates.",
  },
];

export default function MiniCard({
  id,
  icon,
  title,
  description,
  className,
}: MiniCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col justify-between p-2 md:p-4 bg-gray-50 rounded-sm h-full",
        className,
      )}
    >
      {/* <div className="flex flex-col"> */}
        <span className="text-gray-700">{icon}</span>
        <div className="flex justify-between items-center ">
          <h4 className="text-xl font-semibold text-gray-800">{title}</h4>
          <p className="text-gray-300 text-sm md:text-base font-bold">{id}</p>
        </div>
        <p className="text-gray-600 text-sm md:text-base max-w-148">{description}</p>
      {/* </div> */}
    </div>
  );
}
