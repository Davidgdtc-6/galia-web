import { useEffect, useRef, useState } from "react";
import { Coffee, Sparkles, Layers } from "lucide-react";
import { gsap } from "../lib/gsap";
import { site } from "../data/site";
import SectionIntro from "./SectionIntro";

const nodePositions = [
  { x: 190, y: 54, number: "01" },
  { x: 308, y: 258, number: "02" },
  { x: 72, y: 258, number: "03" },
];

const iconByKey = {
  especialidad: Coffee,
  seleccion: Layers,
  experiencia: Sparkles,
};

export default function Discovery() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(site.discovery[0].key);
  const activeItem =
    site.discovery.find((item) => item.key === active) || site.discovery[0];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".orbit-draw",
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            duration: 1.7,
            ease: "power2.inOut",
            stagger: 0.18,
            scrollTrigger: {
              trigger: ".orbit-figure",
              start: "top 80%",
              once: true,
            },
          }
        );

        gsap.from(".orbit-node", {
          scale: 0.3,
          opacity: 0,
          duration: 0.85,
          ease: "back.out(1.7)",
          stagger: 0.12,
          svgOrigin: "190 190",
          scrollTrigger: {
            trigger: ".orbit-figure",
            start: "top 78%",
            once: true,
          },
        });

        gsap.from(".orbit-hub", {
          scale: 0.7,
          opacity: 0,
          duration: 1,
          ease: "back.out(1.4)",
          svgOrigin: "190 190",
          scrollTrigger: {
            trigger: ".orbit-figure",
            start: "top 76%",
            once: true,
          },
        });

        gsap.from(".orbit-ring", {
          scale: 0.82,
          opacity: 0,
          duration: 1.2,
          ease: "power2.out",
          stagger: 0.1,
          transformOrigin: "center center",
          scrollTrigger: {
            trigger: ".orbit-figure",
            start: "top 82%",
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
      id="seleccion"
      aria-labelledby="seleccion-title"
      className="relative overflow-hidden bg-cream py-24 sm:py-28 lg:py-36"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="stripe-field absolute inset-0 opacity-30" />
        <div className="absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-sage/30 blur-3xl" />
        <span className="absolute left-8 top-8 font-mono text-[9px] uppercase tracking-[0.2em] text-espresso/65">
          05 · Selección y descubrimiento
        </span>
      </div>

      <div className="container-editorial relative grid items-center gap-14 lg:grid-cols-12 lg:gap-12 xl:gap-20">
        <div className="lg:col-span-5">
          <SectionIntro
            index="05"
            eyebrow="Selección y descubrimiento"
            titleId="seleccion-title"
            title={
              <>
                Tres señales{" "}
                <em className="serif-accent text-chocolate">de la casa.</em>
              </>
            }
          />

          <p className="section-lede mt-6 max-w-md text-espresso/68">
            No todo se explica con una etiqueta. Estos son los tres ejes que
            guían nuestra forma de elegir, preparar y recibir.
          </p>

          <div className="mt-8 max-w-md space-y-4 border-t border-espresso/12 pt-6">
            <div className="flex gap-4">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-chocolate" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-espresso/65">
                Un retrato cualitativo de aquello que hace que una visita se
                sienta como GALIA.
              </p>
            </div>
            <p className="pl-[1.375rem] font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-espresso/65">
              Sin cifras · sin puntuaciones · solo criterio
            </p>
          </div>

          <div className="mt-10 hidden items-center gap-3 lg:flex">
            <span className="h-px w-16 bg-chocolate/25" aria-hidden="true" />
            <span className="font-serif text-lg italic text-chocolate/75">
              Lo que reconocemos en cada detalle.
            </span>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="orbital-card relative overflow-hidden rounded-[2.2rem] border border-cream/12 p-5 text-cream shadow-lift sm:rounded-[2.8rem] sm:p-8 lg:p-10">
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              aria-hidden="true"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, rgba(245,227,199,0.16) 0, rgba(245,227,199,0.16) 1px, transparent 1px, transparent 42px)",
              }}
            />
            <div className="relative flex items-center justify-between gap-4 border-b border-cream/12 pb-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-cream/60">
                GALIA · Perfil de selección
              </p>
              <span className="tag border-cream/20 text-cream/60">
                Cualitativo
              </span>
            </div>

            <div className="orbit-figure relative mx-auto mt-2 w-full max-w-[390px] py-3 sm:py-5">
              <svg
                viewBox="0 0 380 380"
                className="h-auto w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="orbitGradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#F5E3C7" stopOpacity="0.7" />
                    <stop offset="55%" stopColor="#E8D5B9" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#C7D4C0" stopOpacity="0.5" />
                  </linearGradient>
                </defs>

                <g className="orbit-ring">
                  <circle
                    cx="190"
                    cy="190"
                    r="150"
                    fill="none"
                    stroke="rgba(245,227,199,0.18)"
                    strokeWidth="1"
                    strokeDasharray="2 10"
                  />
                </g>
                <circle
                  className="orbit-ring"
                  cx="190"
                  cy="190"
                  r="112"
                  fill="none"
                  stroke="rgba(245,227,199,0.11)"
                  strokeWidth="1"
                />

                <path
                  className="orbit-draw"
                  pathLength="1"
                  d="M190 54 C 282 88 326 182 308 258 C 264 334 124 334 72 258 C 22 174 90 76 190 54Z"
                  fill="none"
                  stroke="url(#orbitGradient)"
                  strokeWidth="1.2"
                  strokeDasharray="1"
                  strokeDashoffset="1"
                />
                <path
                  className="orbit-draw"
                  pathLength="1"
                  d="M190 54 C 146 144 146 244 72 258"
                  fill="none"
                  stroke="rgba(245,227,199,0.14)"
                  strokeWidth="1"
                  strokeDasharray="1"
                  strokeDashoffset="1"
                />
                <path
                  className="orbit-draw"
                  pathLength="1"
                  d="M190 54 C 234 144 234 244 308 258"
                  fill="none"
                  stroke="rgba(245,227,199,0.14)"
                  strokeWidth="1"
                  strokeDasharray="1"
                  strokeDashoffset="1"
                />

                <g className="orbit-hub">
                  <circle
                    cx="190"
                    cy="190"
                    r="42"
                    fill="rgba(245,227,199,0.06)"
                    stroke="rgba(245,227,199,0.28)"
                    strokeWidth="1"
                  />
                  <path
                    d="M204 176c-4-4-11-3-15.6 1.6-4.6 4.6-5.6 11.6-1.6 15.6 4 4 11 3 15.6-1.6 4.6-4.6 5.6-11.6 1.6-15.6Z"
                    fill="none"
                    stroke="rgba(245,227,199,0.75)"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M188 194c2.6-1.8 3.8-4.3 4.3-7.4.6-3.2 2-5.7 4.6-7.5"
                    fill="none"
                    stroke="rgba(245,227,199,0.75)"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </g>

                <text
                  x="190"
                  y="247"
                  textAnchor="middle"
                  fill="rgba(245,227,199,0.34)"
                  fontFamily="'Source Code Pro', monospace"
                  fontSize="7.5"
                  letterSpacing="2"
                >
                  GALIA
                </text>

                {site.discovery.map((item, index) => {
                  const node = nodePositions[index];
                  const isActive = active === item.key;
                  return (
                    <g
                      key={item.key}
                      className="orbit-node"
                      onMouseEnter={() => setActive(item.key)}
                      onClick={() => setActive(item.key)}
                      style={{ cursor: "pointer" }}
                    >
                      <g className="orbital-node">
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r="28"
                          fill={isActive ? "#F5E3C7" : "rgba(53,24,15,0.72)"}
                          stroke={
                            isActive
                              ? "rgba(245,227,199,1)"
                              : "rgba(245,227,199,0.3)"
                          }
                          strokeWidth="1"
                          style={{ transition: "fill 0.35s ease, stroke 0.35s ease" }}
                        />
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r="35"
                          fill="none"
                          stroke={
                            isActive
                              ? "rgba(245,227,199,0.28)"
                              : "rgba(245,227,199,0.08)"
                          }
                          strokeWidth="1"
                          style={{ transition: "stroke 0.35s ease" }}
                        />
                        <text
                          x={node.x}
                          y={node.y + 3.5}
                          textAnchor="middle"
                          fill={isActive ? "#672715" : "rgba(245,227,199,0.65)"}
                          fontFamily="'Source Code Pro', monospace"
                          fontSize="9.5"
                          letterSpacing="1"
                          style={{ transition: "fill 0.35s ease" }}
                        >
                          {node.number}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="relative grid grid-cols-3 gap-2 border-t border-cream/12 pt-4">
              {site.discovery.map((item) => {
                const Icon = iconByKey[item.key] || Coffee;
                const isActive = active === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setActive(item.key)}
                    aria-pressed={isActive}
                    className={`group flex flex-col items-start gap-2 rounded-xl border px-3 py-3 text-left transition-all duration-300 sm:flex-row sm:items-center ${
                      isActive
                        ? "border-cream/35 bg-cream/10"
                        : "border-transparent hover:border-cream/15 hover:bg-cream/5"
                    }`}
                  >
                    <Icon
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isActive ? "text-cream" : "text-cream/60"
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`font-mono text-[8px] uppercase leading-tight tracking-[0.12em] sm:text-[9px] ${
                        isActive ? "text-cream/85" : "text-cream/60"
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              key={active}
              className="relative mt-4 min-h-[122px] animate-fade-up rounded-2xl bg-cream/[0.06] p-4 sm:p-5"
              aria-live="polite"
            >
              <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-cream/60">
                Dimensión cualitativa
              </p>
              <h3 className="mt-2 font-serif text-[clamp(1.35rem,2.5vw,1.8rem)] italic leading-snug text-cream">
                {activeItem.short}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/65">
                {activeItem.copy}
              </p>
            </div>

            <p className="relative mt-4 font-mono text-[8px] uppercase tracking-[0.16em] text-cream/60">
              Retrato cualitativo · sin métricas ni puntuaciones
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
