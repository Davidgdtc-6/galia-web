import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowUpRight, ChevronDown, X } from "lucide-react";
import {
  menuCatalog,
  menuCategories,
  menuCategoryLabel,
  menuPriceLabel,
} from "../data/site";
import { lockBodyScroll } from "../lib/scrollLock";
import Logo from "./Logo";
import MenuIllustration from "./MenuIllustration";

export default function MenuExperience({ route, onClose }) {
  const dialogRef = useRef(null);
  const scrollRef = useRef(null);
  const titleRef = useRef(null);
  const previousView = useRef(route.view);
  const [activeRoute, setActiveRoute] = useState(route);
  const prefersReducedMotion = useRef(
    typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [introVisible, setIntroVisible] = useState(
    () => !prefersReducedMotion.current
  );
  const [introLeaving, setIntroLeaving] = useState(false);
  const [switching, setSwitching] = useState(false);
  const switchingRef = useRef(false);
  const switchTimer = useRef(null);

  useEffect(() => {
    const leaveTimer = introVisible
      ? window.setTimeout(() => setIntroLeaving(true), 450)
      : null;
    const doneTimer = introVisible
      ? window.setTimeout(() => setIntroVisible(false), 660)
      : null;

    return () => {
      if (leaveTimer) window.clearTimeout(leaveTimer);
      if (doneTimer) window.clearTimeout(doneTimer);
    };
  }, [introVisible]);

  useEffect(
    () => () => {
      if (switchTimer.current) window.clearTimeout(switchTimer.current);
      switchingRef.current = false;
    },
    []
  );

  useEffect(() => {
    if (switchTimer.current) {
      window.clearTimeout(switchTimer.current);
      switchTimer.current = null;
    }
    switchingRef.current = false;
    setSwitching(false);
    setActiveRoute(route);
  }, [route]);

  const isMenu = activeRoute.view === "menu";
  const selectedCategory =
    isMenu && activeRoute.category !== "todo" ? activeRoute.category : null;

  const visibleItems = !isMenu
    ? []
    : selectedCategory
      ? menuCatalog.filter((item) => item.category === selectedCategory)
      : menuCatalog;

  const groups = !isMenu
    ? []
    : selectedCategory
      ? [
          {
            ...menuCategories.find((category) => category.id === selectedCategory),
            items: visibleItems,
          },
        ]
      : menuCategories.map((category) => ({
          ...category,
          items: menuCatalog.filter((item) => item.category === category.id),
        }));

  const menuTitle = selectedCategory
    ? menuCategoryLabel(selectedCategory)
    : "Todo el menú";

  const routeKey = (value) =>
    `${value.view}:${value.category || "inicio"}`;

  const prefetchRouteImages = (nextRoute) => {
    if (nextRoute.view !== "menu") return;
    if (navigator.connection?.saveData) return;

    const items =
      nextRoute.category === "todo"
        ? menuCatalog.slice(0, 4)
        : menuCatalog
            .filter((item) => item.category === nextRoute.category)
            .slice(0, 6);

    items.forEach((item) => {
      const image = new Image();
      image.decoding = "async";
      image.src = item.image;
    });
  };

  const commitRoute = (nextRoute) => {
    setActiveRoute(nextRoute);
    const hash =
      nextRoute.view === "menu"
        ? nextRoute.category === "todo"
          ? "#carta/todo"
          : `#carta/${nextRoute.category}`
        : "#carta";
    window.history.replaceState(null, "", hash);
  };

  const navigateTo = (nextRoute) => {
    if (switchingRef.current) return;
    if (routeKey(nextRoute) === routeKey(activeRoute)) return;

    if (prefersReducedMotion.current) {
      commitRoute(nextRoute);
      return;
    }

    switchingRef.current = true;
    setSwitching(true);
    prefetchRouteImages(nextRoute);

    switchTimer.current = window.setTimeout(() => {
      switchTimer.current = null;
      commitRoute(nextRoute);
      switchingRef.current = false;
      setSwitching(false);
    }, 260);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (!dialog.open) dialog.showModal();
    titleRef.current?.focus({ preventScroll: true });
    const releaseScroll = lockBodyScroll();

    return () => {
      releaseScroll();
      if (dialog.open) dialog.close();
    };
  }, []);

  useLayoutEffect(() => {
    const scroll = scrollRef.current;
    if (scroll) scroll.scrollTop = 0;

    if (previousView.current !== activeRoute.view) {
      previousView.current = activeRoute.view;
      titleRef.current?.focus({ preventScroll: true });
    }
  }, [activeRoute.view, activeRoute.category]);

  const menuDialog = createPortal(
    <dialog
      ref={dialogRef}
      id="carta"
      className="menu-modal"
      aria-labelledby="menu-experience-title"
      onCancel={(event) => {
        if (event.target !== event.currentTarget) return;
        event.preventDefault();
        onClose();
      }}
    >
      <div ref={scrollRef} className="menu-scroll">
        <header className="sticky top-0 z-40 border-b border-espresso/10 bg-cream/95 backdrop-blur-xl">
          <div className="mx-auto flex w-full max-w-[1180px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
            {isMenu ? (
              <button
                type="button"
                disabled={switching}
                onClick={() => navigateTo({ view: "categories", category: null })}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-chocolate/18 px-3.5 py-2 text-xs font-semibold text-chocolate transition-colors duration-300 hover:bg-chocolate hover:text-cream disabled:cursor-wait disabled:opacity-60"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Categorías
              </button>
            ) : (
              <a
                href="#inicio"
                className="flex items-center rounded-full py-1"
                aria-label="GALIA, ir al inicio"
              >
                <Logo className="h-7 w-auto sm:h-8" />
              </a>
            )}

            <p className="micro-label hidden text-espresso/70 sm:block">
              Carta Galia
            </p>

            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar la carta"
              className="grid h-10 w-10 place-items-center rounded-full border border-espresso/15 bg-ivory/70 text-espresso transition-colors duration-300 hover:bg-espresso hover:text-cream"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {isMenu ? (
            <div className="border-t border-espresso/8">
              <div className="mx-auto flex w-full max-w-[1180px] items-center gap-3 px-4 pb-3 pt-2 sm:px-6 lg:px-8">
                <label
                  htmlFor="menu-category"
                  className="micro-label shrink-0 text-espresso/65"
                >
                  Categoría
                </label>
                <div className="relative min-w-0 flex-1 sm:max-w-xs">
                  <select
                    id="menu-category"
                    value={activeRoute.category}
                    disabled={switching}
                    onChange={(event) => {
                      const value = event.target.value;
                      navigateTo({
                        view: "menu",
                        category: value === "todo" ? "todo" : value,
                      });
                    }}
                    className="menu-select"
                  >
                    <option value="todo">Todo el menú</option>
                    {menuCategories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-chocolate/70"
                    aria-hidden="true"
                  />
                </div>
                <p className="ml-auto hidden shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-espresso/70 sm:block">
                  {visibleItems.length} productos
                </p>
              </div>
            </div>
          ) : null}
        </header>

        <div className="mx-auto w-full max-w-[1180px] px-4 pb-16 pt-8 sm:px-6 sm:pt-10 lg:px-8 lg:pb-20">
          <div
            key={`${activeRoute.view}-${activeRoute.category || "inicio"}`}
            className="menu-grid"
          >
            {isMenu ? (
              <>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="eyebrow text-chocolate/70">
                      {selectedCategory ? "Categoría" : "Carta completa"}
                    </p>
                    <h2
                      id="menu-experience-title"
                      ref={titleRef}
                      tabIndex={-1}
                      autoFocus
                      className="mt-3 text-[clamp(2.15rem,5vw,3.4rem)] font-medium leading-[0.98] tracking-[-0.045em] text-espresso outline-none"
                    >
                      {selectedCategory ? (
                        menuTitle
                      ) : (
                        <>
                          Todo el{" "}
                          <em className="serif-accent text-chocolate">menú</em>
                        </>
                      )}
                    </h2>
                  </div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-espresso/70 sm:pb-1 sm:text-right">
                    {visibleItems.length} productos
                    <br />
                    Precios por confirmar
                  </p>
                </div>

                <div className="mt-8 space-y-10">
                  {groups.map((group) => (
                    <section
                      key={group.id}
                      aria-labelledby={
                        selectedCategory ? undefined : `menu-group-${group.id}`
                      }
                      aria-label={selectedCategory ? group.label : undefined}
                    >
                      {selectedCategory ? null : (
                        <div className="flex items-end justify-between gap-4 border-b border-espresso/15 pb-3">
                          <div className="flex items-baseline gap-3">
                            <span className="font-mono text-[9px] tracking-[0.16em] text-chocolate/70">
                              {group.index}
                            </span>
                            <h3
                              id={`menu-group-${group.id}`}
                              className="font-serif text-[1.55rem] italic leading-none text-espresso sm:text-[1.7rem]"
                            >
                              {group.label}
                            </h3>
                          </div>
                          <span className="hidden font-mono text-[9px] uppercase tracking-[0.14em] text-espresso/70 sm:block">
                            {group.items.length} productos
                          </span>
                        </div>
                      )}

                      <ul
                        className={`grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-4 lg:grid-cols-4 ${
                          selectedCategory ? "" : "mt-5"
                        }`}
                      >
                        {group.items.map((item) => (
                          <li key={item.id}>
                            <article className="group flex h-full flex-col">
                              <div className="relative aspect-square overflow-hidden rounded-[1.35rem] border border-espresso/8 bg-sand">
                                <img
                                  src={item.image}
                                  alt=""
                                  loading="lazy"
                                  decoding="async"
                                  width="480"
                                  height="480"
                                  className="h-full w-full object-cover transition-transform duration-[1.1s] ease-galia group-hover:scale-[1.04]"
                                />
                              </div>
                              <div className="flex flex-1 flex-col px-1 pt-3">
                                <h4 className="text-[0.92rem] font-semibold leading-snug tracking-[-0.015em] text-espresso sm:text-[0.98rem]">
                                  {item.name}
                                </h4>
                                <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.14em] text-espresso/60">
                                  {item.kind}
                                </p>
                                <p className="mt-auto pt-3 font-serif text-[0.95rem] italic leading-none text-chocolate/80">
                                  {menuPriceLabel(item.price)}
                                </p>
                              </div>
                            </article>
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>

                <div className="mt-12 rounded-[1.6rem] border border-chocolate/12 bg-ivory/70 p-5 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-6">
                  <div>
                    <p className="micro-label text-chocolate/70">
                      Carta informativa
                    </p>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-espresso/65">
                      Los precios se confirmarán en el local. Consulta la carta
                      desde tu teléfono y disfrútala en GALIA.
                    </p>
                  </div>
                  <p className="mt-4 shrink-0 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-espresso/55 sm:mt-0 sm:text-right">
                    Para disfrutar en el local
                  </p>
                </div>
              </>
            ) : (
              <>
                <p className="eyebrow text-chocolate/70">
                  La carta · {menuCategories.length} categorías
                </p>
                <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                  <h2
                    id="menu-experience-title"
                    ref={titleRef}
                    tabIndex={-1}
                    autoFocus
                    className="max-w-2xl text-[clamp(2.35rem,5.4vw,4rem)] font-medium leading-[0.98] tracking-[-0.05em] text-espresso outline-none"
                  >
                    ¿Qué se te{" "}
                    <em className="serif-accent text-chocolate">antoja</em> hoy?
                  </h2>
                  <p className="max-w-sm text-sm leading-relaxed text-espresso/65 lg:pb-1">
                    Explora la carta completa por categorías. Los precios se
                    confirmarán en el local.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => navigateTo({ view: "menu", category: "todo" })}
                  className="group relative mt-9 grid w-full cursor-pointer overflow-hidden rounded-[2rem] bg-espresso p-6 text-left text-cream transition-transform duration-500 ease-galia hover:-translate-y-1 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8"
                >
                  <div className="relative z-10">
                    <p className="micro-label text-cream/55">
                      00 · Carta completa
                    </p>
                    <h3 className="mt-3 font-serif text-[clamp(2rem,5vw,3rem)] italic leading-none">
                      Todo el menú
                    </h3>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream/65">
                      {menuCatalog.length} productos en cinco categorías, de la
                      primera taza al último brindis.
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-cream/25 px-4 py-2 text-xs font-semibold text-cream transition-colors duration-300 group-hover:bg-cream group-hover:text-chocolate">
                      Ver los {menuCatalog.length} productos
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="pointer-events-none absolute -bottom-10 -right-8 hidden h-52 w-52 opacity-90 sm:relative sm:bottom-auto sm:right-auto sm:mr-4 sm:block sm:h-44 sm:w-44">
                    <MenuIllustration
                      icon="book"
                      dark
                      className="h-full w-full"
                    />
                  </div>
                </button>

                <ul className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
                  {menuCategories.map((category, index) => (
                    <li
                      key={category.id}
                      className={
                        index === menuCategories.length - 1
                          ? "max-sm:col-span-2"
                          : undefined
                      }
                    >
                      <button
                        type="button"
                        onClick={() =>
                          navigateTo({ view: "menu", category: category.id })
                        }
                        className={`group relative flex aspect-square w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[1.75rem] border border-chocolate/12 bg-ivory p-4 text-left transition-all duration-500 ease-galia hover:-translate-y-1 hover:border-chocolate/30 hover:shadow-lift sm:rounded-[1.9rem] sm:p-5 ${
                          index === menuCategories.length - 1
                            ? "max-sm:mx-auto max-sm:w-[calc(50%-0.375rem)]"
                            : ""
                        }`}
                      >
                        <div className="relative z-10 flex items-start justify-between gap-3">
                          <span className="micro-label text-chocolate/70">
                            {category.index}
                          </span>
                        </div>

                        <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 opacity-85 sm:-right-5 sm:-top-5 sm:h-24 sm:w-24">
                          <MenuIllustration
                            icon={category.icon}
                            variant={index + 1}
                            className="h-full w-full"
                          />
                        </div>

                        <div className="relative z-10">
                          <h3 className="max-w-[8.5rem] text-[1.05rem] font-medium leading-[1.12] tracking-[-0.03em] text-espresso sm:max-w-[10rem] sm:text-[1.3rem]">
                            {category.label}
                          </h3>
                          <p className="mt-1 hidden text-[11px] leading-snug text-espresso/60 sm:block">
                            {category.short}
                          </p>
                          <div className="mt-3 flex items-center justify-between gap-2 sm:mt-4">
                            <p className="font-mono text-[8px] uppercase tracking-[0.13em] text-chocolate/70">
                              {category.count} productos
                            </p>
                            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-chocolate/20 text-chocolate transition-colors duration-300 group-hover:bg-chocolate group-hover:text-cream sm:h-8 sm:w-8">
                              <ArrowUpRight
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </span>
                          </div>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </div>

      <div
        className={`menu-transition${switching ? " is-active" : ""}`}
        aria-hidden="true"
      >
        <span className="menu-transition__ring" />
        <span className="menu-transition__label">Cargando carta</span>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {switching ? "Cargando carta" : ""}
      </p>

      {introVisible ? (
        <div
          className={`menu-intro${introLeaving ? " menu-intro--leaving" : ""}`}
          aria-hidden="true"
        >
          <div className="menu-intro__inner">
            <p className="micro-label text-chocolate/70">Carta Galia</p>
            <Logo
              alt=""
              className="menu-intro__logo h-14 w-auto sm:h-16"
            />
            <span className="menu-intro__track">
              <span />
            </span>
            <p className="menu-intro__copy">Preparando la carta</p>
          </div>
        </div>
      ) : null}

    </dialog>,
    document.body
  );

  return menuDialog;
}
