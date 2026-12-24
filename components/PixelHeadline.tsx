"use client"

import { useEffect, useRef } from "react"
import { Inter } from "next/font/google"
import gsap from "gsap"

const inter = Inter({ subsets: ["latin"], weight: "800" })
const verbs = ["engineer", "design", "secure", "connect", "automate"]
const rest = ["IT solutions that", "grow your business."]
const NAVY = "#003049"
const ORANGE = "#F97316"

type Dot = {
  x: number
  y: number
  hx: number
  hy: number
  vx: number
  vy: number
  wait: number
  line: number
  color: string
}

export default function PixelHeadline() {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = canvas.current!
    const ctx = el.getContext("2d")!
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const pointer = { x: -999, y: -999 }
    let dots: Dot[] = []
    let width = 0,
      lineH = 0,
      gap = 4,
      verb = 0,
      alive = true

    // Draw the text off screen, then turn every filled spot into a "pixel"
    const build = (changed: "all" | "verb") => {
      if (!width) return // hidden, for example after moving to another page
      const family = getComputedStyle(el).fontFamily
      const off = document.createElement("canvas")
      const o = off.getContext("2d", { willReadFrequently: true })!
      const lines = [`We ${verbs[verb]}`, ...rest]
      let size = Math.min(width * 0.1, 88)
      o.font = `800 ${size}px ${family}`
      const longest = Math.max(
        ...[`We ${"automate"}`, ...rest].map((t) => o.measureText(t).width),
      )
      size *= Math.min(1, (width - 8) / longest)
      lineH = Math.ceil(size * 1.18)
      gap = Math.max(3, Math.round(size / 18))

      const height = lineH * lines.length
      const dpr = window.devicePixelRatio || 1
      el.width = width * dpr
      el.height = height * dpr
      el.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      off.width = width
      off.height = height
      o.font = `800 ${size}px ${family}`
      o.textBaseline = "middle"
      lines.forEach((text, i) => {
        let x = (width - o.measureText(text).width) / 2
        const y = lineH * (i + 0.5)
        const parts = i
          ? [[text, NAVY]]
          : [
              ["We ", NAVY],
              [verbs[verb], ORANGE],
            ]
        parts.forEach(([t, color]) => {
          o.fillStyle = color
          o.fillText(t, x, y)
          x += o.measureText(t).width
        })
      })

      const data = o.getImageData(0, 0, off.width, off.height).data
      const old = dots
      const next: Dot[] = []
      for (let y = 0; y < height; y += gap) {
        for (let x = 0; x < width; x += gap) {
          const p = (y * off.width + x) * 4
          if (data[p + 3] < 128) continue
          const color = data[p] > 128 ? ORANGE : NAVY
          const line = Math.floor(y / lineH)
          // New pixels start below their line, so they slide up into place
          next.push({
            x,
            y: still ? y : y + lineH,
            hx: x,
            hy: y,
            vx: 0,
            vy: 0,
            line,
            color,
            wait: still
              ? 0
              : (x / width) * 20 + (changed === "all" ? line * 8 : 0),
          })
        }
      }
      // On a word change, everything except the verb glides from where it was
      if (changed === "verb") {
        const keep = old.filter((d) => d.color === NAVY)
        let k = 0
        next.forEach((d) => {
          const from = d.color === NAVY ? keep[k++] : undefined
          if (from) Object.assign(d, { x: from.x, y: from.y, wait: 0 })
        })
      }
      dots = next
    }

    const tick = () => {
      if (el.getBoundingClientRect().bottom < 0) return
      ctx.clearRect(0, 0, width, el.height)
      for (const d of dots) {
        if (d.wait > 0) {
          d.wait--
          continue
        }
        const dx = d.x - pointer.x
        const dy = d.y - pointer.y
        const dist = Math.hypot(dx, dy)
        if (!still && dist < 70 && dist > 0) {
          const push = ((70 - dist) / 70) * 6
          d.vx += (dx / dist) * push
          d.vy += (dy / dist) * push
        }
        d.vx = (d.vx + (d.hx - d.x) * 0.06) * 0.82
        d.vy = (d.vy + (d.hy - d.y) * 0.06) * 0.82
        d.x += d.vx
        d.y += d.vy
        if (d.y > (d.line + 1) * lineH) continue // hidden until it rises into its line
        ctx.fillStyle = d.color
        ctx.fillRect(d.x, d.y, gap - 0.8, gap - 0.8)
      }
    }

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      pointer.x = e.clientX - r.left
      pointer.y = e.clientY - r.top
    }
    const leave = () => {
      pointer.x = pointer.y = -999
    }
    const events = ["pointerup", "pointercancel"] as const
    window.addEventListener("pointermove", move)
    window.addEventListener("pointerdown", move)
    events.forEach((n) => window.addEventListener(n, leave))
    document.documentElement.addEventListener("pointerleave", leave)

    const observer = new ResizeObserver(() => {
      if (!el.clientWidth || el.clientWidth === width) return
      width = el.clientWidth
      build("all")
    })
    let timer: ReturnType<typeof setInterval>

    document.fonts
      .load(`800 48px ${getComputedStyle(el).fontFamily}`)
      .catch(() => {})
      .then(() => {
        if (!alive) return
        width = el.clientWidth
        build("all")
        observer.observe(el)
        gsap.ticker.add(tick)
        if (!still)
          timer = setInterval(() => {
            verb = (verb + 1) % verbs.length
            build("verb")
          }, 3200)
      })

    return () => {
      alive = false
      clearInterval(timer)
      observer.disconnect()
      gsap.ticker.remove(tick)
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerdown", move)
      events.forEach((n) => window.removeEventListener(n, leave))
      document.documentElement.removeEventListener("pointerleave", leave)
    }
  }, [])

  return (
    <h1>
      <span className="sr-only">
        We engineer IT solutions that grow your business.
      </span>
      <canvas
        ref={canvas}
        aria-hidden
        className={`block w-full ${inter.className}`}
      />
    </h1>
  )
}
