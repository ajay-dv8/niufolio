import React from 'react'
import CaseCard from './case-card'
import { projects } from '@/constants/projects'

export default function CaseSection() {
  return (
    <div className='flex flex-col gap-y-12 md:gap-y-20'>
      <div className="px-4 md:px-28 flex md:justify-between md:items-end">
        <div className="">
          <h2 className="text-3xl md:text-5xl text-gray-800">
            We connect strategy, design and development to 
            <span className="text-3xl md:text-5xl text-gray-500 md:hidden"> create a digital presence with character</span>
          </h2>
          <h2 className="text-3xl md:text-5xl text-gray-500 hidden md:block">create a digital presence with character</h2>
        </div>

        <div className="hidden md:block">
          <button className='bg-gray-200 text-gray-800 text-lg px-4 py-1.5 rounded-full'>
            View all projects <span className="text-gray-400 font-bold">+</span>
          </button>
        </div>
      </div>

      <div className="px-4 md:px-32 grid grid-cols-2 gap-2 md:gap-4">
        {projects.map((project, idx) => (
          <CaseCard 
            key={idx}
            name={project.name}
            caseImage={project.image}
            caseType={project.type}
            caseYear={project.year}
          />
        ))}
      </div>

      <div className="w-full flex justify-center md:hidden">
          <button className='flex bg-gray-200 text-gray-800 text-lg px-8 py-1.5 rounded-full space-x-4'>
            <p>View all projects</p> <span className="text-gray-400 font-bold">+</span>
          </button>
        </div>
    </div>
  )
}
