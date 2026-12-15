import React from 'react'
import ServiceCard from './service-card'
import { services } from '@/constants/services'

export default function ServiceSection() {
  return (
    <div className='px-0 md:px-28 py-28 md:py-40'>
      <div className="px-4 md:px-0">
        <h2 className="text-3xl md:text-5xl text-gray-800">We provide the services</h2>
        <h2 className="text-3xl md:text-5xl text-gray-500">your brand needs to grow</h2>
      </div>  

      <div className="bg-black mt-10 md:mt-20 md:rounded-lg py-10 md:py-32 px-2 md:px-12 flex flex-col gap-y-8">
        {services.map((service, idx) => (
          <ServiceCard
            key={idx}
            id={service.id}
            image={service.image}
          >
            {service.label}
          </ServiceCard>
        ))}
      </div>
    </div>
  )
}
