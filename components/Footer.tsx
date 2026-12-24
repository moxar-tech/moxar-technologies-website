"use client"

import { useRef, useSyncExternalStore } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Mail, Phone, MapPin } from "lucide-react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"
import { services } from "@/lib/services"

gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin)

// Paste your profile links into href
const socials = [
  {
    label: "LinkedIn",
    href: "",
    icon: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 2a2 2 0 100 4 2 2 0 000-4z",
  },
  {
    label: "X",
    href: "",
    icon: "M4 4l11.7 16H20L8.3 4zM4 20l6.8-7M20 4l-6.8 7",
  },
  {
    label: "GitHub",
    href: "",
    icon: "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 00-.9-2.6c3.1-.3 6.4-1.5 6.4-7A5.4 5.4 0 0020 4.8 5.1 5.1 0 0019.9 1S18.7.6 16 2.5a13.4 13.4 0 00-7 0C6.3.6 5.1 1 5.1 1A5.1 5.1 0 005 4.8a5.4 5.4 0 00-1.5 3.7c0 5.5 3.3 6.7 6.4 7a3.4 3.4 0 00-.9 2.6V22",
  },
  {
    label: "Dribbble",
    href: "",
    icon: "M12 2a10 10 0 100 20 10 10 0 000-20zM8.6 2.8c4 5 6.5 10.5 7.4 18M19.1 5.1C15 9.5 9 11 2.1 10.8M21.8 13c-6.5-1.3-12 1-16.2 6",
  },
]

const TRACE =
  "M0 20H180L210 50H400L430 20H560L590 60H760L790 30H980L1010 55H1200"
const NODES = [
  [180, 20],
  [210, 50],
  [400, 50],
  [430, 20],
  [560, 20],
  [590, 60],
  [760, 60],
  [790, 30],
  [980, 30],
  [1010, 55],
]

const pages = ["home", "services", "about", "portfolio", "contact"]

const tick = (onChange: () => void) => {
  const id = setInterval(onChange, 15000)
  return () => clearInterval(id)
}
const hoimaTime = () =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Kampala",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date())

const link = "text-white/70 transition-colors hover:text-[#F97316]"
const heading =
  "mb-4 font-mono text-xs uppercase tracking-[0.2em] text-[#F97316]"

