import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "./lib/gsap";
import { menuCategories } from "./data/site";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Manifesto from "./components/Manifesto";
import Essence from "./components/Essence";
import ExperienceDeck from "./components/ExperienceDeck";
import MenuSection from "./components/MenuSection";
import Discovery from "./components/Discovery";
import Comparator from "./components/Comparator";
import Process from "./components/Process";
import SpaceGallery from "./components/SpaceGallery";
import VisitSection from "./components/VisitSection";
import ContactSection from "./components/ContactSection";
import PillarsStrip from "./components/PillarsStrip";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import MenuExperience from "./components/MenuExperience";

const menuHashPattern = /^#carta(?:\/([a-z0-9-]+))?$/i;

function parseMenuHash(hash) {
  const match = menuHashPattern.exec(hash);
  if (!match) return null;

  const segment = match[1];
  if (!segment) return { view: "categories", category: null };
  if (segment === "todo") return { view: "menu", category: "todo" };

  const exists = menuCategories.some((category) => category.id === segment);
  return exists
    ? { view: "menu", category: segment }
    : { view: "categories", category: null };
}

export default function App() {
  const appRef = useRef(null);
  const initialHash =
    typeof window === "undefined" ? "" : window.location.hash;
  const landingHashRef = useRef(
    initialHash.startsWith("#carta") ? "" : initialHash
  );
  const skipCloseScrollRef = useRef(false);
  const previousMenuOpenRef = useRef(false);
  const [menuRoute, setMenuRoute] = useState(() =>
    typeof window === "undefined"
      ? null
      : parseMenuHash(window.location.hash)
  );

  useEffect(() => {
    const syncRoute = () => {
      if (!window.location.hash.startsWith("#carta")) {
        landingHashRef.current = window.location.hash;
      }
      setMenuRoute(parseMenuHash(window.location.hash));
    };

    window.addEventListener("hashchange", syncRoute);
    window.addEventListener("popstate", syncRoute);
    return () => {
      window.removeEventListener("hashchange", syncRoute);
      window.removeEventListener("popstate", syncRoute);
    };
  }, []);

  useEffect(() => {
    // Abre la carta sin dejar que el navegador intente saltar al ancla:
    // así evitamos el parpadeo de scroll al entrar al menú.
    const openMenuFromLink = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target instanceof Element ? event.target : null;
      const anchor = target?.closest('a[href^="#carta"]');
      if (!anchor) return;

      const hash = anchor.getAttribute("href");
      if (!hash || !hash.startsWith("#carta")) return;

      event.preventDefault();

      if (!window.location.hash.startsWith("#carta")) {
        landingHashRef.current = window.location.hash;
      }

      window.history.pushState(null, "", hash);
      setMenuRoute(parseMenuHash(hash));
    };

    document.addEventListener("click", openMenuFromLink);
    return () => document.removeEventListener("click", openMenuFromLink);
  }, []);

  useEffect(() => {
    const wasOpen = previousMenuOpenRef.current;
    previousMenuOpenRef.current = Boolean(menuRoute);

    if (!wasOpen || menuRoute) return;

    if (skipCloseScrollRef.current) {
      skipCloseScrollRef.current = false;
      return;
    }

    const { hash } = window.location;
    if (!hash || hash.startsWith("#carta")) return;

    const target = document.getElementById(hash.slice(1));
    if (!target) return;

    const frame = requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, [menuRoute]);

  const closeMenu = () => {
    skipCloseScrollRef.current = true;
    if (window.location.hash.startsWith("#carta")) {
      const suffix = landingHashRef.current;
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${window.location.search}${suffix}`
      );
    }
    setMenuRoute(null);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray("[data-reveal]").forEach((element) => {
          gsap.from(element, {
            y: 38,
            opacity: 0,
            duration: 1.05,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          });
        });

        gsap.utils.toArray("[data-reveal-group]").forEach((group) => {
          const items = group.querySelectorAll("[data-reveal-item]");
          if (!items.length) return;

          gsap.from(items, {
            y: 34,
            opacity: 0,
            duration: 0.95,
            ease: "power3.out",
            stagger: 0.15,
            scrollTrigger: {
              trigger: group,
              start: "top 84%",
              once: true,
            },
          });
        });
      });

      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.utils.toArray("[data-parallax]").forEach((element) => {
            const wrap =
              element.closest("[data-parallax-wrap]") || element.parentElement;

            gsap.fromTo(
              element,
              { yPercent: -4, scale: 1.06 },
              {
                yPercent: 4,
                scale: 1.06,
                ease: "none",
                scrollTrigger: {
                  trigger: wrap,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1.2,
                },
              }
            );
          });
        }
      );
    }, appRef);

    const refresh = () => ScrollTrigger.refresh();

    window.addEventListener("load", refresh);
    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh).catch(() => {});
    }

    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={appRef}>
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido">
        <Hero />
        <Manifesto />
        <Essence />
        <ExperienceDeck />
        <MenuSection />
        <Discovery />
        <Comparator />
        <Process />
        <SpaceGallery />
        <VisitSection />
        <ContactSection />
        <PillarsStrip />
        <FinalCTA />
      </main>
      <Footer />
      {menuRoute ? (
        <MenuExperience route={menuRoute} onClose={closeMenu} />
      ) : null}
    </div>
  );
}
