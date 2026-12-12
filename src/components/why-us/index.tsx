import Image from "next/image";
import MiniCard, { cardItems } from "./mini-card";

export default function WhyUs() {
  return (
    <div className="px-4 md:px-28">
      <div className="">
        <h2 className="text-3xl md:text-6xl text-gray-800">We cut through noise to create designs 
          <span className="text-gray-500 md:hidden"> that are thoughtful, timeless, and impactful.</span>
        </h2>
        <h2 className="text-3xl md:text-6xl text-gray-500 hidden md:block">that are thoughtful, timeless, and impactful.</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-10 md:py-20">
        <div className="grid grid-rows-3 bg-gray-200 rounded-sm p-2">
          <div className="row-span-2">
            <Image
              alt="image"
              src="/img/aj-hero.png"
              height={720}
              width={515}
              className="w-full h-full rounded-sm object-cover"
            />
          </div>

          <div className="text-black bg-gray-50 grid row-span-1 mt-2 rounded-sm px-3 py-1">
            a
          </div>
        </div>
        <div className="bg-gray-200 rounded-sm h-120">
          <Image
            alt="image"
            src={"/img/person.webp"}
            width={480}
            height={720}
            className="w-full h-full rounded-sm object-cover"
          />
        </div>
        <div className="flex flex-col justify-center bg-gray-200 rounded-sm h-104 md:h-120 p-2 space-y-2.5">
          {cardItems.map((item, idx) => (
            <MiniCard
              key={idx}
              icon={item.icon || "O"}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
        <div className="bg-gray-200 rounded-sm h-120">
          <Image
            alt="image"
            src={"/img/person.webp"}
            width={480}
            height={720}
            className="w-full h-full rounded-sm object-cover"
          />
        </div>
      </div>
    </div>
  );
}