export default function Footer() {
  const root = useRef<HTMLElement>(null)
  const pathname = usePathname()
  const onHome = pathname === "/"
  const time = useSyncExternalStore(tick, hoimaTime, () => "--:--")

  // Scrolling drives the light along the circuit; nodes pulse as it passes
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const svg = root.current!.querySelector<SVGSVGElement>(".mx-board")!
        const trail = svg.querySelector<SVGPathElement>(".mx-circuit")!
        const rings = svg.querySelectorAll(".mx-ring")
        const total = trail.getTotalLength()
        const points = [[0, 20], ...NODES, [1200, 55]]

        // Distance along the trace at a given x position
        const lengthAt = (x: number) => {
          let length = 0
          for (let i = 1; i < points.length; i++) {
            const [ax, ay] = points[i - 1]
            const [bx, by] = points[i]
            const part = Math.min(1, Math.max(0, (x - ax) / (bx - ax)))
            length += part * Math.hypot(bx - ax, by - ay)
          }
          return length
        }
        const stops = NODES.map(([x]) => lengthAt(x))
        const state = { p: 0 }
        let last = 0

        const render = () => {
          // Phones crop the sides of the SVG, so travel only across what is visible
          const { width, height } = svg.getBoundingClientRect()
          const visible = width / Math.max(width / 1200, height / 80)
          const from = lengthAt(600 - visible / 2)
          const to = lengthAt(600 + visible / 2)
          const at = from + (to - from) * state.p
          const { x, y } = trail.getPointAtLength(at)

          gsap.set(trail, { drawSVG: `0 ${(at / total) * 100}%` })
          gsap.set(".mx-light", { x, y, opacity: state.p > 0 ? 1 : 0 })

          stops.forEach((stop, i) => {
            if (last < stop === at < stop) return // not crossed
            gsap.fromTo(
              rings[i],
              { attr: { r: 5 }, opacity: 1 },
              {
                attr: { r: 22 },
                opacity: 0,
                duration: 0.7,
                ease: "power2.out",
                overwrite: true,
              },
            )
          })
          last = at
        }

        render()
        gsap.to(state, {
          p: 1,
          ease: "none",
          onUpdate: render,
          scrollTrigger: {
            trigger: svg,
            start: "top 95%",
            end: "max",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        })
      })
    },
    { scope: root, dependencies: [pathname], revertOnUpdate: true },
  )

  return (
    <footer
      ref={root}
      className="relative isolate overflow-hidden bg-[#003049] px-4 pb-8 text-white"
    >
      {/* Wave background: add the two files to /public */}
      <picture>
        <source
          media="(min-width: 768px)"
          srcSet="/footer-wave.svg"
        />
        <img
          src="/footer-wave-mobile.svg"
          alt=""
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 w-full mix-blend-multiply"
        />
      </picture>

      {/* Circuit trace with a scroll-driven light */}
      <svg
        aria-hidden
        viewBox="0 0 1200 80"
        preserveAspectRatio="xMidYMid slice"
        className="mx-board -mx-4 h-20 w-[calc(100%+2rem)]"
        fill="none"
      >
        <defs>
          <radialGradient id="mx-glow">
            <stop
              offset="0%"
              stopColor="#FFF4E6"
            />
            <stop
              offset="30%"
              stopColor="#F97316"
              stopOpacity="0.8"
            />
            <stop
              offset="100%"
              stopColor="#F97316"
              stopOpacity="0"
            />
          </radialGradient>
        </defs>
        <path
          d={TRACE}
          stroke="#F97316"
          strokeOpacity="0.25"
          strokeWidth="2"
        />
        <path
          className="mx-circuit"
          d={TRACE}
          stroke="#F97316"
          strokeWidth="2.5"
          style={{ filter: "drop-shadow(0 0 4px #F97316)" }}
        />
        {NODES.map(([x, y]) => (
          <g key={x}>
            <circle
              className="mx-ring"
              cx={x}
              cy={y}
              r="5"
              stroke="#F97316"
              strokeWidth="2"
              opacity="0"
            />
            <circle
              cx={x}
              cy={y}
              r="4.5"
              fill="#003049"
              stroke="#F97316"
              strokeWidth="2"
            />
          </g>
        ))}
        <g
          className="mx-light"
          opacity="0"
        >
          <circle
            r="18"
            fill="url(#mx-glow)"
          />
          <circle
            r="3.5"
            fill="#FFFFFF"
          />
        </g>
      </svg>

      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 border-b border-white/10 py-10 md:flex-row md:items-center md:justify-between">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Got a project? Let’s connect.
          </h2>
          <Link
            href="/#contact"
            scroll={!onHome}
            className="self-start rounded-xl bg-[#F97316] px-6 py-3 font-semibold text-[#003049] transition-colors hover:bg-white"
          >
            Start a conversation
          </Link>
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_1fr_1.2fr]">
          <div>
            <Link
              href="/#home"
              scroll={!onHome}
              aria-label="Moxar Technologies home"
              className="inline-block"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/moxar-logo-light.svg"
                alt=""
                className="h-12 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              Software, web and mobile apps, networks, design and IT advice for
              businesses across Uganda.
            </p>
          </div>

          <nav aria-label="Footer">
            <h3 className={heading}>Explore</h3>
            <ul className="space-y-2 text-sm">
              {pages.map((id) => (
                <li key={id}>
                  <Link
                    href={`/#${id}`}
                    scroll={!onHome}
                    className={`${link} capitalize`}
                  >
                    {id}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className={heading}>Services</h3>
            <ul className="space-y-2 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className={link}
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={heading}>Reach us</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="mailto:info@moxar.net"
                  className={`${link} flex gap-2`}
                >
                  <Mail size={18} />
                  info@moxar.net
                </a>
              </li>
              <li>
                <a
                  href="tel:+256700232962"
                  className={`${link} flex gap-2`}
                >
                  <Phone size={18} />
                  0700 232 962
                </a>
              </li>
              <li className="flex gap-2 text-white/70">
                <MapPin size={18} />
                Based in Hoima, working across Uganda
              </li>
            </ul>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 font-mono text-xs">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Uganda {time} EAT
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 border-t border-white/10 pt-6 text-center text-sm text-white/60 md:flex-row md:justify-between md:text-left">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} Moxar Technologies. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href || undefined}
                aria-label={s.label}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                  className="h-5 w-5"
                >
                  <path d={s.icon} />
                </svg>
              </a>
            ))}
            <Link
              href="/privacy"
              className={link}
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className={link}
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
