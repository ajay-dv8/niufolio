import React from 'react'

export default function AboutSection() {
  return (
    <div className='w-full bg-gray-50 px-4 md:px-28 py-16 md:py-40 md:grid md:grid-cols-6 h-dvh space-y-8 md:space-y-0'>
      <div className="md:col-span-2 w-full">
        <p className="text-3xl md:text-5xl text-gray-800">We are a creative studio</p>
        <p className="text-3xl md:text-5xl text-gray-500">For brands willing to grow.</p>
      </div>

      <div className="md:col-span-2 md:text-lg text-gray-700 flex flex-col justify-end items-start gap-y-4 text-justify">
        <p className="">
          The studio works where a brand has outgrown its skin, where a new venture has to enter culture with force, or where a company has changed faster than the way it is seen. We start with what the brand has to prove before deciding how it should look. The position first, then the form that carries it.
        </p>

        <p className="">
          The result is not a style package. It is a system for how the brand sounds, looks, behaves, launches and scales: naming and language, identity and art direction, digital presence and motion, packaging and rollout. Built so it still reads the same three years later, in rooms we will never be in.
        </p>

        <button className="mt-8">More about us {'>'}</button>
      </div>

      <div className=""></div>   
    </div>
  )
}
