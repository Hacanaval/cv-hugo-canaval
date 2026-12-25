import { useEffect, useRef, useState } from "react";
import * as Popover from "@radix-ui/react-popover";
import { Check, Copy, Github, Linkedin, Mail, MessageCircle, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/utils/translations";
import { contactLinks } from "@/utils/contact";

interface ContactOrbitProps {
  emphasis?: "ghost" | "signal";
  fullWidth?: boolean;
  label?: string;
}

export default function ContactOrbit({ emphasis, fullWidth, label }: ContactOrbitProps) {
  const { language } = useLanguage();
  const t = translations[language];
  const title = label ?? t.ctaContact;
  const firstLink = useRef<HTMLAnchorElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [receipt, setReceipt] = useState<{ index: number; ok: boolean } | null>(null);
  const actions = [
    { label: "LinkedIn", value: contactLinks.linkedin, href: contactLinks.linkedin, Icon: Linkedin },
    { label: "GitHub", value: contactLinks.github, href: contactLinks.github, Icon: Github },
    { label: language === "es" ? "Correo" : "Email", value: contactLinks.email, href: `mailto:${contactLinks.email}`, Icon: Mail },
    { label: "WhatsApp", value: contactLinks.whatsapp, href: contactLinks.whatsappUrl, Icon: MessageCircle },
  ];

  useEffect(() => {
    if (!receipt?.ok) return;
    const timer = window.setTimeout(() => setReceipt(null), 2000);
    return () => window.clearTimeout(timer);
  }, [receipt]);

  async function copy(index: number) {
    setActive(index);
    try {
      await navigator.clipboard.writeText(actions[index].value);
      setReceipt({ index, ok: true });
    } catch {
      setReceipt({ index, ok: false });
    }
  }

  const feedback = receipt?.index === active ? receipt : null;

  return (
    <Popover.Root open={open} onOpenChange={next => { setActive(0); setReceipt(null); setOpen(next); }}>
      <Popover.Trigger className={`pill ${fullWidth ? "w-full" : ""} ${emphasis === "signal" ? "primary" : ""}`}>
        <span className="contact-glyph"><Mail size={17} /><X size={17} /></span>{title}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content aria-label={title} side="top" sideOffset={8} collisionPadding={{ top: 80, bottom: 12, left: 12, right: 12 }} className="orbit" data-hero={!fullWidth}
          onOpenAutoFocus={event => {
            event.preventDefault();
            firstLink.current?.focus({ preventScroll: true });
          }}
        >
          <div className="orbit-fan">
            {actions.map(({ label, href, Icon }, index) => (
              <div key={href} className="orbit-channel" data-active={active === index} onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)}>
                <a ref={index === 0 ? firstLink : undefined} href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer">
                  <Icon size={21} /><span className="sr-only">{label}</span>
                </a>
                <button aria-label={`${language === "es" ? "Copiar" : "Copy"} ${label}`} onClick={() => copy(index)}>
                  {receipt?.ok && receipt.index === index ? <Check size={15} /> : <Copy size={14} />}
                </button>
              </div>
            ))}
          </div>
          <div role="status" className="orbit-caption select-all text-center text-xs">
            {feedback?.ok ? t.linkCopied : <>
              {feedback && (language === "es" ? "Copia manualmente · " : "Copy manually · ")}
              {actions[active].value}
            </>}
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
