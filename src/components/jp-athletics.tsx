import { getTranslations } from "next-intl/server"
import type { Locale } from "next-intl"
import { Link as IntlLink } from "../i18n/navigation"
import { Button } from "@/components/ui/button"

// Texts: messages/de.json and messages/en.json, namespace "JPAthletics"
type Block = { title: string; tag: string; text?: string; points?: string[]; note?: string; price: string; priceNote: string }
type Step = { title: string; text: string }

function Bullet() {
  return <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 mt-2.5 flex-none"></div>
}

export async function JpAthletics({ lang, showBanner }: { lang: Locale; showBanner: boolean }) {
  const t = await getTranslations({ namespace: "JPAthletics", locale: lang })
  const o = await getTranslations({ namespace: "Offers", locale: lang })
  const training = t.raw("training") as Block
  const coaching = t.raw("coaching") as Block
  const steps = t.raw("steps") as Step[]
  const highlight = (o.raw("items") as { id: string; highlight?: Step }[]).find((i) => i.id === "athletic-performance-training")?.highlight

  // Structured data for Google: JP Athletics is a brand / service of Jäger Peak
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "JP Athletics – Athletic Performance Coaching",
    alternateName: "JP Athletics",
    serviceType: "Athletic Performance Coaching",
    description: t("metaDescription"),
    url: `https://jaegerpeak.ch${lang === "de" ? "" : "/en"}/jp-athletics`,
    logo: "https://jaegerpeak.ch/images/jp-athletics/logo-dunkel.svg",
    brand: { "@type": "Brand", name: "JP Athletics" },
    areaServed: "Rheintal, Schweiz",
    provider: {
      "@type": "LocalBusiness",
      name: "Jäger Peak",
      url: "https://jaegerpeak.ch",
      address: { "@type": "PostalAddress", streetAddress: "Unterbüntelistrasse 5", postalCode: "9443", addressLocality: "Widnau", addressCountry: "CH" },
    },
  }

  const blocks = [training, coaching]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero with the JP Athletics logo */}
      <section className={`bg-background mt-14 lg:mt-0 ${!showBanner ? "pt-16 lg:pt-32" : "pt-34 lg:pt-44"} pb-16`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mx-auto max-w-xl">
            <span className="sr-only">{t("brandName")}</span>
            <img src="/images/jp-athletics/logo-dunkel.svg" alt="" width={3495} height={860} className="w-full h-auto" />
          </h1>
          <p className="mt-6 text-primary font-semibold tracking-wide uppercase text-sm md:text-base">{t("eyebrow")}</p>
          <p className="mt-4 text-xl text-gray-300 max-w-3xl mx-auto">{t("heroText")}</p>
          <IntlLink href={{ pathname: "/", hash: "contact" }} className="inline-block mt-8">
            <Button size="lg" className="bg-primary hover:bg-primary-hover text-white px-4 sm:px-8 py-3 h-auto min-h-10 whitespace-normal text-center">
              {t("button")}
            </Button>
          </IntlLink>
        </div>
      </section>

      {/* Two building blocks: training and coaching */}
      <section className="py-20 bg-background-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">{t("blocksTitle")}</h2>
            <p className="text-foreground text-lg max-w-2xl mx-auto">{t("blocksText")}</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
            {blocks.map((b) => (
              <div key={b.title} className="card-hover rounded-xl border border-card bg-card p-6 md:p-8 flex flex-col gap-4">
                <div>
                  <div className="text-primary text-sm font-semibold uppercase tracking-wide">{b.tag}</div>
                  <h3 className="text-2xl font-bold text-white mt-1 hyphens-manual" lang={lang}>{b.title}</h3>
                </div>
                {b.text && <p className="text-gray-300">{b.text}</p>}
                {b.points && (
                  <ul className="space-y-2">
                    {b.points.map((p) => (
                      <li key={p} className="text-gray-300 flex items-start">
                        <Bullet />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {b.note && <p className="text-primary font-medium">{b.note}</p>}
                <div className="mt-auto pt-4 border-t border-card">
                  <div className="text-2xl font-bold text-primary">{b.price}</div>
                  <div className="text-sm text-gray-300">{b.priceNote}</div>
                </div>
              </div>
            ))}
          </div>

          {highlight && (
            <div className="max-w-5xl mx-auto mt-6 rounded-xl border border-primary bg-background p-6 md:p-8">
              <h3 className="text-xl font-semibold text-primary mb-2">{highlight.title}</h3>
              <p className="text-gray-300">{highlight.text}</p>
            </div>
          )}
        </div>
      </section>

      {/* How we start */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{t("stepsTitle")}</h2>
          <ol className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
            {steps.map((s, i) => (
              <li key={s.title} className="card-hover rounded-xl border border-card bg-card-dark p-6">
                <div className="text-4xl font-bold text-primary">{i + 1}</div>
                <h3 className="text-xl font-semibold text-white mt-2">{s.title}</h3>
                <p className="text-gray-300 mt-2">{s.text}</p>
              </li>
            ))}
          </ol>

          <div className="text-center mt-16 space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold">{t("ctaTitle")}</h2>
            <p className="text-gray-300">{t("ctaText")}</p>
            <IntlLink href={{ pathname: "/", hash: "contact" }} className="inline-block">
              <Button size="lg" className="bg-primary hover:bg-primary-hover text-white px-4 sm:px-8 py-3 h-auto min-h-10 whitespace-normal text-center">
                {t("button")}
              </Button>
            </IntlLink>
            <div>
              <IntlLink href="/services" className="text-sm text-gray-300 hover:text-primary underline decoration-primary underline-offset-4 transition-colors">
                {t("allOffers")}
              </IntlLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
