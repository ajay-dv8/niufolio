import React from "react"

interface MiniCardProps {
  icon?: React.ReactNode
  title: string
  description: string
}

export const cardItems = [
  {
    id: 1,
    icon: "",
    title: "Streamlined Process",
    description: "Our focused, step-by-step approach saves time and keeps projects moving smoothly."
  },
  {
    id: 2,
    icon: "",
    title: "Scalable Design",
    description: "We create systems that grow with your brand and stay effective over time"
  },
  {
    id: 3,
    icon: "",
    title: "24/7 Dedicated Support",
    description: "We're always here when you need us, ready to answer questions, provide updates."
  }
]

export default function MiniCard({ icon, title, description }: MiniCardProps) {
  return (
    <div className='flex flex-col justify-between p-4 bg-gray-50 rounded-sm h-full'>
      <span className="text-gray-700">
        {icon}
      </span>
      <h4 className="text-xl font-semibold text-gray-800">{title}</h4>
      <p className="text-gray-600 text-sm md:text-base">
        {description}
      </p>
    </div>
  )
}
