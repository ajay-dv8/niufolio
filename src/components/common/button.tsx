import { cn } from "@/lib/utils";

interface ButtonProp {
  text: string;
  icon?: React.ReactNode | any;
  className?: string;
}

export default function Button({ text, icon, className }: ButtonProp) {
  return (
    <button className={cn("bg-gray-200 text-gray-800 text-lg px-4 py-1.5 rounded-full transition-colors ease-in-out duration-700", className)}>
      <p>{text}</p> <span className="text-gray-400 font-bold">{icon}</span>
    </button>
  );
}
