import type { Metadata, Viewport } from "next"

const url = "https://moxar.techug.workers.dev" // change when you move to your own domain
const title = "Moxar Technologies | Software, Web & IT Services in Uganda"
const description =
  "Software, websites, mobile apps, networks, design and IT consulting across Uganda. Based in Hoima City and available for projects nationwide."

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  keywords: [
    "IT company Uganda",
    "software development Uganda",
    "web design Uganda",
    "mobile app developer Uganda",
    "network technician Uganda",
    "graphic design Uganda",
    "web hosting Uganda",
    "IT services Hoima",
    "web design Hoima",
    "network technician Hoima",
  ],
  openGraph: {
    title,
    description,
    url,
    siteName: "Moxar Technologies",
    locale: "en_UG",
    type: "website",
  },
  twitter: { card: "summary", title, description },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
}

// Structured data: tells search engines where you are and where you work
export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Moxar Technologies",
  url,
  description,
  email: "info@moxar.net",
  telephone: "+256700232962",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hoima City",
    addressCountry: "UG",
  },
  areaServed: [
    { "@type": "Country", name: "Uganda" },
    { "@type": "City", name: "Hoima" },
  ],
}
