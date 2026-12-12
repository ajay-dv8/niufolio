import Image from "next/image";

interface CaseCardProps {
  name: string;
  caseType: string;
  caseYear: number;
  caseImage: string;
}

export default function CaseCard({ name, caseType, caseYear, caseImage }: CaseCardProps) {
  return (
    <div className="group">
      <div className="group-hover:bg-gray-900 rounded-sm bg-gray-200 p-2 hover:cursor-pointer transition-colors ease-in-out duration-500">
        <Image
          alt="project-image"
          src={caseImage}
          width={520}
          height={520}
          loading="eager"
          className="w-full object-cover rounded-sm group"
        />

        <div className="mt-2 md:mt-4 px-1 md:px-4">
          <div className="flex justify-between items-end">
            <h5 className="text-xl font-semibold text-gray-800 group-hover:text-gray-50 transition-colors ease-in-out duration-700">{name}</h5>
            <span className="text-sm text-gray-600 group-hover:text-gray-400 transition-colors ease-in-out duration-700">{caseYear}</span>
          </div>
            <p className="text-sm md:text-base text-gray-500 group-hover:text-gray-400 transition-colors ease-in-out duration-700">{caseType}</p>
        </div>
      </div>
    </div>
  );
}
