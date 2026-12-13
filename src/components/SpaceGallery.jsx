import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { site } from "../data/site";
import Dialog from "./Dialog";
import SectionIntro from "./SectionIntro";

export default function SpaceGallery() {
  const [activeIndex, setActiveIndex] = useState(null);
  const activeItem =
    activeIndex === null ? null : site.gallery[activeIndex];

  const next = () =>
    setActiveIndex((current) => (current + 1) % site.gallery.length);
  const previous = () =>
    setActiveIndex(
      (current) => (current - 1 + site.gallery.length) % site.gallery.length
    );

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previous();
    }
  };

  return (
    <section
      id="espacio"
      aria-labelledby="espacio-title"
      className="relative overflow-hidden bg-ivory py-24 sm:py-28 lg:py-36"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-32 top-24 h-[420px] w-[420px] rounded-full border border-chocolate/8" />
        <div className="absolute -left-20 top-36 h-[300px] w-[300px] rounded-full border border-chocolate/8" />
        <span className="writing-vertical absolute right-3 top-1/3 hidden font-mono text-[9px] uppercase tracking-[0.24em] text-espresso/65 xl:block">
          El espacio · Proyecto de interior
        </span>
      </div>

      <div className="container-editorial relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionIntro
            index="08"
            eyebrow="El espacio"
            titleId="espacio-title"
            title={
              <>
                Un lugar para{" "}
                <em className="serif-accent text-chocolate">quedarte.</em>
              </>
            }
          />
          <div className="max-w-xs lg:pb-1 lg:text-right">
            <p className="serif-accent text-xl leading-snug text-chocolate/75">
              Ven por el café. Quédate por el momento.
            </p>
            <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.15em] text-espresso/65">
              Renders conceptuales del espacio
            </p>
          </div>
        </div>

        <div
          className="masonry mt-12 sm:mt-14"
          data-reveal-group
        >
          {site.gallery.map((image, index) => (
            <figure key={image.src} className="masonry-item" data-reveal-item>
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="image-zoom group relative block w-full overflow-hidden rounded-[1.4rem] bg-sand text-left focus-visible:outline-offset-4 sm:rounded-[1.7rem]"
              >
                <span className="sr-only">Ampliar imagen: </span>
                <div
                  className="relative overflow-hidden"
                  style={{ aspectRatio: image.ratio }}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-espresso/0 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95"
                    aria-hidden="true"
                  />
                  <span className="tag absolute left-3 top-3 border-cream/25 bg-espresso/45 text-[8px] text-cream backdrop-blur-md sm:left-4 sm:top-4">
                    Render conceptual
                  </span>
                  <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-cream/90 text-chocolate opacity-0 transition-all duration-500 group-hover:rotate-90 group-hover:opacity-100 sm:right-4 sm:top-4">
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>

                  <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3 sm:inset-x-4 sm:bottom-4">
                    <div>
                      <p className="font-mono text-[8px] uppercase tracking-[0.15em] text-cream/60">
                        0{index + 1} / Espacio Galia
                      </p>
                      <p className="mt-1 font-serif text-base italic leading-snug text-cream sm:text-lg">
                        {image.caption}
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            </figure>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-5 border-t border-espresso/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-lg text-xs leading-relaxed text-espresso/65">
            Imágenes conceptuales del proyecto de interior. Las fotografías
            oficiales del establecimiento se incorporarán próximamente.
          </p>
          <a
            href="#visitanos"
            className="group inline-flex items-center gap-3 text-sm font-medium text-chocolate transition-transform duration-300 hover:-translate-y-px"
          >
            Planea tu visita
            <span className="grid h-9 w-9 place-items-center rounded-full border border-chocolate/25 transition-colors duration-300 group-hover:bg-chocolate group-hover:text-cream">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>

      <Dialog
        open={activeIndex !== null}
        onClose={() => setActiveIndex(null)}
        labelledBy="gallery-dialog-title"
        panelClassName="lightbox-panel max-w-[1180px]"
        closeClassName="!bg-cream !text-chocolate"
        onKeyDown={handleKeyDown}
      >
        {activeItem ? (
          <div className="relative">
            <div className="relative flex max-h-[72svh] min-h-[240px] items-center justify-center overflow-hidden bg-espresso">
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="max-h-[72svh] w-full object-contain"
              />
              <button
                type="button"
                onClick={previous}
                aria-label="Imagen anterior"
                className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-cream/25 bg-espresso/55 text-cream backdrop-blur-md transition-colors duration-300 hover:bg-cream hover:text-chocolate sm:left-5 sm:h-12 sm:w-12"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Imagen siguiente"
                className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-cream/25 bg-espresso/55 text-cream backdrop-blur-md transition-colors duration-300 hover:bg-cream hover:text-chocolate sm:right-5 sm:h-12 sm:w-12"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-end justify-between gap-5 px-5 py-5 sm:px-7 sm:py-6">
              <div>
                <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-cream/60">
                  Render conceptual · Espacio Galia
                </p>
                <h3
                  id="gallery-dialog-title"
                  className="mt-2 font-serif text-xl italic leading-snug text-cream sm:text-2xl"
                >
                  {activeItem.caption}
                </h3>
              </div>
              <p className="shrink-0 font-mono text-[10px] tracking-[0.15em] text-cream/60">
                0{activeIndex + 1} / 0{site.gallery.length}
              </p>
            </div>
          </div>
        ) : (
          <span id="gallery-dialog-title" className="sr-only">
            Galería del espacio GALIA
          </span>
        )}
      </Dialog>
    </section>
  );
}
