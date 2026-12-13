import Button from "../common/button"
import MiniCard from "../common/mini-card"

const faqs = [
  {
    id: 1,
    question: "What services do you offer?",
    answer: "We offer a range of services including web design, development, branding, and digital marketing to help businesses establish a strong online presence.",
  },
  {
    id: 2,
    question: "How long does it take to complete a project?",
    answer: "The timeline for project completion varies depending on the scope and complexity of the project. We work closely with our clients to establish realistic timelines and ensure timely delivery.",
  },
  {
    id: 3,
    question: "What is your design process?",
    answer: "Our design process involves research, ideation, prototyping, and testing. We collaborate with our clients throughout the process to ensure that the final product meets their needs and expectations.",
  },
  {
    id: 4,
    question: "Do you provide ongoing support after project completion?",
    answer: "Yes, we offer ongoing support and maintenance services to ensure that your website or application remains up-to-date and functional after launch.",
  },
  {
    id: 5,
    question: "How do you ensure the quality of your work?",
    answer: "We have a rigorous quality assurance process that includes testing, code reviews, and user feedback to ensure that our work meets the highest standards of quality and performance.",  
  },
  {
    id: 6,
    question: "What industries do you specialize in?",
    answer: "We have experience working with clients across various industries, including technology, healthcare, e-commerce, and more. Our team is adaptable and can tailor our services to meet the unique needs of each industry.",  
  },
  {
    id: 7,
    question: "How do you handle project revisions?",
    answer: "We encourage open communication with our clients and provide opportunities for feedback throughout the project. We work collaboratively to address any revisions or changes needed to ensure the final product meets expectations.",  
  },
  {
    id: 8,
    question: "What is your pricing structure?",
    answer: "Our pricing structure varies based on the scope and complexity of each project. We provide detailed proposals and quotes to ensure transparency and clarity regarding costs.",  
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

        <div className="mt-12">
          <Button 
            text="Let's talk" 
            className="font-bold px-8"
          />
        </div>
      </div>

      <div className="col-span-1 w-full py-0 md:py-20">
        <div className="w-full bg-gray-200 rounded-sm p-2 space-y-2">
          
        </div>
      </div>
      
    </div>
  )
}
