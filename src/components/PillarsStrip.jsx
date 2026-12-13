import { Armchair, Bean, Coffee, Croissant } from "lucide-react";
import { site } from "../data/site";

const iconMap = [Coffee, Bean, Croissant, Armchair];

export default function PillarsStrip() {
  return (
    <section
      aria-labelledby="pilares-title"
      className="relative overflow-hidden bg-ivory py-20 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-x-0 top-0 h-px bg-espresso/10" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-espresso/10" />
        <span className="writing-vertical absolute left-3 top-1/2 hidden -translate-y-1/2 font-mono text-[8px] uppercase tracking-[0.22em] text-espresso/65 xl:block">
          11 · Lo que nos define
        </span>
      </div>

      <div className="container-editorial relative">
        <div className="flex flex-col gap-4 border-b border-espresso/12 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="eyebrow flex items-center gap-3 text-espresso/65">
            <span>11</span>
            <span className="h-px w-8 bg-espresso/25" aria-hidden="true" />
            <span>Los pilares de GALIA</span>
          </p>
          <p className="font-serif text-lg italic text-chocolate/75">
            Donde hay café, hay Galia.
          </p>
        </div>

        <h2 id="pilares-title" className="sr-only">
          Los pilares de GALIA
        </h2>

        <div
          className="grid border-b border-espresso/12 sm:grid-cols-2 lg:grid-cols-4"
          data-reveal-group
        >
          {site.pillars.map((pillar, index) => {
            const Icon = iconMap[index] || Coffee;
            return (
              <div
                key={pillar.number}
                className="group relative flex flex-col justify-between gap-12 border-b border-espresso/12 px-1 py-8 last:border-b-0 sm:border-b-0 sm:border-r sm:px-5 sm:py-10 sm:last:border-r-0 lg:min-h-[250px] lg:px-6 lg:py-12"
                data-reveal-item
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] tracking-[0.16em] text-espresso/65">
                    {pillar.number}
                  </span>
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-chocolate/15 text-chocolate/75 transition-all duration-500 group-hover:border-chocolate group-hover:bg-chocolate group-hover:text-cream">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>

                <div>
                  <p className="font-serif text-[clamp(1.6rem,2.5vw,2.35rem)] italic leading-[1.08] tracking-[-0.02em] text-espresso/85 transition-colors duration-500 group-hover:text-chocolate">
                    {pillar.title}
                  </p>
                  <span
                    className="mt-5 block h-px w-10 bg-chocolate/30 transition-all duration-500 group-hover:w-20 group-hover:bg-chocolate"
                    aria-hidden="true"
                  />
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-5 font-mono text-[8px] uppercase tracking-[0.16em] text-espresso/65">
          Cuatro principios · una misma forma de recibirte
        </p>
      </div>
    </section>
  );
}
