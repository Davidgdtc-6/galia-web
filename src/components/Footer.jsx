import { ArrowUp, Instagram, MessageCircle } from "lucide-react";
import { site } from "../data/site";
import Logo from "./Logo";
import { OrganicBlob } from "./BrandElements";

const exploreLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Menú", href: "#carta" },
  { label: "Experiencia", href: "#experiencia" },
];

const findLinks = [
  { label: "Ubicación", href: "#visitanos" },
  { label: "Horarios", href: "#visitanos" },
  { label: "Contacto", href: "#contacto" },
];

export default function Footer() {
  const { contact } = site;
  const socialLinks = [
    {
      label: "Instagram",
      href: contact.instagramUrl,
      icon: Instagram,
    },
    {
      label: "WhatsApp",
      href: contact.whatsappNumber
        ? `https://wa.me/${contact.whatsappNumber.replace(/\D/g, "")}`
        : "",
      icon: MessageCircle,
    },
  ];

  return (
    <footer className="footer-dark relative overflow-hidden bg-espresso text-cream">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="stripe-field-warm absolute inset-0 opacity-20" />
        <div className="absolute -right-40 -top-24 h-[480px] w-[480px] rounded-full border border-cream/6" />
        <OrganicBlob
          variant={1}
          filled={false}
          className="absolute -bottom-32 -left-24 h-[380px] w-[380px] text-cream/6"
        />
      </div>

      <div className="container-editorial relative pb-8 pt-16 sm:pt-20">
        <div className="grid gap-12 border-b border-cream/10 pb-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <a
              href="#inicio"
              className="inline-flex rounded-lg focus-visible:outline-cream"
              aria-label="GALIA, volver al inicio"
            >
              <Logo variant="cream" className="h-12 sm:h-14" />
            </a>
            <p className="serif-accent mt-7 max-w-xs text-2xl leading-snug text-cream/90 sm:text-[1.8rem]">
              Donde hay café, hay Galia.
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/60">
              Café de especialidad, productos seleccionados y un espacio para
              trabajar, reunirse y disfrutar.
            </p>
            <p className="mt-7 font-mono text-[8px] uppercase tracking-[0.2em] text-cream/60">
              Cafetería · Café de especialidad
            </p>
          </div>

          <nav
            aria-label="Explora GALIA"
            className="lg:col-span-2 lg:col-start-7"
          >
            <p className="micro-label text-cream/60">Explora</p>
            <ul className="mt-5 space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.href + link.label}>
                  <a
                    href={link.href}
                    className="inline-block text-sm text-cream/60 transition-all duration-300 hover:-translate-y-px hover:text-cream"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Encuéntranos" className="lg:col-span-2">
            <p className="micro-label text-cream/60">Encuéntranos</p>
            <ul className="mt-5 space-y-3">
              {findLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-block text-sm text-cream/60 transition-all duration-300 hover:-translate-y-px hover:text-cream"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <p className="micro-label text-cream/60">Síguenos</p>
            <ul className="mt-5 space-y-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-sm text-cream/60 transition-all duration-300 hover:-translate-y-px hover:text-cream"
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {label}
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-sm text-cream/60">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {label}
                      <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-cream/60">
                        Pronto
                      </span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
            {!contact.whatsappNumber ? (
              <p className="mt-5 max-w-[11rem] text-[10px] leading-relaxed text-cream/60">
                WhatsApp se activará cuando esté confirmado.
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col gap-5 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-cream/60">
            © 2026 GALIA. Todos los derechos reservados.
          </p>
          <div className="flex items-center justify-between gap-6 sm:justify-end">
            <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-cream/60">
              Hecho para disfrutar
            </span>
            <a
              href="#inicio"
              aria-label="Volver al inicio"
              className="group grid h-10 w-10 place-items-center rounded-full border border-cream/20 text-cream/60 transition-all duration-300 hover:border-cream hover:bg-cream hover:text-chocolate"
            >
              <ArrowUp
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
