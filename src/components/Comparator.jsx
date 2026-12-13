import { useEffect, useRef } from "react";
import { BeanIcon } from "./BrandElements";
import { unsplashImages } from "../data/site";
import { gsap } from "../lib/gsap";
import SectionIntro from "./SectionIntro";

const everyday = [
  "Una pausa cotidiana.",
  "Un café cualquiera.",
  "Un espacio funcional.",
];

const galia = [
  "Un momento para disfrutar.",
  "Café de especialidad.",
  "Un espacio para compartir.",
];

export default function Comparator() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".comparison-neutral", {
          opacity: 0,
          y: 32,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".comparison-grid",
            start: "top 78%",
            once: true,
          },
        });

        gsap.from(".comparison-warm", {
          opacity: 0,
          x: 64,
          duration: 1.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".comparison-grid",
            start: "top 78%",
            once: true,
          },
        });

        gsap.from(".comparison-glow", {
          opacity: 0,
          scale: 0.75,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".comparison-grid",
            start: "top 75%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="comparador"
      aria-labelledby="comparador-title"
      className="relative overflow-hidden bg-ivory py-24 sm:py-28 lg:py-36"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute right-0 top-0 h-full w-[48%] bg-gradient-to-l from-cream/80 to-transparent" />
        <span className="absolute left-6 top-10 hidden font-mono text-[9px] uppercase tracking-[0.2em] text-espresso/65 xl:block">
          06 · Dos maneras de entender una pausa
        </span>
      </div>

      <div className="container-editorial relative">
        <div className="mx-auto max-w-3xl text-center">
          <SectionIntro
            index="06"
            eyebrow="El contraste"
            titleId="comparador-title"
            align="center"
            title={
              <>
                El mismo momento,{" "}
                <em className="serif-accent text-chocolate">otra forma</em> de
                vivirlo.
              </>
            }
            description="Dos maneras de entender una pausa. La diferencia está en cómo se vive."
          />
        </div>

        <div className="comparison-grid relative mt-14 grid gap-5 md:grid-cols-2 md:gap-6 lg:mt-16">
          <div className="comparison-neutral deal-card relative border border-espresso/10 bg-[#F1F0EA]">
            <div className="relative aspect-[16/9] overflow-hidden">
              <img
                src={unsplashImages.darkCoffee}
                alt="Taza de café sola sobre una mesa neutra, fotografía de inspiración"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover grayscale-[85%] contrast-[0.92] brightness-[0.98]"
              />
              <div
                className="absolute inset-0 bg-[#F1F0EA]/25"
                aria-hidden="true"
              />
              <span className="tag absolute left-4 top-4 border-espresso/15 bg-[#F1F0EA]/85 text-espresso/65 backdrop-blur-md">
                Lo habitual
              </span>
            </div>

            <div className="p-6 sm:p-8 lg:p-9">
              <p className="micro-label text-espresso/65">Una pausa</p>
              <h3 className="mt-3 font-serif text-[clamp(1.8rem,3vw,2.5rem)] italic leading-tight text-espresso/75">
                El café de siempre
              </h3>
              <ul className="mt-7 divide-y divide-espresso/10 border-y border-espresso/10">
                {everyday.map((item, index) => (
                  <li
                    key={item}
                    className="flex items-center gap-4 py-4 text-sm text-espresso/65"
                  >
                    <span className="font-mono text-[9px] tracking-[0.16em] text-espresso/65">
                      0{index + 1}
                    </span>
                    <span className="h-px w-4 bg-espresso/20" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs leading-relaxed text-espresso/65">
                Lo conocido, sin más vueltas. Una pausa que cumple.
              </p>
            </div>
          </div>

          <div className="relative isolate md:mt-6">
            <div
              className="comparison-glow pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] bg-[radial-gradient(circle_at_60%_40%,rgba(245,227,199,0.95),rgba(232,213,185,0.30)_50%,transparent_72%)] blur-2xl"
              aria-hidden="true"
            />
            <div className="comparison-warm deal-card relative border border-chocolate/15 bg-cream shadow-soft">
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src={unsplashImages.latte}
                  alt="Leche vertiéndose sobre un café de especialidad, fotografía de inspiración"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-espresso/30 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <span className="tag absolute left-4 top-4 border-chocolate/20 bg-cream/90 text-chocolate backdrop-blur-md">
                  Tu momento en GALIA
                </span>
                <span className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-cream text-chocolate shadow-soft">
                  <BeanIcon className="h-5 w-5" />
                </span>
              </div>

              <div className="p-6 sm:p-8 lg:p-9">
                <p className="micro-label text-chocolate/75">Una experiencia</p>
                <h3 className="mt-3 font-serif text-[clamp(1.8rem,3vw,2.5rem)] italic leading-tight text-chocolate">
                  Tu momento en GALIA
                </h3>
                <ul className="mt-7 divide-y divide-chocolate/12 border-y border-chocolate/12">
                  {galia.map((item, index) => (
                    <li
                      key={item}
                      className="flex items-center gap-4 py-4 text-sm font-medium text-chocolate/85"
                    >
                      <span className="font-mono text-[9px] tracking-[0.16em] text-chocolate/75">
                        0{index + 1}
                      </span>
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-chocolate/70"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-xs leading-relaxed text-chocolate/75">
                  Lo de todos los días, cuidado hasta el último detalle.
                </p>
              </div>
            </div>
          </div>

          <div
            className="pointer-events-none absolute left-1/2 top-1/2 hidden h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-chocolate/15 bg-ivory text-chocolate shadow-soft md:grid"
            aria-hidden="true"
          >
            <BeanIcon className="h-6 w-6" />
          </div>
        </div>

        <p className="mx-auto mt-12 max-w-xl text-center font-mono text-[9px] uppercase leading-relaxed tracking-[0.15em] text-espresso/65 md:mt-16">
          Una comparación de experiencias, no de marcas.
        </p>
      </div>
    </section>
  );
}
