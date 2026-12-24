"use client"

import { useRef } from "react"
import Link from "next/link"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin"
import { services } from "@/lib/services"

gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin, ScrambleTextPlugin)

export default function Services() {
  const root = useRef<HTMLElement>(null)

  const { contextSafe } = useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils
          .toArray<HTMLElement>(".mx-row", root.current)
          .forEach((row) => {
            gsap
              .timeline({ scrollTrigger: { trigger: row, start: "top 88%" } })
              .from(row, {
                y: 50,
                autoAlpha: 0,
                duration: 0.7,
                ease: "power3.out",
              })
              .from(
                row.querySelector("path"),
                { drawSVG: "0%", duration: 1 },
                0.2,
              )
          })
      })
    },
    { scope: root },
  )

  // Hover: the icon redraws and the title "decodes"
  const decode = contextSafe((row: HTMLElement, title: string) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    gsap.fromTo(
      row.querySelector("path"),
      { drawSVG: "0%" },
      { drawSVG: "100%", duration: 0.7, overwrite: true },
    )
    gsap.to(row.querySelector(".mx-title"), {
      duration: 0.8,
      overwrite: true,
      scrambleText: { text: title, chars: "01<>/_", speed: 0.6 },
    })
  })

  return (
    <section
      id="services"
      ref={root}
      className="mx-auto max-w-6xl px-4 py-24 text-[#003049]"
    >
      <p className="text-sm uppercase tracking-[0.25em] text-[#F97316]">
        Services
      </p>
      <h2 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight md:text-5xl">
        Five disciplines, one tech partner.
      </h2>
      <p className="mt-4 max-w-xl text-[#003049]/70">
        Most business problems cross more than one of these, so we handle them
        together.
      </p>

      <ul className="mt-12 border-t border-[#003049]/15">
        {services.map((s, i) => (
          <li
            key={s.slug}
            className="mx-row border-b border-[#003049]/15"
          >
            <Link
              href={`/services/${s.slug}`}
              onPointerEnter={(e) => decode(e.currentTarget, s.title)}
              className="group relative isolate flex items-center gap-4 overflow-hidden px-2 py-7 transition-colors duration-300 hover:text-white focus-visible:text-white md:gap-8 md:px-6"
            >
              <span className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-[#003049] transition-transform duration-300 group-hover:scale-y-100 group-focus-visible:scale-y-100" />
              <span className="self-start font-mono text-sm text-[#F97316]">
                0{i + 1}
              </span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
                className="hidden h-10 w-10 shrink-0 sm:block"
              >
                <path d={s.icon} />
              </svg>
              <span className="min-w-0 flex-1 md:flex md:items-center md:justify-between md:gap-6">
                <h3 className="mx-title text-2xl font-semibold md:text-3xl">
                  {s.title}
                </h3>
                <span className="mt-2 block text-sm opacity-70 md:mt-0 md:max-w-xs md:text-right">
                  {s.tags.join(" · ")}
                </span>
              </span>
              <span
                aria-hidden
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-current text-xl transition-all duration-300 group-hover:rotate-45 group-hover:border-[#F97316] group-hover:bg-[#F97316]"
              >
                ↗
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
