import { ArrowUpRight, Globe2, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import LiquidSignal from "@/components/visual/LiquidSignal";

export default function LanguageSelect() {
  const { setLanguage } = useLanguage();
  const navigate = useNavigate();
  return (
    <main className="cover ink-section">
      <div className="section-frame flex min-h-svh flex-col">
        <header className="cover-meta">
          <div><img src="/favicon.svg" alt="" width="39" />Portfolio / 2026</div>
          <div><MapPin size={14} />Cali, Colombia</div>
        </header>
        <div className="intro">
          <div className="intro-title">
            <p className="eyebrow">Producto · Datos · IA</p>
            <h1>Hugo<br />Canaval<span className="period" /></h1>
            <p className="identity">Product Management · Data Science · AI Builder</p>
          </div>
          <LiquidSignal />
          <div className="intro-actions">
            <p className="flex items-center gap-2 text-sm text-white/65"><Globe2 size={16} />Selecciona tu idioma</p>
            <div className="flex gap-3">
              {(["es", "en"] as const).map(lang => (
                <button key={lang} lang={lang} className="pill flex-1 sm:flex-none" onClick={() => {
                  setLanguage(lang);
                  navigate("/home");
                }}>
                  {lang === "es" ? "Español" : "English"} <ArrowUpRight size={18} />
                </button>
              ))}
            </div>
          </div>
        </div>
        <footer className="cover-meta">
          <span>Problemas reales → sistemas operables</span><span>ES / EN</span>
        </footer>
      </div>
    </main>
  );
}
