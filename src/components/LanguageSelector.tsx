import { flushSync } from "react-dom";
import { useLanguage } from "@/contexts/LanguageContext";

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();
  function switchLanguage(next: typeof language) {
    if (language === next) return;
    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLanguage(next);
      return;
    }
    document.startViewTransition(() => flushSync(() => setLanguage(next)));
  }

  return (
    <div data-second={language === "en"} className="segment language-switch flex rounded-full border border-white/15 bg-white/5 p-1">
      {(["es", "en"] as const).map(lang => (
        <button key={lang} lang={lang} aria-pressed={language === lang} onClick={() => switchLanguage(lang)}
          className="h-8 w-11 rounded-full text-xs font-medium uppercase text-white/75 transition-colors hover:text-white aria-pressed:text-[var(--ink)]">
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
