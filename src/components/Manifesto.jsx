import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import { unsplashImages } from "../data/site";
import { OrganicBlob, WavyRule } from "./BrandElements";

const quote =
  "El café es mucho más que una bebida. Es el comienzo de grandes momentos.";

const words = [
  "El",
  "café",
  "es",
  "mucho",
  "más",
  "que",
  "una",
  "bebida.",
  "Es",
  "el",
  "comienzo",
  "de",
  "grandes",
];

export default function Manifesto() {
  const sectionRef = useRef(null);
  const quoteRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".manifesto-word", {
          y: 26,
          opacity: 0.05,
          duration: 0.75,
          ease: "power3.out",
          stagger: 0.045,
          scrollTrigger: {
            trigger: quoteRef.current,
            start: "top 78%",
            once: true,
          },
        });

        gsap.from(".manifesto-rule", {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: quoteRef.current,
            start: "top 70%",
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
      id="manifiesto"
      aria-labelledby="manifesto-title"
      className="relative flex min-h-[80vh] items-center overflow-hidden bg-espresso py-24 text-cream sm:py-28 lg:py-36"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src={unsplashImages.beans}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover opacity-[0.16]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/75 via-espresso/80 to-espresso" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(245,227,199,0.08),transparent_55%)]" />
        <div className="stripe-field-warm absolute inset-0 opacity-40" />
        <OrganicBlob
          variant={1}
          filled={false}
          strokeWidth={0.8}
          className="absolute -right-40 top-1/4 h-[520px] w-[520px] text-cream/10"
        />
        <span className="absolute left-[7%] top-[12%] font-serif text-[13rem] italic leading-none text-cream/[0.06]">
          “
        </span>
      </div>

      <div className="container-editorial relative z-10">
        <div className="flex items-center justify-between gap-6 border-b border-cream/15 pb-5">
          <p className="eyebrow flex items-center gap-3 text-cream/60">
            <span>01</span>
            <span className="h-px w-8 bg-cream/25" aria-hidden="true" />
            <span>Manifiesto</span>
          </p>
          <p className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-cream/60 sm:block">
            Galia · Cafetería
          </p>
        </div>

        <div className="mx-auto max-w-6xl pb-5 pt-14 text-center sm:pt-20">
          <h2
            ref={quoteRef}
            id="manifesto-title"
            aria-label={quote}
            className="font-serif text-[clamp(2.2rem,5vw,4.9rem)] font-light italic leading-[1.08] tracking-[-0.025em] text-cream/80"
          >
            <span aria-hidden="true">
              {words.map((word, index) => (
                <span className="manifesto-word inline-block" key={`${word}-${index}`}>
                  {word}
                  {index < words.length - 1 ? "\u00A0" : " "}
                </span>
              ))}
              <span className="manifesto-word inline-block text-cream">
                momentos
              </span>
              <span className="manifesto-word inline-block text-cream">.</span>
            </span>
          </h2>

          <div className="mt-12 flex flex-col items-center gap-8 sm:mt-16">
            <WavyRule className="manifesto-rule h-5 w-52 text-cream/60 sm:w-64" />
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-cream/60 sm:text-[11px]">
              Galia · Donde hay café
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
