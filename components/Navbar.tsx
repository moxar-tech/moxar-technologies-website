"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"
import {
  HomeIcon,
  ServicesIcon,
  AboutIcon,
  PortfolioIcon,
  ContactIcon,
} from "./NavIcons"

gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin)

const navLinks = [
  { id: "home", label: "Home", Icon: HomeIcon },
  { id: "services", label: "Services", Icon: ServicesIcon },
  { id: "about", label: "About", Icon: AboutIcon },
  { id: "portfolio", label: "Portfolio", Icon: PortfolioIcon },
  { id: "contact", label: "Contact", Icon: ContactIcon },
]

const glass =
  "border border-white/60 bg-white/60 backdrop-blur-xl backdrop-saturate-150 " +
  "shadow-[0_8px_32px_rgba(0,48,73,0.14)] ring-1 ring-[#003049]/10"

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

export default function Navbar() {
  const root = useRef<HTMLElement>(null)
  const pathname = usePathname()
  const openRef = useRef(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("home")

  // Scroll behaviour: hide/reveal, progress trace, active section
  useGSAP(
    () => {
      let hidden = false
      const setHidden = (next: boolean) => {
        if (next === hidden) return
        hidden = next
        gsap.to(root.current, {
          yPercent: next ? -130 : 0,
          scale: next ? 0.9 : 1,
          transformOrigin: "50% 0%",
          duration: reducedMotion() ? 0 : next ? 0.5 : 0.7,
          ease: next ? "power2.inOut" : "back.out(1.4)",
          overwrite: true,
        })
      }

      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) =>
          setHidden(
            self.direction === 1 && self.scroll() > 80 && !openRef.current,
          ),
      })

      gsap.fromTo(
        ".mx-trace",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
        },
      )

      navLinks.forEach(({ id }) => {
        const section = document.getElementById(id)
        if (!section) return
        ScrollTrigger.create({
          trigger: section,
          start: "top 50%",
          end: "bottom 50%",
          onToggle: (self) => self.isActive && setActive(id),
        })
      })

      // Keyboard users must always see what they're focusing
      const show = () => setHidden(false)
      root.current?.addEventListener("focusin", show)
      return () => root.current?.removeEventListener("focusin", show)
    },
    { scope: root, dependencies: [pathname], revertOnUpdate: true },
  )

  // Mobile menu animation, including the icons
  useGSAP(
    () => {
      openRef.current = open
      const d = reducedMotion() ? 0 : 1
      gsap.to(".mx-panel", {
        autoAlpha: open ? 1 : 0,
        y: open ? 0 : -12,
        scale: open ? 1 : 0.97,
        duration: 0.3 * d,
        ease: "power3.out",
        overwrite: true,
      })
      if (!open) return
      gsap.fromTo(
        ".mx-item",
        { x: -16, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.35 * d,
          stagger: 0.05 * d,
          ease: "power2.out",
        },
      )
      gsap.fromTo(
        ".mx-icon",
        { rotate: -90, scale: 0.3 },
        {
          rotate: 0,
          scale: 1,
          duration: 0.5 * d,
          stagger: 0.05 * d,
          ease: "back.out(2)",
        },
      )
      // Draws each stroke of the icons
      gsap.fromTo(
        ".mx-icon :is(path, circle, rect, line, polyline, polygon, ellipse)",
        { drawSVG: "0%" },
        {
          drawSVG: "100%",
          duration: 0.8 * d,
          stagger: 0.03 * d,
          ease: "power2.inOut",
        },
      )
    },
    { dependencies: [open], scope: root },
  )

  // Close the menu on Escape or a tap outside
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    const onDown = (e: PointerEvent) =>
      !root.current?.contains(e.target as Node) && setOpen(false)
    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onDown)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onDown)
    }
  }, [open])

  return (
    <header
      ref={root}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-[calc(env(safe-area-inset-top)+0.75rem)]"
    >
      <div className="pointer-events-auto relative w-full max-w-md md:w-auto md:max-w-none">
        <nav
          aria-label="Main"
          className={`relative rounded-2xl ${glass}`}
        >
          <div className="flex h-14 items-center justify-between gap-4 pl-3 pr-2 md:gap-24 md:pl-5 lg:gap-40">
            <Link
              href="/#home"
              scroll={pathname !== "/"}
              className="flex min-w-0 items-center gap-2"
              onClick={() => setOpen(false)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/moxar-logo.svg"
                alt=""
                className="h-8 w-auto max-w-[9rem] object-contain"
              />
            </Link>

            <ul className="hidden items-center gap-1 md:flex">
              {navLinks.map(({ id, label }) => (
                <li key={id}>
                  <Link
                    href={`/#${id}`}
                    scroll={pathname !== "/"}
                    aria-current={active === id ? "location" : undefined}
                    className="block rounded-xl px-3.5 py-2 text-sm font-medium text-[#003049]/75 transition-colors hover:bg-[#003049]/5 hover:text-[#003049] aria-[current]:bg-[#003049] aria-[current]:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative h-10 w-10 shrink-0 rounded-xl bg-[#003049] md:hidden"
            >
              <span
                className={`absolute left-2.5 h-0.5 w-5 rounded bg-white transition-all ${open ? "top-[19px] rotate-45" : "top-[15px]"}`}
              />
              <span
                className={`absolute right-2.5 h-0.5 rounded bg-[#F97316] transition-all ${open ? "top-[19px] w-5 -rotate-45" : "top-[23px] w-3"}`}
              />
            </button>
          </div>

          {/* Signal trace: fills as the page is scrolled */}
          <span className="mx-trace absolute inset-x-4 -bottom-px h-0.5 origin-left scale-x-0 bg-gradient-to-r from-transparent via-[#F97316] to-[#F97316]" />
        </nav>

        <div
          id="mobile-menu"
          className={`mx-panel invisible absolute inset-x-0 top-full mt-2 origin-top overflow-hidden rounded-2xl opacity-0 md:hidden ${glass} !bg-white/80`}
        >
          <ul className="bg-[radial-gradient(rgba(0,48,73,0.12)_1px,transparent_1px)] bg-[size:14px_14px] p-2">
            {navLinks.map(({ id, label, Icon }) => (
              <li
                key={id}
                className="mx-item"
              >
                <Link
                  href={`/#${id}`}
                  scroll={pathname !== "/"}
                  onClick={() => setOpen(false)}
                  aria-current={active === id ? "location" : undefined}
                  className="group flex items-center gap-3 rounded-xl p-2 font-medium text-[#003049] aria-[current]:bg-[#003049] aria-[current]:text-white"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#003049]/10 bg-white text-[#003049] group-aria-[current]:text-[#F97316]">
                    <Icon className="mx-icon h-5 w-5" />
                  </span>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  )
}
