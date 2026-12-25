import React, { useState } from "react";
import { Blocks, Bot, BrainCircuit, Cloud, Code2, Database, FileCheck2, Gauge, GitBranch, ListChecks, Repeat2, Search, Target, Users, Workflow } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/utils/translations";
import { Button } from "@/components/ui/button";

const productIcons = [Search, Target, ListChecks, FileCheck2, Gauge, Users, Repeat2, Workflow];
const technicalIcons = [Database, BrainCircuit, Bot, Blocks, Cloud, Code2, Gauge, GitBranch];

interface SkillsToggleProps {
  technical: boolean;
  productLabel: string;
  technicalLabel: string;
  onSelect: (technical: boolean) => void;
  className?: string;
}

const SkillsToggle: React.FC<SkillsToggleProps> = ({ technical, productLabel, technicalLabel, onSelect, className = "" }) => (
  <div data-second={technical} className={`segment grid grid-cols-2 rounded-full border border-white/15 bg-white/5 p-1 ${className}`}>
    <Button
      variant="ghost"
      aria-pressed={!technical} onClick={() => onSelect(false)}
      className={`h-auto rounded-full px-2 py-3 whitespace-normal text-xs ${!technical ? "text-[var(--ink)] hover:text-[var(--ink)] hover:bg-transparent" : "text-white/70 hover:bg-white/10 hover:text-white"}`}
    >
      {productLabel}
    </Button>
    <Button
      variant="ghost"
      aria-pressed={technical} onClick={() => onSelect(true)}
      className={`h-auto rounded-full px-2 py-3 whitespace-normal text-xs ${technical ? "text-[var(--ink)] hover:text-[var(--ink)] hover:bg-transparent" : "text-white/70 hover:bg-white/10 hover:text-white"}`}
    >
      {technicalLabel}
    </Button>
  </div>
);

const SkillsSection: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const [technical, setTechnical] = useState(false);
  const skills = technical ? t.technicalSkills : t.productSkills;
  const icons = technical ? technicalIcons : productIcons;

  const selectFromBottom = (nextTechnical: boolean) => {
    setTechnical(nextTechnical);
    requestAnimationFrame(() => {
      document.getElementById("skills")?.scrollIntoView({ block: "start" });
    });
  };

  return (
    <section id="skills" className="ink-section section-spacing-large">
      <div className="section-frame">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="section-kicker text-[var(--signal)]">03 / {t.sectionLabels.capabilities}</p>
            <h2 className="section-heading text-white">{t.skillsTitle}</h2>
            <SkillsToggle
              technical={technical}
              productLabel={t.productSkillsBtn}
              technicalLabel={t.technicalSkillsBtn}
              onSelect={setTechnical}
              className="mt-10"
            />
          </div>

          <div className="border-t border-white/20">
            {skills.map((skill, index) => {
              const Icon = icons[index];
              return (
                <article key={skill.title} className="skill-entry grid gap-4 border-b border-white/15 py-6 sm:grid-cols-[24px_minmax(11rem,.85fr)_1.15fr] sm:items-start sm:gap-5">
                  <span className="font-mono text-[10px] text-white/60">0{index + 1}</span>
                  <div className="flex items-center gap-3">
                    <Icon size={19} className="shrink-0 text-[var(--signal)]" />
                    <h3 className="font-semibold tracking-[-0.02em] text-white">{skill.title}</h3>
                  </div>
                  <p className="text-body-small text-white/75">{skill.description}</p>
                </article>
              );
            })}

            <SkillsToggle
              technical={technical}
              productLabel={t.productSkillsBtn}
              technicalLabel={t.technicalSkillsBtn}
              onSelect={selectFromBottom}
              className="mt-8 lg:hidden"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
