import { useEffect, useRef } from "react";
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import { gsap } from "../lib/gsap";
import { asset } from "../lib/assets";
import { OrganicBlob, Seal } from "./BrandElements";

export default function Hero() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          defaults: { ease: "power3.out" },
        });

        timeline
          .from(".hero-eyebrow", { y: 18, autoAlpha: 0, duration: 0.7 })
          .from(
            ".hero-line, .hero-em",
            { y: 34, autoAlpha: 0, duration: 1, stagger: 0.08 },
            "-=0.35"
          )
          .from(
            ".hero-copy",
            { y: 22, autoAlpha: 0, duration: 0.8 },
            "-=0.6"
          )
          .from(
            ".hero-cta",
            { y: 18, autoAlpha: 0, duration: 0.65 },
            "-=0.5"
          )
          .from(
            ".hero-note, .hero-meta",
            { y: 14, autoAlpha: 0, duration: 0.65, stagger: 0.08 },
            "-=0.45"
          )
          .from(
            ".hero-media",
            { scale: 0.92, autoAlpha: 0, duration: 1.25 },
            0.1
          )
          .from(
            ".hero-sticker",
            { y: 18, autoAlpha: 0, duration: 0.7 },
            "-=0.55"
          )
          .from(
            ".hero-seal",
            {
              scale: 0.7,
              autoAlpha: 0,
              rotate: -24,
              duration: 1,
              ease: "back.out(1.6)",
            },
            "-=0.75"
          );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="inicio"
      aria-labelledby="hero-title"
      className="relative min-h-[100svh] overflow-hidden bg-cream"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="stripe-field absolute inset-y-0 left-0 w-[63%] opacity-70"
          style={{
            maskImage:
              "linear-gradient(105deg, rgba(0,0,0,0.9), transparent 72%)",
            WebkitMaskImage:
              "linear-gradient(105deg, rgba(0,0,0,0.9), transparent 72%)",
          }}
        />
        <OrganicBlob
          variant={2}
          filled={false}
          strokeWidth={1.1}
          className="absolute -bottom-24 -left-24 h-[390px] w-[390px] text-chocolate/15"
        />
        <div className="absolute right-0 top-0 h-full w-[46%] bg-gradient-to-l from-sand/35 to-transparent" />
        <div className="absolute left-[48%] top-[18%] h-[62%] w-px bg-gradient-to-b from-transparent via-chocolate/12 to-transparent" />
      </div>

      <div className="relative mx-auto grid max-w-[1480px] gap-10 px-4 pb-12 pt-24 sm:px-6 sm:pt-28 lg:grid-cols-[1.02fr_1fr] lg:items-center lg:gap-8 lg:px-8 lg:pb-14 lg:pt-0 xl:gap-12 xl:px-10">
        <div className="relative z-10 flex flex-col justify-center lg:min-h-[100svh] lg:pb-20 lg:pt-36">
          <div className="hero-eyebrow flex items-center gap-3">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-chocolate/30" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-chocolate" />
            </span>
            <p className="eyebrow text-chocolate/75">
              Cafetería · Café de especialidad
            </p>
            <span
              className="hidden h-px w-10 bg-chocolate/20 sm:block"
              aria-hidden="true"
            />
            <span className="hidden font-mono text-[10px] tracking-[0.16em] text-espresso/65 sm:block">
              01 / 10
            </span>
          </div>

          <h1 id="hero-title" className="hero-title mt-7 text-espresso">
            <span className="hero-line block">Hay lugares que</span>
            <span className="hero-line block">se convierten en</span>
            <span className="hero-em">tu lugar favorito.</span>
          </h1>

          <p className="hero-copy mt-7 max-w-[31rem] text-[clamp(1rem,1.2vw,1.12rem)] leading-[1.75] text-espresso/72">
            Descubre GALIA, un espacio donde el café de especialidad, los
            productos seleccionados y los buenos momentos se encuentran.
          </p>

          <div className="hero-cta mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#carta" className="btn btn-primary w-full sm:w-auto">
              <span className="btn__fill" aria-hidden="true" />
              <span className="btn__label">
                Descubrir nuestro menú
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
            <a href="#nosotros" className="btn btn-outline w-full sm:w-auto">
              <span className="btn__fill" aria-hidden="true" />
              <span className="btn__label">
                Conoce GALIA
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          </div>

          <p className="hero-note serif-accent mt-6 text-[1.02rem] text-chocolate/75">
            Detrás de cada taza, una historia.
          </p>

          <div className="hero-meta mt-12 hidden items-center justify-between gap-6 border-t border-chocolate/12 pt-5 lg:flex">
            <span className="micro-label text-espresso/65">
              Café de especialidad · GALIA
            </span>
            <a
              href="#manifiesto"
              className="group flex items-center gap-3 text-espresso/65 transition-colors duration-300 hover:text-chocolate"
              aria-label="Desliza para descubrir el manifiesto de GALIA"
            >
              <span className="micro-label">Desliza para descubrir</span>
              <span className="grid h-9 w-9 place-items-center rounded-full border border-chocolate/20 transition-transform duration-500 group-hover:translate-y-1">
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>

        <div className="hero-media relative z-10 w-full lg:flex lg:min-h-[100svh] lg:items-center lg:py-24">
          <div className="relative w-full">
            <div
              className="absolute -inset-2 translate-x-2 translate-y-2 rounded-[2.6rem] border border-chocolate/18 sm:-inset-3 sm:translate-x-3 sm:translate-y-3 sm:rounded-[3.1rem]"
              aria-hidden="true"
            />
            <div className="hero-frame group relative h-[clamp(380px,56svh,560px)] w-full overflow-hidden bg-sand lg:h-[clamp(520px,calc(100svh-12rem),820px)]">
              <img
                src={asset("/images/galia-interior-hero.webp")}
                alt="Interior conceptual de GALIA con sillones burdeos a rayas, mesas de mármol y el letrero de la marca sobre un muro verde crema"
                width="2026"
                height="1188"
                fetchPriority="high"
                className="h-full w-full object-cover object-[55%_50%] transition-transform duration-[1.4s] ease-galia group-hover:scale-[1.025]"
              />

              <div
                className="absolute inset-0 bg-gradient-to-t from-espresso/65 via-espresso/5 to-espresso/10"
                aria-hidden="true"
              />

              <div className="absolute left-4 top-4 flex flex-wrap gap-2 sm:left-5 sm:top-5">
                <span className="tag glass-chip text-chocolate">
                  El espacio · GALIA
                </span>
                <span className="tag border-transparent bg-espresso/60 text-cream backdrop-blur-md">
                  Render conceptual
                </span>
              </div>

              <div className="hero-sticker absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 sm:bottom-5 sm:left-5 sm:right-5">
                <p className="glass-chip flex items-center gap-2.5 rounded-full px-3.5 py-2.5 font-mono text-[9px] uppercase tracking-[0.14em] text-chocolate sm:px-4 sm:text-[10px]">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-chocolate"
                    aria-hidden="true"
                  />
                  Donde hay café, hay Galia.
                </p>
                <a
                  href="#espacio"
                  aria-label="Descubrir la galería del espacio GALIA"
                  className="hidden h-11 w-11 shrink-0 place-items-center rounded-full bg-cream text-chocolate transition-transform duration-500 hover:scale-105 sm:grid"
                >
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <p className="absolute bottom-20 left-5 hidden font-mono text-[9px] uppercase tracking-[0.16em] text-cream/65 lg:block">
                Concepto de interior · Espacio Galia
              </p>
            </div>

            <div className="hero-seal absolute -right-2 -top-6 z-20 hidden h-24 w-24 place-items-center rounded-full bg-cream/92 p-1.5 text-chocolate shadow-soft backdrop-blur-md sm:-right-4 sm:-top-7 sm:grid sm:h-28 sm:w-28 lg:-right-5 lg:top-8">
              <Seal className="h-full w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
