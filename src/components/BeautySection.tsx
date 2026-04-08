import { cn } from "@/src/lib/utils";
import LandingButton from "./LandingButton";
import { useTranslation } from "react-i18next";

export default function BeautySection() {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image with Parallax-like effect */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1516589174184-c685266e430c?auto=format&fit=crop&q=80&w=2000" 
          alt="Beauty Connection"
          className="w-full h-full object-cover opacity-60 scale-105"
          referrerPolicy="no-referrer"
        />
        {/* Cinematic Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl animate-fade-rise">
        <div className="inline-flex items-center space-x-2 mb-6 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          <span className="text-[10px] uppercase tracking-[0.4em] text-white/60 font-sans">
            {t('beauty.badge')}
          </span>
        </div>
        
        <h2 
          className="text-5xl md:text-7xl lg:text-8xl text-white leading-[1.1] tracking-tight mb-10"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          {t('beauty.title1')}<br />
          <em className="italic font-normal text-muted-foreground">{t('beauty.titleHighlight')}</em>{t('beauty.title2')}
        </h2>
        
        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-sans font-light">
          {t('beauty.subtitle')}
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
          <LandingButton showArrow className="px-12 py-5 text-base">
            {t('beauty.cta')}
          </LandingButton>
          <button className="group flex items-center space-x-3 text-white/60 text-sm hover:text-white transition-all">
            <span className="border-b border-white/20 pb-1 group-hover:border-white transition-colors">{t('beauty.specs')}</span>
            <span className="text-lg">→</span>
          </button>
        </div>
      </div>

      {/* Side Label */}
      <div className="absolute right-8 bottom-32 hidden lg:block">
        <span className="vertical-rl rotate-180 text-[10px] uppercase tracking-[0.5em] text-white/20 font-sans">
          {t('beauty.sideLabel')}
        </span>
      </div>
    </section>
  );
}
