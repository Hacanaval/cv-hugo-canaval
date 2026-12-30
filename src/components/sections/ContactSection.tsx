import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/utils/translations";
import { FileDown } from "lucide-react";
import { contactLinks } from "@/utils/contact";
import ContactOrbit from "@/components/visual/ContactOrbit";

const ContactSection: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];
  return (
    <footer id="contact" className="ink-section relative py-24 text-white sm:py-32">
      <div className="section-frame">
        <p className="section-kicker text-[var(--signal)]">08 / {t.sectionLabels.contact}</p>
        <div className="grid gap-14 lg:grid-cols-[1.4fr_0.6fr] lg:items-end lg:gap-20">
          <div>
            <h2 className="contact-heading max-w-5xl">{t.contactTitle}</h2>
            <p className="body-copy mt-8 max-w-2xl text-lg text-white/75 sm:text-xl">{t.contactText}</p>
          </div>

          <div className="border-t border-white/20 pt-7">
            <div className="mb-3">
              <ContactOrbit emphasis="signal" fullWidth label={t.contactMe} />
            </div>
            <a className="pill w-full" href={contactLinks.cvDrive} target="_blank" rel="noreferrer">
              <FileDown size={17} />{t.downloadCV}
            </a>
          </div>
        </div>

        <div className="mt-20 flex justify-end border-t border-white/20 pt-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/60">© {Math.max(2027, new Date().getFullYear())} · {t.footerText}</p>
        </div>
      </div>
    </footer>
  );
};

export default ContactSection;
