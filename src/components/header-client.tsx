"use client"

import { useState } from "react"
import {Link as IntlLink} from "../i18n/navigation"
import { Menu, X, Dumbbell } from "lucide-react"
import { Button } from "@/components/ui/button"
import Banner from "./banner"
import { usePathname } from "next/navigation"
import { getTranslations } from "next-intl/server"
import { Locale } from "next-intl"

type Labels = {
  home: string;
  about: string;
  services: string;
  jpAthletics: string;
  contact: string;
  starts_in: string;
  ends_in: string;
};

export default function HeaderClient({ bannerTitleDe, bannerTitleEn, bannerDescriptionDe, bannerDescriptionEn, bannerDate, isBannerStartDate, showDate, showBanner, labels }: { bannerTitleDe: string; bannerTitleEn: string; bannerDescriptionDe: string; bannerDescriptionEn: string; bannerDate: string; isBannerStartDate: boolean; showDate: boolean; showBanner: boolean; labels: Labels }){
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname();
  return (
    <header className="fixed top-0 w-full bg-background/95 backdrop-blur-sm z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          <IntlLink className="flex items-center space-x-2" href="/">
            <img src="/logo_horizontal_white.svg" alt="logo" className="h-10" />
          </IntlLink>
          <div className="hidden md:flex items-center space-x-4">
          <nav className="flex items-center space-x-8">
            <IntlLink href="/" className={`text-foreground hover:text-primary transition-colors ${pathname === "/" || pathname == "/en" ? "text-primary font-bold": ""}`}>
              {labels.home}
            </IntlLink>
            <IntlLink href="/services" className={`text-foreground hover:text-primary transition-colors ${pathname === "/services" || pathname === "en/services" ? "text-primary font-bold": ""}`}>
              {labels.services}
            </IntlLink>
            <IntlLink href="/jp-athletics" className={`text-foreground hover:text-primary transition-colors ${pathname === "/jp-athletics" || pathname === "/en/jp-athletics" ? "text-primary font-bold": ""}`}>
              {labels.jpAthletics}
            </IntlLink>
            <IntlLink href="/about" className={`text-foreground hover:text-primary transition-colors ${pathname === "/about" || pathname === "/en/about" ? "text-primary font-bold": ""}`}>
              {labels.about}
            </IntlLink>
            {/** <IntlLink href="/#testimonials" className="text-foreground hover:text-primary transition-colors">
              Bewertungen
            </IntlLink>*/}
          </nav>

          <div className="hidden md:flex ml-2">
            <IntlLink className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-md" href={{ pathname: "/", hash: "contact" }}>{labels.contact}</IntlLink>
          </div>
          </div>
          <div className="md:hidden">
            <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white">
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mb-2">
            <div className="px-3 pt-2 pb-3 space-y-1 bg-background-secondary rounded-lg mt-2">
              <IntlLink
                href="/"
                className="block px-3 py-2 text-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {labels.home}
              </IntlLink>
              <IntlLink
                href="/services"
                className="block px-3 py-2 text-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {labels.services}
              </IntlLink>
              <IntlLink
                href="/jp-athletics"
                className="block px-3 py-2 text-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {labels.jpAthletics}
              </IntlLink>
              <IntlLink
                href="/about"
                className="block px-3 py-2 text-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {labels.about}
              </IntlLink>
              {/** <IntlLink
                href="#testimonials"
                className="block px-3 py-2 text-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Testimonials
              </IntlLink> **/}
              <IntlLink
                href={{ pathname: "/", hash: "contact" }}
                className="block w-full bg-primary hover:bg-primary-hover text-white rounded-md text-center py-1"
                onClick={() => setIsMenuOpen(false)}
              >
                {labels.contact}
              </IntlLink>
              {/**<div className="px-3 py-2">
                <Button className="w-full bg-primary hover:bg-primary-hover text-white">Book Session</Button>
              </div> **/}
            </div>
          </div>
        )}
      </div>
      <Banner titleEn={bannerTitleEn} titleDe={bannerTitleDe} descriptionDe={bannerDescriptionDe} descriptionEn={bannerDescriptionEn} eventDate={bannerDate} isStartDate={isBannerStartDate} showDate={showDate} showBanner={showBanner} starts_in={labels.starts_in} ends_in={labels.ends_in}/>
    </header>
  )
}
