import { cn } from "@/src/lib/utils";
import LandingButton from "./LandingButton";
import { useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-32 pb-40 py-[90px] max-w-7xl mx-auto">
      <h1 
        className="text-5xl sm:text-7xl md:text-8xl leading-[0.95] tracking-[-2.46px] max-w-7xl font-normal animate-fade-rise"
        style={{ fontFamily: "'Instrument Serif', serif" }}
      >
        {t('hero.title1')}<em className="not-italic text-muted-foreground">{t('hero.titleHighlight1')}</em>{t('hero.title2')}<em className="not-italic text-muted-foreground">{t('hero.titleHighlight2')}</em>
      </h1>
      
      <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mt-8 leading-relaxed animate-fade-rise-delay">
        {t('hero.subtitle')}
      </p>
      
      <LandingButton 
        showArrow 
        className="px-14 py-5 text-base mt-12 animate-fade-rise-delay-2"
      >
        {t('hero.cta')}
      </LandingButton>
    </section>
  );
}
