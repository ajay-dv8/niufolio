import { APP_INFO } from "@/constants/app-info";

export default function index() {
  return (
    <div className="flex items-center justify-between w-full px-2 md:px-12 py-1 md:py-2 bg-gray-200 text-gray-900">
      <h1 className="text-lg md:text-2xl font-bold">{APP_INFO.name}</h1>

      <div className="flex gap-x-8">
        <button className="bg-gray-900 rounded-full text-gray-50 px-4">Start a project</button>
        <button className="text-2xl font-bold bg-gray-50 rounded-full px-2">+</button>
      </div>
    </div>
  )
}
