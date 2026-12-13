import { ArrowUpRight, Info } from "lucide-react";
import {
  menuCatalog,
  menuCategories,
  menuCategoryLabel,
  menuPriceLabel,
  quickMenu,
} from "../data/site";
import SectionIntro from "./SectionIntro";

export default function MenuSection() {
  return (
    <section
      id="menu"
      aria-labelledby="menu-title"
      className="relative overflow-hidden bg-ivory py-24 sm:py-28 lg:py-36"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-24 top-16 h-[420px] w-[420px] rounded-full border border-chocolate/8" />
        <div className="absolute -right-10 top-32 h-[300px] w-[300px] rounded-full border border-chocolate/8" />
        <span className="writing-vertical absolute right-4 top-1/4 hidden font-mono text-[9px] uppercase tracking-[0.24em] text-espresso/65 xl:block">
          Selección Galia · Carta completa
        </span>
      </div>

      <div className="container-editorial relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionIntro
            index="04"
            eyebrow="Selección rápida"
            titleId="menu-title"
            title={
              <>
                Seis ideas para{" "}
                <em className="serif-accent text-chocolate">empezar.</em>
              </>
            }
            description="Una pequeña muestra de la carta. El menú completo reúne 89 productos en cinco categorías."
            className="max-w-2xl"
          />

          <aside className="w-full max-w-sm rounded-[1.6rem] border border-chocolate/12 bg-cream/70 p-5 lg:mb-1">
            <div className="flex items-center gap-2 text-chocolate">
              <Info className="h-4 w-4" aria-hidden="true" />
              <p className="micro-label">Precios por confirmar</p>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-espresso/65">
              Los precios oficiales se actualizarán cuando estén confirmados.
              Mientras tanto, puedes explorar la carta completa por categorías.
            </p>
          </aside>
        </div>

        <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {quickMenu.map((product) => (
            <article key={product.id} className="menu-card group flex flex-col">
              <div className="relative aspect-square overflow-hidden bg-sand">
                <img
                  src={product.image}
                  alt={product.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[1.1s] ease-galia group-hover:scale-[1.05]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-espresso/45 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-95"
                  aria-hidden="true"
                />
                <span className="tag absolute left-4 top-4 border-cream/30 bg-ivory/85 text-chocolate backdrop-blur-md">
                  {menuCategoryLabel(product.category)}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="text-xl font-medium leading-tight tracking-[-0.025em] text-espresso">
                      {product.name}
                    </h3>
                    <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.14em] text-espresso/60">
                      {product.kind}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="micro-label text-espresso/65">Precio</p>
                    <p className="mt-1 font-serif text-sm italic text-chocolate/75">
                      {menuPriceLabel(product.price)}
                    </p>
                  </div>
                </div>

                <div className="mt-auto pt-5">
                  <div className="border-t border-espresso/10 pt-4">
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-espresso/70">
                      Imagen ilustrativa
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-11 flex flex-col items-center gap-5">
          <a href="#carta" className="btn btn-primary">
            <span className="btn__fill" aria-hidden="true" />
            <span className="btn__label">
              Ver el menú completo
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </a>
          <p className="max-w-lg text-center font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-espresso/70">
            {menuCatalog.length} productos · {menuCategories.length} categorías ·
            precios por confirmar
          </p>
        </div>
      </div>
    </section>
  );
}
