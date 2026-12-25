import { useId, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function LiquidSignal() {
  const id = useId().replace(/:/g, "");
  const { language } = useLanguage();
  const [paused, setPaused] = useState(false);
  const label = language === "es"
    ? (paused ? "Reanudar animación" : "Pausar animación")
    : (paused ? "Resume animation" : "Pause animation");

  return (
    <div className="signal" data-paused={paused}>
      <svg aria-hidden="true" viewBox="0 0 300 264">
        <defs>
          <filter id={id + "liquid"} colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="6" />
            <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" />
          </filter>
          <mask id={id + "shape"}>
            <g filter={`url(#${id}liquid)`} fill="white">
              <ellipse className="lava-base" cx="122" cy="146" rx="88" ry="75" />
              <ellipse className="lava-crest" cx="193" cy="109" rx="60" ry="71" />
              <circle className="lava-rise" cx="79" cy="53" r="23" />
              <circle className="lava-sink" cx="222" cy="201" r="30" />
            </g>
          </mask>
          <linearGradient id={id + "light"} x1=".3" y1=".04" x2=".68" y2=".96">
            <stop stopColor="var(--lava-light)" />
            <stop offset=".45" stopColor="var(--lava-color)" />
            <stop offset="1" stopColor="var(--lava-shadow)" />
          </linearGradient>
        </defs>
        <rect width="300" height="264" mask={`url(#${id}shape)`} fill={`url(#${id}light)`} />
      </svg>
      <button type="button" onClick={() => setPaused(!paused)} aria-label={label} className="motion-control">
        {paused ? <Play size={14} /> : <Pause size={14} />}
      </button>
    </div>
  );
}
