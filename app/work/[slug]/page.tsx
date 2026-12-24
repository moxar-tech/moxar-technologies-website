import Link from "next/link"
import { notFound } from "next/navigation"
import { projects } from "@/lib/projects"

type Props = { params: Promise<{ slug: string }> }

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const p = projects.find((x) => x.slug === slug)
  return p
    ? { title: `${p.title} | Moxar Technologies`, description: p.summary }
    : {}
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const i = projects.findIndex((x) => x.slug === slug)
  if (i < 0) notFound()
  const p = projects[i]
  const next = projects[(i + 1) % projects.length]

  return (
    <main className="mx-auto max-w-4xl px-4 pb-24 pt-32 text-[#003049]">
      <Link
        href="/#portfolio"
        className="text-sm font-medium hover:text-[#F97316]"
      >
        ← All work
      </Link>
      <p className="mt-10 font-mono text-sm uppercase tracking-widest text-[#F97316]">
        {p.type}
      </p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight md:text-6xl">
        {p.title}
      </h1>
      <p className="mt-5 text-lg text-[#003049]/75">{p.summary}</p>
      <div
        role="img"
        aria-label={p.title}
        style={{ backgroundImage: `url(/work/${p.slug}.jpg)` }}
        className="mt-10 aspect-video rounded-2xl bg-[#003049] bg-cover bg-center"
      />

      <h2 className="mt-12 text-2xl font-semibold">Focus areas</h2>
      <ul className="mt-4 flex flex-wrap gap-3">
        {p.stack.map((t) => (
          <li
            key={t}
            className="rounded-lg border border-[#003049]/15 px-4 py-2 font-mono text-sm"
          >
            {t}
          </li>
        ))}
      </ul>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#003049]/15 pt-8">
        <Link
          href="/#contact"
          className="rounded-xl bg-[#003049] px-6 py-3 font-semibold text-white hover:bg-[#F97316]"
        >
          Start a similar project
        </Link>
        <Link
          href={`/work/${next.slug}`}
          className="font-medium hover:text-[#F97316]"
        >
          Next: {next.title} →
        </Link>
      </div>
    </main>
  )
}
