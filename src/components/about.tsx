import { Award, Users, Target, Zap } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "./ui/button"
import { Link as IntlLink } from "../i18n/navigation";
import { getTranslations } from "next-intl/server";
import { Locale } from "next-intl";

export async function About({ lang }: { lang: Locale }) {
  const t = await getTranslations({ namespace: "Hero", locale: lang });
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        {/* Überschrift - nur auf mobilen Geräten */}
        <div className="text-center md:hidden mb-8">
          <h2 className="text-3xl md:text-4xl font-bold">
            {t("aheader1")}<span className="text-primary"> {t("aheader2")}</span>
          </h2>
        </div>



        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-4 hidden md:block">
              <h2 className="text-3xl md:text-4xl font-bold">
                {t("aheader1")}<span className="text-primary"> {t("aheader2")}</span>
              </h2>
            </div>
            <div className="space-y-4">
              <p className="text-foreground text-lg">
                {t("atext1")}
              </p>
              <p className="text-foreground text-lg">
                {t("atext2")}
              </p>
            </div>
            <div className="relative max-w-md mx-auto md:hidden mb-8">
              <img
                src="/images/ramon/hoodie-gym.jpg"
                width={1200}
                height={1600}
                alt="Ramon Jäger - Personal Trainer und Athletiktrainer"
                className="rounded-2xl w-full h-auto object-cover mx-auto max-h-160"
              />
              <div className="absolute -bottom-4 -left-4 w-full h-full bg-primary/20 rounded-2xl -z-10"></div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <Card className="card-hover bg-card border-border m-2">
                <CardContent className="p-2 text-center">
                  <Award className="h-8 w-8 text-primary mx-auto mb-2" />
                  <div className="text-md text-foreground break-words">{t("afield1")}</div>
                </CardContent>
              </Card>
              <Card className="card-hover bg-card border-border m-2">
                <CardContent className="p-2 text-center">
                  <Users className="h-8 w-8 text-primary mx-auto mb-2" />
                  <div className="text-md text-foreground break-words">{t("afield2")}</div>
                </CardContent>
              </Card>
              <Card className="card-hover bg-card border-border m-2">
                <CardContent className="p-2 text-center">
                  <Target className="h-8 w-8 text-primary mx-auto mb-2" />
                  <div className="text-md text-foreground break-words">{t("afield3")}</div>
                </CardContent>
              </Card>
              <Card className="card-hover bg-card border-border m-2 hyphens-auto" lang={"de"}>
                <CardContent className="p-2 text-center">
                  <Zap className="h-8 w-8 text-primary mx-auto mb-2" />
                  <div className="text-md text-foreground break-words">{t("afield4")}</div>
                </CardContent>
              </Card>
            </div>
            <div className="flex flex-col sm:flex-col gap-4">
              <IntlLink href="/about">
                <Button className="w-full h-10 bg-primary hover:bg-primary-hover text-white">
                  {t("abutton")}
                </Button>
              </IntlLink>
            </div>
          </div>
          {/* Desktop Bild */}
          <div className="relative hidden md:block">
            <img
              src="/images/ramon/hoodie-gym.jpg"
                width={1200}
                height={1600}
              alt="Ramon Jäger - Personal Trainer und Athletiktrainer"
              className="rounded-2xl w-full h-auto object-cover mx-auto max-h-160"
            />
            <div className="absolute -bottom-4 -left-4 w-full h-full bg-primary/20 rounded-2xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
