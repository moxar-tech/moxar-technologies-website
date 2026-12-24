"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(useGSAP)

const flows = [
  {
    name: "Mobile Money",
    text: "Accept MTN MoMo and Airtel Money payments.",
    steps: [
      "Customer pays by phone",
      "Your system confirms it",
      "Access or receipt is issued",
    ],
  },
  {
    name: "SMS Alerts",
    text: "Send messages automatically, with no typing.",
    steps: [
      "An event happens",
      "Your system writes the message",
      "Customer receives an SMS",
    ],
  },
  {
    name: "WhatsApp",
    text: "Answer common questions and send updates.",
    steps: [
      "Customer sends a message",
      "Automated reply or handover",
      "Your team follows up",
    ],
  },
  {
    name: "Accounting",
    text: "Stop entering the same sale twice.",
    steps: [
      "A sale is recorded",
      "Details are synced",
      "Your books are updated",
    ],
  },
  {
    name: "Business Email",
    text: "Professional addresses and shared calendars.",
    steps: [
      "Domain is connected",
      "Staff accounts are created",
      "Team works from one place",
    ],
  },
]

export default function Integrations() {
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const [run, setRun] = useState(0)
  const flow = flows[active]

  // Plays the flow: each step lights up in turn
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline()
          .fromTo(
            ".mx-step",
            { opacity: 0.3, scale: 0.96 },
            { opacity: 1, scale: 1, duration: 0.4, stagger: 0.7 },
          )
          .fromTo(
            ".mx-bar",
            { scaleX: 0 },
            { scaleX: 1, duration: 0.6, stagger: 0.7, ease: "none" },
            0.2,
          )
      })
    },
    { scope: root, dependencies: [active, run], revertOnUpdate: true },
  )

  return (
    <section
      id="integrations"
      ref={root}
      className="bg-[#003049] px-4 py-24 text-white"
    >
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-sm text-[#F97316]">&gt; ./integrations</p>
        <h2 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
          Connect the tools your business runs on.
        </h2>

        <div className="mt-8 flex flex-wrap gap-2">
          {flows.map((f, i) => (
            <button
              key={f.name}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className="rounded-full border border-white/20 px-4 py-2 text-sm transition-colors aria-pressed:border-[#F97316] aria-pressed:bg-[#F97316] aria-pressed:text-[#003049]"
            >
              {f.name}
            </button>
          ))}
        </div>

        <p
          className="mt-8 text-lg text-white/75"
          aria-live="polite"
        >
          {flow.text}
        </p>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {flow.steps.map((step, i) => (
            <li
              key={step}
              className="mx-step rounded-2xl border border-white/15 bg-white/5 p-5"
            >
              <span className="font-mono text-sm text-[#F97316]">
                step_0{i + 1}
              </span>
              <p className="mt-3 font-medium">{step}</p>
              <span className="mx-bar mt-4 block h-0.5 origin-left bg-[#F97316] shadow-[0_0_10px_#F97316]" />
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => setRun(run + 1)}
            className="rounded-xl border border-white/25 px-5 py-3 font-semibold hover:border-[#F97316]"
          >
            Replay
          </button>
          <Link
            href="/#contact"
            className="rounded-xl bg-[#F97316] px-5 py-3 font-semibold text-[#003049] hover:bg-white"
          >
            Ask about {flow.name}
          </Link>
        </div>
      </div>
    </section>
  )
}
