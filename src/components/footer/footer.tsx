"use client";

import { APP_INFO } from "@/constants/app-info";
import { CinematicFooter } from "./motion-footer";
import Newsletter from "../contact/newsletter";

const navList = [
  {
    label: "Home",
    link: "",
  },
  {
    label: "About",
    link: "",
  },
  {
    label: "Project",
    link: "",
  },
  {
    label: "Services",
    link: "",
  },
  {
    label: "Blog",
    link: "",
  },
  {
    label: "Contact",
    link: "",
  },
];

const socials = [
    {
    label: "LinkedIn",
    link: "",
  },
  {
    label: "Twitter/X",
    link: "",
  },
  {
    label: "Instagram",
    link: "",
  },
]

export default function Footer() {
  return (
    <div className="relative w-full bg-background min-h-screen font-sans selection:bg-white/20 overflow-x-hidden">
      {/* 
        MAIN CONTENT AREA 
        We use a high z-index and minimum height to allow the user 
        to scroll down and reveal the footer securely underneath.
      */}
      {/* <main className="relative z-10 w-full min-h-[120vh] bg-background flex flex-col items-center justify-center text-white border-b border-white/10 shadow-m] rounded-b-3xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_center,rgba(255,255,255,0.03)_0%,transparent_60%)] pointer-events-none" />
        
        <h1 className="text-4xl md:text-5xl font-light tracking-[0.2em] text-neutral-400 mb-8 uppercase text-center px-4">
          Scroll down to reveal
        </h1>
        
        <div className="w-[1px] h-32 bg-gradient-to-b from-neutral-400 to-transparent" />
      </main> */}

      {/* The Cinematic Footer is injected here */}
      <CinematicFooter appName={APP_INFO.name}>
        <div className="pt-28 md:pt-48 px-4 md:px-40 h-full flex flex-col justify-end items-between">
          <div className="flex flex-col md:flex-row  justify-between">
            <div className="">
              <h3 className="text-xl md:*:text-3xl font-bold">
                Software doesn't need to be complicated
              </h3>
              <p className="md:text-lg max-w-[32rem] mt-2 md:mt-4 text-gray-300">
                Whether you’re building a brand, designing a product, or simply
                want to explore an idea, we’d love to hear from you.
              </p>
            </div>

            <div className="">
              <Newsletter />
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-between items-end mt-10 md:mt-48">
            <ul className="">
              {navList.map((list, idx) => (
                  <li key={idx} className="">{list.label}</li>
              ))}
            </ul>

            <ul className="hidden md:block">
              {socials.map((social, idx) => (
                  <li key={idx} className="">{social.label}</li>
              ))}
            </ul>

            <ul className="hidden md:block">
              <li className="">Trems</li>
              <li className="">Privacy Policy</li>
              <li className="">404</li>
            </ul>

            <ul className="">
              <li className="">Location</li>
              <li className="">+233 50 647 0919</li>
            </ul>
          </div>
        </div>
      </CinematicFooter>
    </div>
  );
}
