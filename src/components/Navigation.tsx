import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/utils/translations";

interface NavigationProps {
  sections: string[];
  activeSection: string;
  onSelect?: () => void;
}

export default function Navigation({ sections, activeSection, onSelect }: NavigationProps) {
  const { language } = useLanguage();
  const t = translations[language];
  const labels = [t.home, t.about, t.skills, t.projects, t.education, t.coursesTitle, t.objective, t.contact];

  return (
    <nav className={onSelect ? "flex flex-col" : "hidden lg:flex"} aria-label={language === "es" ? "Principal" : "Primary"}>
      {sections.map((id, index) => (
        <a key={id} href={`#${id}`} aria-current={activeSection === id ? "location" : undefined}
          className={`text-white/70 transition-colors hover:text-white aria-[current=location]:text-[var(--signal)] ${onSelect
            ? "border-b border-white/15 py-4 text-lg"
            : "rounded-full px-2.5 py-2 text-xs font-medium xl:px-4 xl:text-[13px]"}`}
          onClick={onSelect}>
          {labels[index]}
        </a>
      ))}
    </nav>
  );
}
