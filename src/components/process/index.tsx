import Button from "../common/button"
import MiniCard from "../common/mini-card"

const processes = [
  {
    id: 1,
    title: "Discovery",
    description: "We begin by listening, gaining a deep understanding of your goals, audience, and challenges through research and conversation."
  },
  {
    id: 2,
    title: "Design",
    description: "We explore, refine, and iterate with intention, always rooted in purpose and simplicity to create a visual roadmap for your project."
  },
  {
    id: 3,
    title: "Development",
    description: "Ideas take shape through the thoughtful design, We ensure that the final product is not only visually appealing but also functional and efficient."
  },
  {
    id: 4,
    title: "Testing and Launch",
    description: "We rigorously test and refine the product, ensuring it meets the highest standards of quality and performance before launching it to the world."
  },
  {
    id: 5,
    title: "Support",
    description: "We provide ongoing support and maintenance to ensure your project continues to thrive."
  }
]

export default function index() {
  return (
    <div className="w-full px-4 md:px-52 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 py-10 md:py-20">
      <div className="col-span-1">
        <h2 className="text-3xl md:text-6xl text-gray-800">
          <span className="">Our process ensures every project is executed with</span>
          <span className="text-gray-500"> precision and creativity.</span>
        </h2>

        <div className="mt-6 md:mt-12 hidden md:block">
          <Button 
            text="Let's talk" 
            className="font-bold px-8"
          />
        </div>
      </div>

      <div className="col-span-1 w-full py-0 md:py-20">
        <div className="w-full bg-gray-200 rounded-lg p-2 space-y-2">
          {processes.map((process) => (
            <MiniCard
              key={process.id}
              id={process.id}
              title={process.title}
              description={process.description}
              className="space-y-2 md:space-y-3 space-x-6 px-2 md:px-6"
            />
          ))}
        </div>
      </div>
       <div className="w-full flex justify-center mt-2 md:mt-12 md:hidden">
          <Button 
            text="Let's talk" 
            className="font-bold px-8"
          />
        </div>
      
    </div>
  )
}
