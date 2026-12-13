import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

import Logo from "./Logo";
import { site } from "../data/site";

const sectionIdFor = (href) =>
  href === "#carta" ? "menu" : href.replace("#", "");

const sectionIds = site.nav.map((item) => sectionIdFor(item.href));

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("inicio");
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    const onPointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      ref={headerRef}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
    >
      <div
        className={`pointer-events-auto mx-auto flex h-[64px] max-w-[1100px] items-center justify-between gap-3 rounded-full border px-3 transition-all duration-500 sm:h-[70px] sm:px-5 ${
          scrolled ? "nav-solid" : "nav-top"
        }`}
      >
        <a
          href="#inicio"
          className="flex shrink-0 items-center rounded-full px-1 py-1"
          aria-label="GALIA, ir al inicio"
        >
          <Logo className="h-9 w-auto sm:h-10" />
        </a>

        <nav aria-label="Navegación principal" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a
                  className="nav-link"
                  href={item.href}
                  aria-current={
                    active === sectionIdFor(item.href) ? "page" : undefined
                  }
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="#carta" className="btn btn-primary btn-sm hidden lg:inline-flex">
          <span className="btn__fill" aria-hidden="true" />
          <span className="btn__label">
            Descubrir menú
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-espresso/15 bg-ivory/60 text-espresso transition-colors duration-300 hover:bg-ivory lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((current) => !current)}
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <div
        id="mobile-navigation"
        inert={!open}
        aria-hidden={!open}
        className={`pointer-events-auto mx-auto mt-2 max-w-[1100px] origin-top rounded-[1.8rem] border border-espresso/10 bg-ivory/95 p-3 shadow-lift backdrop-blur-xl transition-all duration-500 ease-galia lg:hidden ${
          open
            ? "visible translate-y-0 scale-y-100 opacity-100"
            : "invisible -translate-y-2 scale-y-95 opacity-0"
        }`}
      >
        <nav aria-label="Navegación móvil">
          <ul className="divide-y divide-espresso/10">
            {site.nav.map((item, index) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={close}
                  className="flex items-center justify-between gap-4 rounded-2xl px-4 py-4 text-base font-medium text-espresso transition-colors duration-200 hover:bg-cream/70"
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-espresso/65">
                      0{index + 1}
                    </span>
                    {item.label}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-chocolate/75"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#carta"
            onClick={close}
            className="btn btn-primary mt-3 w-full"
          >
            <span className="btn__fill" aria-hidden="true" />
            <span className="btn__label">
              Descubrir menú
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </a>
        </nav>
      </div>
    </header>
  );
}
