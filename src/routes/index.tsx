import { createFileRoute, Link } from "@tanstack/react-router";
import skynetLogo from "@/assets/client-skynet.png.asset.json";
import nmfLogo from "@/assets/client-nmf.png.asset.json";
import khsLogo from "@/assets/client-khs.png.asset.json";

const SITE_URL = "https://biznessdoctor.com";
const ASSET_ORIGIN = "https://joycraft-websites.lovable.app";

const clients = [
  { name: "Skynet Global Logistics", logo: `${ASSET_ORIGIN}${skynetLogo.url}` },
  { name: "NMF Services", logo: `${ASSET_ORIGIN}${nmfLogo.url}` },
  { name: "KHS Pakistan / Conservio", logo: `${ASSET_ORIGIN}${khsLogo.url}` },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bizness Doctor | Financial Governance & Risk Structuring Advisory" },
      {
        name: "description",
        content:
          "Independent corporate, tax, and capital risk advisory for businesses and high-income professionals across the UAE and international markets.",
      },
      { property: "og:title", content: "Bizness Doctor — Independent Financial Governance Advisory" },
      {
        property: "og:description",
        content:
          "Governance-led advisory on tax exposure, financial oversight, and capital risk for UAE and international businesses.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { name: "twitter:title", content: "Bizness Doctor — Independent Financial Governance Advisory" },
      {
        name: "twitter:description",
        content:
          "Governance-led advisory on tax exposure, financial oversight, and capital risk for UAE and international businesses.",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: SITE_URL + "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Bizness Doctor",
          url: SITE_URL,
          email: "info@biznessdoctor.com",
          telephone: "+971554725790",
          description:
            "Independent financial governance and risk structuring advisory for businesses and high-income professionals.",
          areaServed: ["AE", "AU", "International"],
        }),
      },
    ],
  }),
  component: HomePage,
});

const trust = [
  "25+ years international finance leadership",
  "FCPA (Australia)",
  "CEPA policy contributor (Australia–UAE corridor)",
  "Independent and commission-free",
];

const positioning = [
  {
    title: "Tax & Governance Clarity",
    body: "For businesses needing visibility into corporate tax readiness, VAT exposure, and governance controls beyond filing and compliance.",
  },
  {
    title: "Financial Oversight",
    body: "For SMEs requiring stronger reporting discipline, cash visibility, and senior decision support.",
  },
  {
    title: "Independent Financial Review",
    body: "For owners, investors, and professionals seeking disciplined assessment before committing capital.",
  },
];

function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="container-narrow py-8 md:py-12 grid md:grid-cols-[1.4fr_1fr] gap-10 items-start">
        <div>
          <span className="eyebrow">Independent Advisory</span>
          <h1 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-serif leading-[1.15] tracking-tight">
            Financial Governance &amp; Risk Structuring Advisory
          </h1>
          <p className="mt-5 text-base md:text-lg text-muted-foreground max-w-2xl">
            Independent financial advisory for businesses, investors, and high-income
            professionals seeking clarity on corporate structure, tax exposure, financial oversight,
            and capital risk across the UAE and international markets — including strategic support
            for Australian businesses expanding into the UAE.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-md bg-navy px-5 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Book a 15-Minute Fit Call
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center justify-center rounded-md border border-border bg-card px-5 py-3 text-sm font-medium hover:bg-muted"
            >
              Explore Services
            </Link>
          </div>
          <div className="mt-6 grid sm:grid-cols-2 gap-3">
            {trust.map((t) => (
              <div key={t} className="text-sm text-muted-foreground border-l-2 border-accent pl-3">
                {t}
              </div>
            ))}
          </div>
        </div>

        <aside className="rounded-xl border border-border bg-card p-6 md:p-7 shadow-sm">
          <span className="eyebrow">Why Clients Engage</span>
          <div className="mt-4 space-y-5">
            <div>
              <h3 className="text-lg font-serif">Before tax and governance risks become costly</h3>
              <p className="text-sm text-muted-foreground mt-1">
                When corporate tax readiness, VAT exposure, or governance discipline needs review
                before problems escalate.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-serif">When business decisions require reliable financial visibility</h3>
              <p className="text-sm text-muted-foreground mt-1">
                When reporting exists, but confidence in numbers, controls, or cash discipline
                remains limited.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-serif">When a business needs senior oversight</h3>
              <p className="text-sm text-muted-foreground mt-1">
                When an SME requires decision support and financial control without the cost of a
                full-time CFO.
              </p>
            </div>
          </div>
        </aside>
      </section>

      {/* Client logos */}
      <section className="border-y border-border bg-card overflow-hidden">
        <div className="container-narrow py-6 md:py-8">
          <p className="eyebrow text-center mb-4 md:mb-5">Our Clients</p>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-card to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-card to-transparent z-10" />
            <div className="flex animate-marquee w-max">
              {[...clients, ...clients, ...clients, ...clients].map((client, i) => (
                <div
                  key={`${client.name}-${i}`}
                  className="flex items-center justify-center h-16 md:h-20 px-6 md:px-10"
                >
                  <img
                    src={client.logo}
                    alt={client.name}
                    className="max-h-full max-w-[140px] md:max-w-[180px] object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Positioning */}
      <section className="container-narrow py-10">
        <div className="max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-serif leading-snug">
            Independent Financial Advisory
            <br />
            Not Accounting | Not Product Sales
          </h2>
          <p className="text-lg text-muted-foreground mt-4">
            Bizness Doctor provides governance-led financial advisory for clients who need
            structured thinking before making financial, tax, or capital decisions. We are not a
            bookkeeping firm, a business setup agent, or an investment product distributor.
          </p>
        </div>

        <div className="mt-6 grid md:grid-cols-3 gap-5">
          {positioning.map((p) => (
            <div key={p.title} className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-xl font-serif">{p.title}</h3>
              <p className="text-muted-foreground mt-2 text-sm">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA strip */}
      <section className="bg-navy text-primary-foreground">
        <div className="container-narrow py-10 grid md:grid-cols-[1fr_auto] gap-6 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-serif text-primary-foreground leading-snug">
              Discuss your situation with structured clarity.
            </h2>
            <p className="text-primary-foreground/80 mt-2">
              A short, structured 15-minute discussion to determine whether advisory support is the
              right fit.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-md bg-accent px-5 py-3 text-sm font-medium text-navy hover:opacity-90"
          >
            Book a Fit Call
          </Link>
        </div>
      </section>
    </>
  );
}
