import { ArrowDown, ArrowDownRight, FileDown, Layers3, Cloud, ChartNoAxesCombined } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/utils/translations";
import { contactLinks } from "@/utils/contact";
import LiquidSignal from "@/components/visual/LiquidSignal";
import ContactOrbit from "@/components/visual/ContactOrbit";

const icons = [Layers3, ChartNoAxesCombined, Cloud];

export default function HeroSection() {
  const { language } = useLanguage();
  const t = translations[language];
  const greeting = t.welcomeTitle.split("Hugo")[0];

  return (
    <section id="home" className="ink-section">
      <div className="section-frame flex min-h-svh flex-col pt-20">
        <div className="intro">
          <div className="intro-title">
            <p className="eyebrow">Portfolio / 2027</p>
            <h1><span className="mb-3 block text-2xl font-normal tracking-tight text-white/70 sm:text-3xl">{greeting}</span>Hugo<br />Canaval<span className="period">.</span></h1>
            <h2 className="identity">{t.welcomeSubtitle}</h2>
          </div>
          <LiquidSignal />
          <div className="intro-actions">
            <div className="hero-links flex flex-wrap items-center gap-2">
              <a className="pill primary" href="#projects">{t.ctaViewCases}<ArrowDownRight size={17} /></a>
              <a className="pill" href={contactLinks.cvDrive} target="_blank" rel="noreferrer"><FileDown size={17} />{t.ctaDownloadCV}</a>
              <ContactOrbit />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-8 border-t border-white/15 py-7">
          <div className="grid flex-1 gap-5 sm:grid-cols-3">
            {t.valueProps.map((item, i) => {
              const Icon = icons[i];
              return <div key={item} className="flex max-w-[18rem] items-center gap-4 text-sm leading-snug text-white/75">
                <Icon className="shrink-0 text-[var(--signal)]" size={21} strokeWidth={1.5} />{item}
              </div>;
            })}
          </div>
          <a href="#about" aria-label={t.about} className="pill !size-12 !p-0"><ArrowDown size={19} /></a>
        </div>
      </div>
      <div className="section-frame grid gap-7 pb-20 pt-12 sm:grid-cols-2 lg:grid-cols-[.46fr_1fr_1fr] lg:gap-14">
        <p className="section-kicker self-start text-[var(--signal)] max-lg:col-span-full">01 / {t.sectionLabels.profile}</p>
        {t.welcomeText.split("\n\n").map(paragraph => <p key={paragraph} className="body-copy text-base leading-relaxed text-white/75 lg:text-lg">{paragraph}</p>)}
      </div>
    </section>
  );
}
