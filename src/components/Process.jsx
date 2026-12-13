import { ArrowRight, Compass, Coffee, Sparkles } from "lucide-react";
import { site } from "../data/site";
import { OrganicBlob } from "./BrandElements";
import SectionIntro from "./SectionIntro";

const iconMap = {
  compass: Compass,
  coffee: Coffee,
  sparkles: Sparkles,
};

export default function Process() {
  return (
    <section
      id="proceso"
      aria-labelledby="proceso-title"
      className="relative overflow-hidden bg-sand py-24 sm:py-28 lg:py-36"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="stripe-field absolute inset-0 opacity-40" />
        <OrganicBlob
          variant={1}
          filled={false}
          className="absolute -right-24 -top-16 h-72 w-72 text-chocolate/15"
        />
        <OrganicBlob
          variant={2}
          className="absolute -bottom-28 -left-24 h-64 w-64 rotate-12 text-cream/60"
        />
        <span className="absolute right-8 top-10 font-mono text-[9px] uppercase tracking-[0.2em] text-chocolate/80">
          07 · La experiencia
        </span>
      </div>

      <div className="container-editorial relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionIntro
            index="07"
            eyebrow="Cómo se vive"
            titleId="proceso-title"
            title={
              <>
                Tu próximo momento{" "}
                <em className="serif-accent text-chocolate">en GALIA.</em>
              </>
            }
          />
          <p className="max-w-xs text-sm leading-relaxed text-espresso/70 lg:pb-1 lg:text-right">
            Tres pasos sencillos para llegar a lo que importa: disfrutar el
            momento.
          </p>
        </div>

        <div
          className="relative mt-14 grid gap-5 md:grid-cols-3 md:gap-5 lg:mt-16"
          data-reveal-group
        >
          {site.process.map((step, index) => {
            const Icon = iconMap[step.icon] || Coffee;
            return (
              <div
                key={step.number}
                className="group relative"
                data-reveal-item
              >
                <article className="flex h-full min-h-[310px] flex-col rounded-[1.8rem] border border-chocolate/12 bg-ivory p-6 transition-all duration-500 ease-galia hover:-translate-y-1.5 hover:shadow-lift sm:p-7">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-espresso/65">
                      Paso
                    </span>
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-chocolate/15 bg-cream/70 text-chocolate transition-colors duration-500 group-hover:bg-chocolate group-hover:text-cream">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <span className="number-outline mt-4 font-mono text-[clamp(4.4rem,7vw,6rem)] font-light leading-none">
                    {step.number}
                  </span>

                  <h3 className="mt-2 text-2xl font-medium tracking-[-0.03em] text-espresso">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-[16rem] text-sm leading-relaxed text-espresso/65">
                    {step.description}
                  </p>

                  <div className="mt-auto flex items-center justify-between border-t border-espresso/10 pt-4">
                    <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-espresso/65">
                      GALIA · Experiencia
                    </span>
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-chocolate/35 transition-colors duration-300 group-hover:bg-chocolate"
                      aria-hidden="true"
                    />
                  </div>
                </article>

                {index < site.process.length - 1 ? (
                  <span
                    className="absolute -right-4 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-chocolate/15 bg-sand text-chocolate/75 md:grid"
                    aria-hidden="true"
                  >
                    <ArrowRight className="h-3 w-3" />
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>

        <p className="mt-10 text-center font-serif text-lg italic text-chocolate/80">
          Llegar es solo la mitad del plan.
        </p>
      </div>
    </section>
  );
}
