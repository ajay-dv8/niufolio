import ServiceCard, { ServiceGroup } from "./service-card";
import { services } from "@/constants/services";

export default function ServiceSection() {
  return (
    <div className="px-0 md:px-28 py-28 md:py-40">
      <div className="px-4 md:px-0">
        <h2 className="text-3xl md:text-5xl text-gray-800">
          We provide the services
        </h2>
        <h2 className="text-3xl md:text-5xl text-gray-500">
          your brand needs to grow
        </h2>
      </div>

      <div className="bg-black mt-10 md:mt-20 md:rounded-lg py-10 md:py-32 px-2 md:px-12 flex flex-col gap-y-8">
        <ServiceGroup>
          {services.map((service, idx) => (
            <ServiceCard
              key={idx}
              id={service.id}
              title={service.label}
              image={service.image}
            >
              <div className="md:mr-16 md:ml-28 flex flex-col md:flex-row md:justify-between md:mt-8 mx-4 md:mx-0">
                <p className="text-gray-400 md:text-lg md:font-semibold md:w-lg">{service.description}</p>

                <div className="flex gap-2 md:gap-4 flex-wrap justify-start md:justify-end md:w-md mt-4 md:mt-0.5">
                  {service.tags.map((tag, idx) => (
                  <div 
                    key={idx} 
                    className="bg-gray-200 flex h-fit justify-center items-center px-2 md:px-3 rounded-full text-gray-700 text-sm md:text-base"
                  >
                    {tag}
                  </div>
                ))}
                </div>
              </div>
            </ServiceCard>
          ))}
        </ServiceGroup>
      </div>
    </div>
  );
}
