import { useEffect, useState } from "react";
import LanguageSelector from "./LanguageSelector";
import Navigation from "./Navigation";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/utils/translations";

const sections = ["home", "about", "skills", "projects", "education", "courses", "objective", "contact"];

export default function Header() {
  const [active, setActive] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language } = useLanguage();
  const menu = language === "es" ? "Menú" : "Menu";

  useEffect(() => {
    const update = () => {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = sections.filter(id => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 100);
      setActive(atEnd ? "contact" : current.at(-1) ?? "home");
    };
    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [language]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[rgba(21,22,19,.9)] backdrop-blur-xl">
      <div className="section-frame flex h-[72px] items-center justify-between">
        <a href="#home" className="-ml-2 rounded-lg" aria-label={translations[language].home}>
          <img src="/favicon.svg" alt="" width="42" />
        </a>
        <Navigation sections={sections} activeSection={active} />
        <div className="flex items-center gap-3">
          <LanguageSelector />
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger aria-label={menu} className="grid size-11 place-items-center rounded-full border border-white/20 text-white lg:hidden">
              <Menu size={19} />
            </SheetTrigger>
            <SheetContent aria-describedby={undefined} className="overflow-y-auto border-white/10 bg-[var(--ink)] pt-14 text-white">
              <SheetTitle className="sr-only">{menu}</SheetTitle>
              <Navigation sections={sections} activeSection={active} onSelect={() => setMobileOpen(false)} />
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
