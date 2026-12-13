import { useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Instagram,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { site, whatsappUrl } from "../data/site";
import Dialog from "./Dialog";
import SectionIntro from "./SectionIntro";

const iconMap = {
  whatsapp: MessageCircle,
  carta: BookOpen,
  instagram: Instagram,
  ubicacion: MapPin,
};

export default function ContactSection() {
  const [pending, setPending] = useState(null);
  const { contact } = site;
  const whatsappHref = whatsappUrl();

  const cards = [
    {
      key: "whatsapp",
      title: "WhatsApp",
      action: "Hablemos",
      description: "Conversemos sobre tu próxima visita.",
      href: whatsappHref,
      external: true,
      status: whatsappHref ? "Canal oficial" : "Canal en preparación",
      pendingCopy:
        "El número oficial de WhatsApp se integrará aquí cuando esté confirmado. Mientras tanto, puedes explorar la carta y el espacio GALIA.",
    },
    {
      key: "carta",
      title: "La carta",
      action: "Ver la carta",
      description: "Descubre la selección completa de GALIA.",
      href: "#carta",
      external: false,
      status: "Carta informativa",
    },
    {
      key: "instagram",
      title: "Instagram",
      action: "Síguenos",
      description: "Los detalles de GALIA, un poco más cerca.",
      href: contact.instagramUrl || "",
      external: true,
      status: contact.instagramUrl ? "Cuenta oficial" : "Cuenta en preparación",
      pendingCopy:
        "La cuenta oficial de Instagram se integrará aquí cuando esté disponible. No enlazamos perfiles provisionales.",
    },
    {
      key: "ubicacion",
      title: "Ubicación",
      action: "Cómo llegar",
      description: "Encuentra el camino hacia tu próximo café.",
      href: contact.mapsUrl || "#visitanos",
      external: Boolean(contact.mapsUrl),
      status: contact.mapsUrl ? "Google Maps" : "Información en preparación",
    },
  ];

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-title"
      className="on-dark relative overflow-hidden bg-espresso py-24 text-cream sm:py-28 lg:py-36"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="stripe-field-warm absolute inset-0 opacity-30" />
        <div className="absolute -left-32 top-10 h-[460px] w-[460px] rounded-full border border-cream/8" />
        <div className="absolute -left-16 top-24 h-[300px] w-[300px] rounded-full border border-cream/8" />
        <div className="absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_80%_20%,rgba(245,227,199,0.09),transparent_60%)]" />
      </div>

      <div className="container-editorial relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionIntro
            index="10"
            eyebrow="Contacto"
            titleId="contacto-title"
            dark
            title={
              <>
                Cuatro formas de{" "}
                <em className="serif-accent text-cream">acercarte.</em>
              </>
            }
          />
          <p className="max-w-sm text-sm leading-relaxed text-cream/60 lg:pb-2 lg:text-right">
            Elige el canal que prefieras. Todos los caminos llevan a GALIA.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-reveal-group>
          {cards.map((card, index) => {
            const Icon = iconMap[card.key];
            const isLink = Boolean(card.href);
            const inner = (
              <>
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-cream/15 bg-cream/6 text-cream transition-all duration-500 group-hover:border-chocolate group-hover:bg-chocolate group-hover:text-cream">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[9px] tracking-[0.16em] text-cream/60 transition-colors duration-500 group-hover:text-chocolate/75">
                    0{index + 1}
                  </span>
                </div>

                <div className="mt-10">
                  <p className="micro-label text-cream/60 transition-colors duration-500 group-hover:text-chocolate/75">
                    {card.title}
                  </p>
                  <h3 className="mt-2 flex items-center justify-between gap-3 font-serif text-2xl italic leading-tight text-cream transition-colors duration-500 group-hover:text-chocolate">
                    {card.action}
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 sm:-translate-x-2"
                      aria-hidden="true"
                    />
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-cream/60 transition-colors duration-500 group-hover:text-espresso/65">
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-2 border-t border-cream/10 pt-4 transition-colors duration-500 group-hover:border-chocolate/12">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      card.status.includes("preparación")
                        ? "bg-sand/50"
                        : "bg-sage"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-cream/60 transition-colors duration-500 group-hover:text-chocolate/75">
                    {card.status}
                  </span>
                </div>
              </>
            );

            const sharedClassName =
              "group flex min-h-[250px] flex-col rounded-[1.7rem] border border-cream/12 bg-cream/[0.045] p-5 text-left transition-all duration-500 ease-galia hover:-translate-y-1.5 hover:border-cream hover:bg-cream sm:p-6";

            return (
              <div key={card.key} data-reveal-item>
                {isLink ? (
                  <a
                    href={card.href}
                    target={card.external ? "_blank" : undefined}
                    rel={card.external ? "noopener noreferrer" : undefined}
                    className={sharedClassName}
                  >
                    {inner}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setPending(card)}
                    aria-haspopup="dialog"
                    className={`${sharedClassName} w-full`}
                  >
                    {inner}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-cream/10 pt-5 sm:flex-row sm:items-center">
          <p className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.15em] text-cream/60">
            Instagram ya está activo. Los demás canales se sumarán cuando estén
            confirmados.
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-cream/60">
            Sin enlaces provisionales
          </p>
        </div>
      </div>

      <Dialog
        open={Boolean(pending)}
        onClose={() => setPending(null)}
        labelledBy="channel-dialog-title"
        panelClassName="max-w-md bg-ivory p-7 sm:p-8"
      >
        {pending ? (
          <>
            <span className="grid h-12 w-12 place-items-center rounded-full bg-cream text-chocolate">
              {(() => {
                const Icon = iconMap[pending.key];
                return <Icon className="h-5 w-5" aria-hidden="true" />;
              })()}
            </span>
            <p className="micro-label mt-5 text-chocolate/75">{pending.title}</p>
            <h3
              id="channel-dialog-title"
              className="mt-2 font-serif text-3xl italic leading-tight text-espresso"
            >
              Este canal está en preparación.
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-espresso/65">
              {pending.pendingCopy}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#carta"
                onClick={() => setPending(null)}
                className="btn btn-primary btn-sm"
              >
                <span className="btn__fill" aria-hidden="true" />
                <span className="btn__label">Explorar el menú</span>
              </a>
              <button
                type="button"
                onClick={() => setPending(null)}
                className="btn btn-outline btn-sm"
              >
                <span className="btn__fill" aria-hidden="true" />
                <span className="btn__label">Entendido</span>
              </button>
            </div>
          </>
        ) : (
          <span id="channel-dialog-title" className="sr-only">
            Canal en preparación
          </span>
        )}
      </Dialog>
    </section>
  );
}
