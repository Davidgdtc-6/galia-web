import { useState } from "react";
import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { site } from "../data/site";
import Dialog from "./Dialog";
import Logo from "./Logo";
import SectionIntro from "./SectionIntro";

function MapPlaceholder() {
  return (
    <div className="map-canvas relative h-full min-h-[420px] w-full overflow-hidden">
      <svg
        viewBox="0 0 680 560"
        fill="none"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      >
        <path
          d="M-20 120C100 130 150 190 260 180s180-90 310-58 150 20 170 8"
          stroke="rgba(103,39,21,0.14)"
          strokeWidth="22"
        />
        <path
          d="M-20 120C100 130 150 190 260 180s180-90 310-58 150 20 170 8"
          stroke="rgba(250,250,247,0.7)"
          strokeWidth="2"
          strokeDasharray="6 10"
        />
        <path
          d="M85 560c10-140 70-190 120-250s70-150 50-260"
          stroke="rgba(103,39,21,0.11)"
          strokeWidth="17"
        />
        <path
          d="M460 580c-30-100 20-170 100-230s100-150 80-240"
          stroke="rgba(103,39,21,0.1)"
          strokeWidth="13"
        />
        <path
          d="M-30 390c140-20 220 10 320 80s190 90 420 60"
          stroke="rgba(103,39,21,0.08)"
          strokeWidth="12"
        />
        <circle cx="510" cy="120" r="94" fill="rgba(199,212,192,0.45)" />
        <circle cx="122" cy="450" r="76" fill="rgba(199,212,192,0.35)" />
        <circle cx="510" cy="120" r="40" fill="none" stroke="rgba(103,39,21,0.1)" />
        <path
          d="M280 280 C 330 240 380 260 420 300 S 390 380 330 360"
          stroke="rgba(103,39,21,0.45)"
          strokeWidth="1.5"
          strokeDasharray="4 7"
        />
        <circle cx="280" cy="280" r="4" fill="rgba(103,39,21,0.55)" />
        <circle cx="330" cy="360" r="4" fill="rgba(103,39,21,0.3)" />
      </svg>

      <span className="absolute left-5 top-5 font-mono text-[9px] uppercase tracking-[0.16em] text-chocolate/75">
        Mapa · Galia
      </span>
      <span className="tag absolute right-5 top-5 border-chocolate/15 bg-cream/80 text-chocolate/75">
        Pendiente de ubicación
      </span>

      <div className="absolute inset-0 grid place-items-center p-6">
        <div className="relative w-full max-w-[290px] -rotate-1 rounded-[1.6rem] border border-chocolate/15 bg-ivory/95 p-6 text-center shadow-lift backdrop-blur-sm">
          <span className="absolute -top-4 left-1/2 grid h-9 w-9 -translate-x-1/2 place-items-center rounded-full bg-chocolate text-cream shadow-md">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-chocolate" aria-hidden="true" />
          </span>
          <Logo className="mx-auto mt-2 h-10 w-auto" />
          <p className="mt-4 font-serif text-lg italic text-chocolate">
            Aquí nos vas a encontrar.
          </p>
          <div className="mx-auto my-3 h-px w-10 bg-chocolate/20" aria-hidden="true" />
          <p className="font-mono text-[8px] uppercase leading-relaxed tracking-[0.16em] text-espresso/65">
            Dirección por confirmar
          </p>
        </div>
      </div>

      <div className="absolute inset-x-5 bottom-5">
        <p className="font-mono text-[8px] uppercase tracking-[0.15em] text-chocolate/75">
          Google Maps
        </p>
        <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.13em] text-chocolate/75">
          Integración pendiente
        </p>
      </div>
    </div>
  );
}

