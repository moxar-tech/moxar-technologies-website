"use client"

import { useRef } from "react"
import Link from "next/link"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { projects } from "@/lib/projects"

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function FeaturedWork() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils
          .toArray<HTMLElement>(".mx-shot", root.current)
          .forEach((shot) => {
            // Each image "boots up" with a top-to-bottom wipe
            gsap.fromTo(
              shot,
              { clipPath: "inset(0 0 100% 0)" },
              {
                clipPath: "inset(0 0 0% 0)",
                duration: 1,
                ease: "power3.inOut",
                scrollTrigger: {
                  trigger: shot.parentElement,
                  start: "top 85%",
                },
              },
            )
          })
      })
    },
    { scope: root },
  )

  return (
    <section
      id="portfolio"
      ref={root}
      className="mx-auto max-w-6xl px-4 py-24 text-[#003049]"
    >
      <p className="font-mono text-sm text-[#F97316]">&gt; ./projects</p>
      <h2 className="mt-2 text-5xl font-bold uppercase leading-none tracking-tighter md:text-8xl">
        Featured <span className="text-[#F97316]">Work</span>
      </h2>

      <ul className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2">
        {projects.map((p, i) => (
          <li
            key={p.slug}
            className={i === 0 ? "md:col-span-2" : ""}
          >
            <Link
              href={`/work/${p.slug}`}
              className="group block"
              // Card tilts toward the mouse
              onPointerMove={(e) => {
                if (
                  e.pointerType !== "mouse" ||
                  window.matchMedia("(prefers-reduced-motion: reduce)").matches
                )
                  return
                const r = e.currentTarget.getBoundingClientRect()
                gsap.to(e.currentTarget, {
                  rotateY: ((e.clientX - r.left) / r.width - 0.5) * 6,
                  rotateX: (0.5 - (e.clientY - r.top) / r.height) * 6,
                  transformPerspective: 900,
                  duration: 0.4,
                })
              }}
              onPointerLeave={(e) =>
                gsap.to(e.currentTarget, {
                  rotateX: 0,
                  rotateY: 0,
                  duration: 0.6,
                })
              }
            >
              <div className="overflow-hidden rounded-2xl border border-[#003049]/15 bg-[#003049]">
                <div className="flex items-center gap-1.5 px-4 py-2.5 font-mono text-xs text-white/60">
                  <span className="h-2 w-2 rounded-full bg-[#F97316]" />
                  <span className="h-2 w-2 rounded-full bg-white/30" />
                  <span className="ml-2 truncate">moxar/{p.slug}</span>
                </div>
                <div
                  className={`relative overflow-hidden ${i === 0 ? "aspect-[4/3] md:aspect-[21/9]" : "aspect-[4/3]"} bg-[radial-gradient(rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:18px_18px]`}
                >
                  <div className="mx-shot absolute inset-0">
                    <div
                      role="img"
                      aria-label={p.title}
                      style={{ backgroundImage: `url(/work/${p.slug}.jpg)` }}
                      className="h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  {/* Scan line on hover */}
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-0.5 bg-[#F97316] opacity-0 shadow-[0_0_16px_3px_#F97316] transition-all duration-1000 group-hover:top-full group-hover:opacity-100 motion-reduce:hidden"
                  />
                </div>
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-[#003049]/55">
                    {p.type}
                  </p>
                  <h3 className="mt-1 text-2xl font-semibold">{p.title}</h3>
                </div>
                <span
                  aria-hidden
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-current transition-all group-hover:rotate-45 group-hover:border-[#F97316] group-hover:bg-[#F97316] group-hover:text-white"
                >
                  ↗
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
