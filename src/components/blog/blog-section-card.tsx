import Image from 'next/image'

interface cardProps {
  date: string
  title: string
  description: string
  label?: string 
}

export default function BigCard() {
  return (
    <div className="group">
      <div className='w-full p-2 bg-gray-200 rounded-lg group-hover:bg-gray-900 hover:cursor-pointer transition-colors ease-in-out duration-900'>
      <Image
        alt='blog section card'
        width={480}
        height={480}
        src={"/services/three.jpg"}
        className='w-full object-cover rounded-sm'
      />  
    </div>
    </div>
  )
}


export function SmallCard({ date, title, description }: cardProps) {
  return (
    <div className="w-full group h-fit">
      <div className='w-full p-2 rounded-lg bg-gray-200 group-hover:bg-gray-900 hover:cursor-pointer transition-colors ease-in-out duration-900 mb-2 md:mb-0'>
      <Image
        alt='blog section card'
        width={480}
        height={480}
        src={"/services/three.jpg"}
        className='w-full object-cover rounded-sm'
      />  
      </div>

      <div className="p-0 md:p-3">
        <p className="text-gray-500 text-sm">{date}</p>
        <h4 className="md:text-xl text-gray-800 mt-2">{title}</h4>
        <p className="text-sm md:text-base text-gray-600 mt-1">{description}</p>
      </div>
    </div>
    
  )
}
