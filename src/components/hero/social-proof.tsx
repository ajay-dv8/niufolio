import { cn } from "@/lib/utils"
import { Marquee } from "../ui/marquee"
import Image from "next/image"

const reviews = [
  {
    id: 1,
    name: "",
    img: "/logos/nime.png",
  },
  {
    id: 2,
    name: "Tossmi",
    img: "/logos/tossmi.png",
  },
  {
    id: 3,
    name: "",
    img: "/logos/symliq.webp",
  },
  {
    id: 4,
    name: "Ziyarn",
    img: "/logos/ziyarn.png",
  },
  {
    id: 5,
    name: "",
    img: "/logos/fLogo.png",
  },
   {
    id: 6,
    name: "",
    img: "/logos/up.jpg",
  },
]

// const firstRow = reviews.slice(0, reviews.length / 2)
const firstRow = reviews
// const secondRow = reviews.slice(reviews.length / 2)

const ReviewCard = ({
  img,
  name,
}: {
  img: string
  name?: string
}) => {
  return (
    <figure
      className={cn(
        "relative h-full w-52 cursor-pointer overflow-hidden rounded-xl border p-4",
        // light styles
        "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
        // dark styles
        "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]"
      )}
    >
      <div className="flex flex-row items-center justify-center gap-2 p-3 rounded-sm">
        <Image src={img} alt={'social-proof'} width={52} height={32} className="h-8 w-auto grayscale" />
        <h3 className="text-2xl font-black text-gray-400 uppercase">{name}</h3>
      </div>
    </figure>
  )
}

export function SocialProof() {
  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
      <Marquee pauseOnHover className="[--duration:20s]">
        {firstRow.map((review) => (
          <ReviewCard key={review.id} {...review} />
        ))}
      </Marquee>
      <div className="from-gray-50 pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-linear-to-r"></div>
      <div className="from-gray-50 pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-linear-to-l"></div>
    </div>
  )
}
