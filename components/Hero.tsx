"use client"

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { Space_Grotesk } from "next/font/google"
import PixelHeadline from "./PixelHeadline"

gsap.registerPlugin(useGSAP)

const space = Space_Grotesk({ subsets: ["latin"] })
const stats = [
  ["50+", "Projects"],
  ["30+", "Clients"],
  ["5+", "Years"],
]

export default function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".mx-fade", {
          y: 24,
          autoAlpha: 0,
          duration: 0.8,
          stagger: 0.12,
          delay: 0.7,
        })
      })
    },
    { scope: root },
  )

  return (
    <section
      id="home"
      ref={root}
      className={`${space.className} relative flex min-h-svh items-center justify-center overflow-hidden px-4 pb-16 pt-28 text-center text-[#003049]`}
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(0,48,73,0.14)_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      <div
        aria-hidden
        className="absolute left-1/2 top-1/3 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-[#F97316]/20 blur-3xl"
      />

      <div className="w-full max-w-5xl">
        <PixelHeadline />
        <p className="mx-fade mt-3 text-xs uppercase tracking-[0.2em] text-[#003049]/50">
          Move through the pixels
        </p>

        <p className="mx-fade mx-auto mt-6 max-w-2xl text-base text-[#003049]/70 md:text-lg">
          Moxar Technologies delivers software development, network solutions
          and creative design to help your business thrive in the digital age.
        </p>

        <div className="mx-fade mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="#contact"
            className="rounded-xl bg-[#003049] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#F97316]"
          >
            Get Started
          </a>
          <a
            href="#services"
            className="rounded-xl border border-[#003049]/20 bg-white/60 px-6 py-3 font-semibold backdrop-blur transition-colors hover:border-[#003049]"
          >
            Our Services
          </a>
        </div>

        <dl className="mx-fade mx-auto mt-12 grid max-w-md grid-cols-3 divide-x divide-[#003049]/10">
          {stats.map(([n, label]) => (
            <div
              key={label}
              className="flex flex-col-reverse"
            >
              <dt className="text-sm text-[#003049]/60">{label}</dt>
              <dd className="text-3xl font-bold">{n}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
