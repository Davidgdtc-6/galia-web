import { ArrowRight, ArrowUpRight } from "lucide-react";
import { unsplashImages } from "../data/site";
import { OrganicBlob, Seal } from "./BrandElements";

export default function FinalCTA() {
  return (
    <section className="relative bg-ivory py-10 sm:py-14 lg:py-16">
      <div className="container-editorial">
        <div className="on-dark relative flex min-h-[560px] items-center overflow-hidden rounded-[2.2rem] bg-chocolate shadow-lift sm:min-h-[620px] sm:rounded-[3rem] lg:min-h-[70vh]">
          <div
            className="absolute inset-0 overflow-hidden"
            data-parallax-wrap
            aria-hidden="true"
          >
            <img
              src={unsplashImages.beans}
              alt=""
              loading="lazy"
              decoding="async"
              data-parallax
              className="h-[118%] w-full object-cover opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-chocolate via-chocolate/85 to-chocolate/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-chocolate/30" />
          </div>

          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute -right-28 -top-32 h-[430px] w-[430px] rounded-full border border-cream/15" />
            <div className="absolute -right-10 -top-16 h-[280px] w-[280px] rounded-full border border-cream/10" />
            <OrganicBlob
              variant={2}
              filled={false}
              className="absolute -bottom-32 right-[12%] h-[330px] w-[330px] text-cream/10"
            />
            <span className="absolute right-6 top-7 font-mono text-[8px] uppercase tracking-[0.18em] text-cream/65 sm:right-10 sm:top-9">
              GALIA · CAFETERÍA
            </span>
          </div>

          <div className="relative z-10 w-full px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
            <div className="max-w-3xl" data-reveal-group>
              <p
                className="eyebrow mb-6 flex items-center gap-3 text-cream/65"
                data-reveal-item
              >
                <span className="h-px w-10 bg-cream/30" aria-hidden="true" />
                El próximo momento es tuyo
              </p>
              <h2
                className="text-[clamp(2.4rem,5vw,4.7rem)] font-medium leading-[1.01] tracking-[-0.045em] text-cream"
                data-reveal-item
              >
                Hay momentos que saben mejor{" "}
                <em className="serif-accent block text-cream/90 sm:inline">
                  en GALIA.
                </em>
              </h2>
              <p
                className="mt-6 max-w-lg text-[clamp(0.98rem,1.2vw,1.1rem)] leading-[1.75] text-cream/65"
                data-reveal-item
              >
                Descubre nuestro menú y encuentra tu próximo momento favorito.
              </p>
              <div
                className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
                data-reveal-item
              >
                <a href="#visitanos" className="btn btn-cream w-full sm:w-auto">
                  <span className="btn__fill" aria-hidden="true" />
                  <span className="btn__label">
                    Ven a conocernos
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>
                <a
                  href="#carta"
                  className="btn btn-outline-cream w-full sm:w-auto"
                >
                  <span className="btn__fill" aria-hidden="true" />
                  <span className="btn__label">
                    Explorar menú
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 right-8 hidden h-28 w-28 text-cream/60 lg:block">
            <Seal className="h-full w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