export default function VisitSection() {
  const [infoOpen, setInfoOpen] = useState(false);
  const { contact } = site;

  const address = [contact.address, contact.district]
    .filter(Boolean)
    .join(", ");
  const hasMap = Boolean(contact.mapsUrl);
  const hasContact = Boolean(contact.phone || contact.email);

  return (
    <section
      id="visitanos"
      aria-labelledby="visitanos-title"
      className="relative overflow-hidden bg-cream py-24 sm:py-28 lg:py-36"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="stripe-field absolute inset-0 opacity-25" />
        <div className="absolute -right-24 top-20 h-[380px] w-[380px] rounded-full bg-sage/20 blur-3xl" />
      </div>

      <div className="container-editorial relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionIntro
            index="09"
            eyebrow="Visítanos"
            titleId="visitanos-title"
            title={
              <>
                Nos vemos en{" "}
                <em className="serif-accent text-chocolate">GALIA.</em>
              </>
            }
          />
          <div className="lg:pb-2 lg:text-right">
            <p className="serif-accent text-xl leading-snug text-chocolate/75">
              Tu próximo café favorito te espera.
            </p>
            <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.15em] text-espresso/65">
              Ubicación y horarios oficiales, próximamente
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-7">
          <div className="flex flex-col rounded-[2.2rem] border border-espresso/10 bg-ivory p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-espresso/10 pb-5">
              <div>
                <p className="micro-label text-chocolate/75">La visita</p>
                <h3 className="mt-2 text-xl font-medium tracking-[-0.03em] text-espresso">
                  Todo lo que necesitas saber.
                </h3>
              </div>
              <span className="tag border-chocolate/15 text-chocolate/75">
                Por confirmar
              </span>
            </div>

            <div className="mt-2">
              <div className="flex gap-4 border-b border-espresso/10 py-5">
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cream text-chocolate">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="field-label">Dirección</p>
                  <p className={`mt-1 text-sm ${address ? "text-espresso/75" : "font-serif italic text-espresso/65"}`}>
                    {address || "Dirección por confirmar"}
                  </p>
                </div>
              </div>

              <div className="flex gap-4 border-b border-espresso/10 py-5">
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cream text-chocolate">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="field-label">Horarios</p>
                  <p className={`mt-1 text-sm ${contact.hours ? "text-espresso/75" : "font-serif italic text-espresso/65"}`}>
                    {contact.hours || "Horarios por confirmar"}
                  </p>
                </div>
              </div>

              <div className="flex gap-4 py-5">
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cream text-chocolate">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="field-label">Contacto</p>
                  {hasContact ? (
                    <div className="mt-1 space-y-1 text-sm text-espresso/75">
                      {contact.phone ? (
                        <a
                          href={`tel:${contact.phone.replace(/\s/g, "")}`}
                          className="block underline-offset-4 hover:underline"
                        >
                          {contact.phone}
                        </a>
                      ) : null}
                      {contact.email ? (
                        <a
                          href={`mailto:${contact.email}`}
                          className="block underline-offset-4 hover:underline"
                        >
                          {contact.email}
                        </a>
                      ) : null}
                    </div>
                  ) : (
                    <p className="mt-1 font-serif text-sm italic text-espresso/65">
                      Datos de contacto por confirmar
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-auto flex flex-col gap-3 pt-4 sm:flex-row">
              {hasMap ? (
                <a
                  href={contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm flex-1"
                >
                  <span className="btn__fill" aria-hidden="true" />
                  <span className="btn__label">
                    Cómo llegar
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setInfoOpen(true)}
                  className="btn btn-primary btn-sm flex-1"
                  aria-haspopup="dialog"
                >
                  <span className="btn__fill" aria-hidden="true" />
                  <span className="btn__label">
                    Cómo llegar
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              )}
              <a href="#contacto" className="btn btn-outline btn-sm flex-1">
                <span className="btn__fill" aria-hidden="true" />
                <span className="btn__label">Ver contacto</span>
              </a>
            </div>

            <p className="mt-4 text-[11px] leading-relaxed text-espresso/65">
              La dirección, los horarios y el mapa oficial se integrarán aquí
              cuando estén confirmados. No mostramos ubicaciones de referencia.
            </p>
          </div>

          <div className="overflow-hidden rounded-[2.2rem] border border-espresso/10 bg-[#EFE0C8] shadow-soft">
            {contact.mapsEmbedUrl ? (
              <iframe
                src={contact.mapsEmbedUrl}
                title="Ubicación de GALIA en Google Maps"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[420px] w-full border-0"
                allowFullScreen
              />
            ) : (
              <MapPlaceholder />
            )}
          </div>
        </div>
      </div>

      <Dialog
        open={infoOpen}
        onClose={() => setInfoOpen(false)}
        labelledBy="visit-dialog-title"
        panelClassName="max-w-md bg-ivory p-7 sm:p-8"
      >
        <span className="grid h-12 w-12 place-items-center rounded-full bg-cream text-chocolate">
          <MapPin className="h-5 w-5" aria-hidden="true" />
        </span>
        <p className="micro-label mt-5 text-chocolate/75">Ubicación</p>
        <h3
          id="visit-dialog-title"
          className="mt-2 font-serif text-3xl italic leading-tight text-espresso"
        >
          La ubicación está en camino.
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-espresso/65">
          La dirección oficial de GALIA aún no está integrada en la web. En
          cuanto esté disponible, el botón “Cómo llegar” abrirá directamente
          Google Maps con la ruta exacta.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="#contacto"
            onClick={() => setInfoOpen(false)}
            className="btn btn-primary btn-sm"
          >
            <span className="btn__fill" aria-hidden="true" />
            <span className="btn__label">Ver formas de contacto</span>
          </a>
          <button
            type="button"
            onClick={() => setInfoOpen(false)}
            className="btn btn-outline btn-sm"
          >
            <span className="btn__fill" aria-hidden="true" />
            <span className="btn__label">Entendido</span>
          </button>
        </div>
      </Dialog>
    </section>
  );
}
