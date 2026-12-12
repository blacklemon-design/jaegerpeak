import { pageAlternates } from "@/lib/seo"
import Header from "@/components/header"
import { Footer } from "@/components/footer"
import { JpAthletics } from "@/components/jp-athletics"
import { loadHomeBannerContent } from "@/lib/utils"
import { Locale } from "next-intl"
import { getTranslations } from "next-intl/server"
import type { Metadata } from "next"

const data = loadHomeBannerContent() // runs at build time

// Own page for the brand JP Athletics, so that a Google search for "JP Athletics" finds Jäger Peak
export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params
  const t = await getTranslations({ namespace: "JPAthletics", locale })
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: pageAlternates(locale, "/jp-athletics"),
    openGraph: {
      title: t("metaTitle"),
      description: t("metaDescription"),
      images: ["/images/jp-athletics/logo-dunkel.svg"],
    },
  }
}

export default async function JpAthleticsPage(props: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await props.params
  const isBannerShown = () => {
    if (!data.show_banner) return false
    if (!data.show_date) return true
    return new Date(data.date).getTime() - Date.now() >= 0
  }
  return (
    <div className="min-h-screen bg-background text-white">
      <Header bannerTitleDe={data.title_de} bannerTitleEn={data.title_en} bannerDescriptionDe={data.description_de} bannerDescriptionEn={data.description_en} bannerDate={data.date} isBannerStartDate={data.is_start_date} showDate={data.show_date} showBanner={data.show_banner} lang={lang} />
      <main>
        <JpAthletics lang={lang} showBanner={isBannerShown()} />
      </main>
      <Footer lang={lang} />
    </div>
  )
}
