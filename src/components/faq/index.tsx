import Accordion, { AccordionGroup } from "../common/accordion";
import Button from "../common/button";

const faqs = [
  {
    id: "faq-1",
    question: "What services do you offer?",
    answer: "We offer a range of services including web design, development, branding, and digital marketing to help businesses establish a strong online presence.",
  },
  {
    id: "faq-2",
    question: "How long does it take to complete a project?",
    answer: "The timeline for project completion varies depending on the scope and complexity of the project. We work closely with our clients to establish realistic timelines and ensure timely delivery.",
  },
  {
    id: "faq-3",
    question: "What is your design process?",
    answer: "Our design process involves research, ideation, prototyping, and testing. We collaborate with our clients throughout the process to ensure that the final product meets their needs and expectations.",
  },
  {
    id: "faq-4",
    question: "Do you provide ongoing support after project completion?",
    answer: "Yes, we offer ongoing support and maintenance services to ensure that your website or application remains up-to-date and functional after launch.",
  },
  {
    id: "faq-5",
    question: "How do you ensure the quality of your work?",
    answer: "We have a rigorous quality assurance process that includes testing, code reviews, and user feedback to ensure that our work meets the highest standards of quality.",  
  },
  {
    id: "faq-6",
    question: "What industries do you specialize in?",
    answer: "We have experience working with clients across various industries, including technology, healthcare, e-commerce, and more. Our team is adaptable and can tailor our services to meet the unique needs of each industry.",  
  },
  {
    id: "faq-7",
    question: "How do you handle project revisions?",
    answer: "We encourage open communication with our clients and provide opportunities for feedback throughout the project. We work collaboratively to address any revisions or changes needed to ensure the final product meets expectations.",  
  },
  {
    id: "faq-8",
    question: "What is your pricing structure?",
    answer: "Our pricing structure varies based on the scope and complexity of each project. We provide detailed proposals and quotes to ensure transparency and clarity regarding costs.",  
  }
];

export default function index() {
  return (
    <div className="w-full px-4 md:px-52 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 py-10 md:py-20">
      <div className="col-span-1">
        <h2 className="text-3xl md:text-6xl text-gray-800">
          <span className="">Answers to common questions</span>
        </h2>

        <div className="mt-12 hidden md:block">
          <Button 
            text="Contact us" 
            className="font-bold px-8"
          />
        </div>
      </div>

      <div className="col-span-1 w-full py-0 md:py-20">
        <div className="w-full bg-gray-200 rounded-lg p-2 space-y-2">
          <AccordionGroup>
            {faqs.map((faq) => (
              <Accordion
                key={faq.id}
                id={faq.id}
                lIcon={faq.id.split("-")[1]}
                title={faq.question}
                rIcon={"+"}
              >
                <p className="text-sm md:text-base text-gray-500">{faq.answer}</p>
              </Accordion>
            ))}
          </AccordionGroup>
        </div>
      </div>

        <div className="flex justify-center mt-4 md:hidden">
          <Button 
            text="Contact us" 
            className="font-bold px-8"
          />
        </div>
    </div>
  );
}
