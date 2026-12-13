import { ArrowUpRight } from "lucide-react";
import { unsplashImages } from "../data/site";
import { asset } from "../lib/assets";
import { OrganicBlob, WavyRule } from "./BrandElements";
import SectionIntro from "./SectionIntro";

const concepts = ["Café", "Selección", "Espacio"];

export default function Essence() {
  return (
    <section
      id="nosotros"
      aria-labelledby="nosotros-title"
      className="relative z-10 -mt-8 overflow-hidden rounded-t-[2rem] bg-ivory pb-24 pt-20 sm:rounded-t-[3rem] sm:pb-28 sm:pt-24 lg:pb-36 lg:pt-32"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-32 top-24 h-[520px] w-[520px] rounded-full border border-chocolate/8" />
        <div className="absolute -right-20 top-36 h-[380px] w-[380px] rounded-full border border-chocolate/8" />
        <span className="writing-vertical absolute left-3 top-1/3 hidden font-mono text-[9px] uppercase tracking-[0.28em] text-espresso/65 xl:block">
          Nuestra historia · Galia
        </span>
      </div>

      <div className="container-editorial relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10 xl:gap-16">
          <div className="lg:col-span-5 lg:pt-2">
            <SectionIntro
              index="02"
              eyebrow="Nuestra historia"
              titleId="nosotros-title"
              title={
                <>
                  Más que una <em className="serif-accent text-chocolate">cafetería.</em>
                </>
              }
            />

            <div className="mt-8 max-w-[34rem]">
              <p className="serif-accent text-[clamp(1.35rem,2vw,1.75rem)] leading-snug text-chocolate/85">
                GALIA soy yo. Pero también quiero que sea todas esas mujeres que
                un día necesitaron recordar lo fuertes, capaces y valiosas que
                son.
              </p>
              <p className="mt-5 text-[0.98rem] leading-[1.8] text-espresso/70">
                Galia es mucho más que una cafetería. Es el reflejo de mis
                sueños, de mi valentía y de mi decisión de volver a empezar.
                Nace de una parte de mí, de mi nombre, Gabriela Lisbeth, y de
                una historia que me ha enseñado que, aunque la vida cambie
                nuestros planes, nunca debemos renunciar a lo que somos capaces
                de construir.
              </p>
            </div>

            <div
              className="mt-10 grid grid-cols-3 border-y border-espresso/12 py-5"
              data-reveal-group
            >
              {concepts.map((concept, index) => (
                <div
                  key={concept}
                  className="border-r border-espresso/12 px-1 last:border-r-0 sm:px-3"
                  data-reveal-item
                >
                  <span className="font-mono text-[9px] tracking-[0.16em] text-espresso/65">
                    0{index + 1}
                  </span>
                  <p className="mt-2 text-sm font-medium tracking-[-0.01em] text-espresso/80">
                    {concept}
                  </p>
                </div>
              ))}
            </div>

            <a
              href="#carta"
              className="group mt-8 inline-flex items-center gap-3 text-sm font-medium text-chocolate transition-transform duration-300 hover:-translate-y-px"
            >
              Descubre lo que tenemos para ti
              <span className="grid h-9 w-9 place-items-center rounded-full border border-chocolate/25 transition-colors duration-300 group-hover:bg-chocolate group-hover:text-cream">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>

            <div className="mt-12 hidden items-center gap-4 lg:flex">
              <WavyRule className="h-4 w-28 text-chocolate/75" />
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-espresso/65">
                Donde hay café, hay Galia
              </p>
            </div>
          </div>

          <div className="relative lg:col-span-7" data-reveal-group>
            <OrganicBlob
              variant={1}
              className="absolute -right-16 -top-16 h-64 w-64 rotate-12 text-sand/70"
              aria-hidden="true"
            />

            <div className="relative grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-12">
              <figure
                className="group relative col-span-2 overflow-hidden rounded-[1.8rem] border border-espresso/10 md:col-span-7 md:row-span-2 md:h-[610px] lg:h-[650px]"
                data-reveal-item
              >
                <img
                  src={unsplashImages.cups}
                  alt="Tazas de café con latte art rodeadas de plantas, fotografía de inspiración"
                  loading="lazy"
                  decoding="async"
                  className="h-[330px] w-full object-cover transition-transform duration-[1.2s] ease-galia group-hover:scale-[1.04] sm:h-[420px] md:h-full"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <figcaption className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-5 sm:bottom-5">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-cream/65">
                      Imagen de inspiración
                    </p>
                    <p className="mt-1 font-serif text-xl italic text-cream sm:text-2xl">
                      El café, primero.
                    </p>
                  </div>
                  <span className="tag border-cream/25 text-cream/80">01</span>
                </figcaption>
              </figure>

              <figure
                className="group relative col-span-1 overflow-hidden rounded-[1.5rem] border border-espresso/10 md:col-span-5 md:h-[299px] lg:h-[317px]"
                data-reveal-item
              >
                <img
                  src={unsplashImages.croissant}
                  alt="Croissant artesanal espolvoreado, fotografía de inspiración"
                  loading="lazy"
                  decoding="async"
                  className="h-[170px] w-full object-cover transition-transform duration-[1.2s] ease-galia group-hover:scale-[1.05] sm:h-[220px] md:h-full"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-espresso/65 to-transparent"
                  aria-hidden="true"
                />
                <figcaption className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4">
                  <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-cream/60">
                    Inspiración
                  </p>
                  <p className="mt-1 font-serif text-base italic text-cream sm:text-lg">
                    Lo que acompaña.
                  </p>
                </figcaption>
              </figure>

              <figure
                className="group relative col-span-1 overflow-hidden rounded-[1.5rem] border border-espresso/10 md:col-span-5 md:h-[299px] lg:h-[317px]"
                data-reveal-item
              >
                <img
                  src={asset("/images/galia-mirror.webp")}
                  alt="Rincón conceptual del interior de GALIA con espejo orgánico y sillones a rayas"
                  loading="lazy"
                  decoding="async"
                  className="h-[170px] w-full object-cover transition-transform duration-[1.2s] ease-galia group-hover:scale-[1.05] sm:h-[220px] md:h-full"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-espresso/65 to-transparent"
                  aria-hidden="true"
                />
                <figcaption className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4">
                  <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-cream/60">
                    Render conceptual
                  </p>
                  <p className="mt-1 font-serif text-base italic text-cream sm:text-lg">
                    El espacio.
                  </p>
                </figcaption>
              </figure>
            </div>

            <div
              className="relative z-20 mx-auto -mt-6 w-[calc(100%-1.5rem)] rotate-[-1.2deg] rounded-2xl bg-espresso px-5 py-4 text-cream shadow-lift sm:absolute sm:-bottom-8 sm:left-8 sm:mx-0 sm:mt-0 sm:w-auto sm:max-w-xs sm:rounded-full sm:px-6"
              data-reveal-item
            >
              <p className="text-center font-serif text-lg italic leading-snug sm:text-left sm:text-xl">
                “Este es mi nuevo comienzo.”
              </p>
            </div>
          </div>
        </div>

        <div
          className="mt-14 border-t border-espresso/12 pt-10 sm:mt-16 lg:mt-20 lg:pt-14"
          data-reveal
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="eyebrow text-chocolate/70">La historia</p>
              <h3 className="mt-4 max-w-sm font-serif text-[clamp(1.9rem,3vw,2.7rem)] italic leading-[1.05] tracking-[-0.02em] text-espresso">
                Detrás de cada taza, una historia.
              </h3>
              <div className="mt-6 flex items-center gap-3">
                <WavyRule className="h-3 w-16 text-chocolate/60" />
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-espresso/60">
                  GALIA · Una nueva historia
                </p>
              </div>
              <p className="mt-7 font-serif text-lg italic leading-snug text-chocolate/85">
                — Gabriela Lisbeth
                <span className="mt-1 block font-sans text-[10px] not-italic uppercase tracking-[0.16em] text-espresso/55">
                  Fundadora de GALIA
                </span>
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="grid gap-5 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-6">
                <p className="text-[0.94rem] leading-[1.8] text-espresso/70">
                  Para mí, Galia representa a esa mujer que se atreve a comenzar
                  de nuevo, que transforma sus dificultades en aprendizajes y
                  que entiende que su valor no depende de lo que pierde, sino de
                  todo lo que es capaz de crear.
                </p>
                <p className="text-[0.94rem] leading-[1.8] text-espresso/70">
                  Quiero que Galia sea un lugar donde el café reúna a las
                  personas, donde las ideas encuentren espacio para crecer y
                  donde cada mujer que cruce sus puertas sienta que también
                  puede soñar en grande, aprender algo nuevo, emprender y
                  construir su propio camino.
                </p>
                <p className="text-[0.94rem] leading-[1.8] text-espresso/70">
                  No quiero crear solamente una marca bonita. Quiero construir
                  una marca con propósito, una comunidad que inspire, que motive
                  y que recuerde a las mujeres que nunca es tarde para volver a
                  empezar.
                </p>
                <p className="text-[0.94rem] leading-[1.8] text-espresso/70">
                  Porque detrás de cada taza habrá una historia; detrás de cada
                  sueño, una oportunidad; y detrás de Galia, una mujer que
                  decidió creer en sí misma. Este es mi nuevo comienzo. Y quiero
                  que, a través de Galia, muchas otras mujeres encuentren el
                  valor para escribir el suyo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
