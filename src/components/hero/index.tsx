import { APP_INFO } from "@/constants/app-info"
import Image from "next/image"
import { SocialProof } from "./social-proof"

export default function index() {
  return (
    <div className="w-full md:px-12">
      <div className="h-[40dvh] flex flex-col md:flex-row md:items-end justify-end md:justify-between px-3 md:px-0">
        <h1 className="text-7xl md:text-[12rem] font-semibold text-gray-900 uppercase">{APP_INFO.name}</h1>

        <div className="text-gray-500 md:text-[1.3rem] mb-8 md:text-right">
          <p className="">We are dedicated to crafting modern</p>
          <p className="">brand identities and refined web experiences.</p>
        </div>
      </div>
      {/* <div className="">
        <SocialProof />
      </div> */}

      <div className="">
        <Image 
          alt="hero-banner"
          width="1080"
          height="720"
          loading="eager"
          src="/img/aj-hero-glass.png"
          className="w-full rounded-sm h-dvh object-cover"
        />
      </div>
    </div>
  )
}
