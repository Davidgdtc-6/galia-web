import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Armchair,
  Coffee,
  Croissant,
  Pause,
  Play,
} from "lucide-react";
import { gsap, prefersReducedMotion } from "../lib/gsap";
import { site } from "../data/site";
import SectionIntro from "./SectionIntro";

const iconMap = {
  coffee: Coffee,
  croissant: Croissant,
  armchair: Armchair,
};

const cardBackgrounds = ["bg-ivory", "bg-cream", "bg-ivory"];

export default function ExperienceDeck() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const deckRef = useRef(null);
  const cardsRef = useRef([]);
  const total = site.experience.length;
  const paused = !playing || hovered || focused;

  useEffect(() => {
    if (paused) return undefined;
    const interval = window.setInterval(() => {
      setActive((current) => (current + 1) % total);
    }, 3000);
    return () => window.clearInterval(interval);
  }, [paused, total]);

  useEffect(() => {
    const cards = cardsRef.current.filter(Boolean);
    const compact =
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 639px)").matches;
    const reduced = prefersReducedMotion();

    cards.forEach((card, index) => {
      const position = (index - active + total) % total;
      const horizontal = compact ? 2.4 : 3.1;

      gsap.to(card, {
        xPercent: position * horizontal,
        y: position * (compact ? 14 : 20),
        rotate: position === 0 ? -1.2 : position * 2.8,
        scale: 1 - position * 0.045,
        duration: reduced ? 0.001 : 1.05,
        ease: reduced ? "none" : "elastic.out(1, 0.82)",
        overwrite: true,
        transformOrigin: "center center",
      });
    });
  }, [active, total]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(deckRef.current, {
          y: 54,
          opacity: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: deckRef.current,
            start: "top 82%",
            once: true,
          },
        });
      });
    }, deckRef);

    return () => ctx.revert();
  }, []);

  const goTo = (index) => {
    setActive((index + total) % total);
    setPlaying(false);
  };

  const togglePlaying = () => {
    setPlaying((current) => !current);
  };

  return (
    <section
      id="experiencia"
      aria-labelledby="experiencia-title"
      className="relative overflow-hidden bg-cream py-24 sm:py-28 lg:py-36"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="stripe-field absolute inset-0 opacity-35" />
        <div className="absolute -left-48 top-1/3 h-[560px] w-[560px] rounded-full bg-sage/25 blur-3xl" />
        <div className="absolute -right-40 bottom-0 h-[520px] w-[520px] rounded-full bg-sand/60 blur-3xl" />
        <span className="absolute right-8 top-10 font-mono text-[9px] uppercase tracking-[0.2em] text-espresso/65">
          Pilar a pilar · Galia
        </span>
      </div>

      <div className="container-editorial relative">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8 xl:gap-16">
          <div className="lg:col-span-5">
            <SectionIntro
              index="03"
              eyebrow="Experiencia Galia"
              titleId="experiencia-title"
              title={
                <>
                  Cada detalle tiene su{" "}
                  <em className="serif-accent text-chocolate">momento.</em>
                </>
              }
            />

            <p className="section-lede mt-6 max-w-md text-espresso/68">
              Tres pilares, una misma idea: que cada visita se sienta como debe
              sentirse. Sin prisa, con buen café y el espacio justo para
              quedarte.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => goTo(active - 1)}
                aria-label="Pilar anterior"
                className="grid h-11 w-11 place-items-center rounded-full border border-chocolate/25 text-chocolate transition-all duration-300 hover:bg-chocolate hover:text-cream"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => goTo(active + 1)}
                aria-label="Pilar siguiente"
                className="grid h-11 w-11 place-items-center rounded-full border border-chocolate/25 text-chocolate transition-all duration-300 hover:bg-chocolate hover:text-cream"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="ml-1 font-mono text-[11px] tracking-[0.16em] text-espresso/65">
                0{active + 1} <span className="text-espresso/65">/</span> 0{total}
              </span>
              <button
                type="button"
                onClick={togglePlaying}
                aria-label={
                  playing ? "Pausar rotación automática" : "Reanudar rotación automática"
                }
                className="ml-auto grid h-11 w-11 place-items-center rounded-full border border-chocolate/20 text-chocolate/75 transition-all duration-300 hover:border-chocolate hover:text-chocolate sm:ml-0"
              >
                {playing ? (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>

            <div className="mt-8 hidden items-center gap-3 lg:flex">
              {site.experience.map((item, index) => (
                <button
                  key={item.number}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={`Ver pilar ${item.number}: ${item.title}`}
                  aria-current={active === index ? "true" : undefined}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    active === index
                      ? "w-10 bg-chocolate"
                      : "w-4 bg-chocolate/20 hover:bg-chocolate/40"
                  }`}
                />
              ))}
              <span className="ml-2 font-mono text-[9px] uppercase tracking-[0.16em] text-espresso/65">
                Selección de la casa
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-4 xl:pl-10">
            <div
              ref={deckRef}
              className="relative mx-auto max-w-[470px] pt-4"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              onFocusCapture={() => setFocused(true)}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setFocused(false);
                }
              }}
            >
              <div
                className="relative h-[540px] sm:h-[570px]"
                aria-roledescription="carrusel"
                aria-label="Los tres pilares de la experiencia GALIA"
              >
                {site.experience.map((item, index) => {
                  const Icon = iconMap[item.icon] || Coffee;
                  const position = (index - active + total) % total;
                  const isActive = position === 0;

                  return (
                    <article
                      key={item.number}
                      ref={(node) => {
                        cardsRef.current[index] = node;
                      }}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 flex flex-col overflow-hidden rounded-[2.2rem] border border-espresso/10 shadow-lift ${
                        cardBackgrounds[index % cardBackgrounds.length]
                      }`}
                      style={{ zIndex: total - position }}
                    >
                      <div className="relative h-[53%] overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.alt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                        <div
                          className="absolute inset-0 bg-gradient-to-t from-espresso/45 via-transparent to-transparent"
                          aria-hidden="true"
                        />
                        <div className="absolute inset-x-5 top-5 flex items-center justify-between gap-3">
                          <span className="tag glass-chip text-chocolate">
                            Pilar {item.number}
                          </span>
                          {item.tag ? (
                            <span className="tag border-transparent bg-espresso/65 text-cream backdrop-blur-md">
                              {item.tag}
                            </span>
                          ) : null}
                        </div>
                        <span className="absolute bottom-5 right-5 grid h-12 w-12 place-items-center rounded-full bg-cream text-chocolate shadow-soft">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col p-6 sm:p-8">
                        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-espresso/65">
                          GALIA · Experiencia
                        </p>
                        <h3 className="mt-3 text-[clamp(1.4rem,2.2vw,1.8rem)] font-medium leading-tight tracking-[-0.03em] text-espresso">
                          {item.title}
                        </h3>
                        <p className="mt-3 max-w-sm text-sm leading-relaxed text-espresso/65">
                          {item.description}
                        </p>

                        <div className="mt-auto flex items-center justify-between border-t border-espresso/10 pt-4">
                          <span className="micro-label text-espresso/65">
                            {item.number} / 0{total}
                          </span>
                          <span className="h-1.5 w-1.5 rounded-full bg-chocolate/50" aria-hidden="true" />
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="mt-7 flex items-center justify-between">
                <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-espresso/65">
                  Rotación automática · {playing && !hovered ? "activa" : "pausada"}
                </p>
                <div className="flex items-center gap-2 lg:hidden">
                  {site.experience.map((item, index) => (
                    <button
                      key={item.number}
                      type="button"
                      onClick={() => goTo(index)}
                      aria-label={`Ver pilar ${item.number}: ${item.title}`}
                      aria-current={active === index ? "true" : undefined}
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        active === index ? "w-8 bg-chocolate" : "w-3 bg-chocolate/20"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
