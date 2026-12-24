import Link from "next/link"
import { notFound } from "next/navigation"
import { services } from "@/lib/services"

type Props = { params: Promise<{ slug: string }> }

const find = async (params: Props["params"]) => {
  const { slug } = await params
  return services.find((s) => s.slug === slug)
}

export const generateStaticParams = () => services.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props) {
  const s = await find(params)
  return s
    ? {
        title: `${s.title} in Uganda | Moxar Technologies`,
        description: s.description,
      }
    : {}
}

export default async function ServicePage({ params }: Props) {
  const s = await find(params)
  if (!s) notFound()

  return (
    <main className="min-h-svh bg-[radial-gradient(rgba(0,48,73,0.1)_1px,transparent_1px)] bg-[size:24px_24px] px-4 pb-24 pt-32 text-[#003049]">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/#services"
          className="text-sm font-medium hover:text-[#F97316]"
        >
          ← All services
        </Link>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#F97316"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
          className="mt-10 h-14 w-14"
        >
          <path d={s.icon} />
        </svg>
        <h1 className="mt-6 text-4xl font-extrabold tracking-tight md:text-6xl">
          {s.title}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-[#003049]/75">
          {s.description}
        </p>

        <h2 className="mt-12 text-2xl font-semibold">What we deliver</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {s.deliver.map((d) => (
            <li
              key={d}
              className="rounded-xl border border-[#003049]/10 bg-white/80 p-4"
            >
              <span className="mr-2 font-mono text-[#F97316]">&gt;</span>
              {d}
            </li>
          ))}
        </ul>

        <Link
          href="/#contact"
          className="mt-12 inline-block rounded-xl bg-[#003049] px-6 py-3 font-semibold text-white hover:bg-[#F97316]"
        >
          Discuss your project
        </Link>
      </div>
    </main>
  )
}
