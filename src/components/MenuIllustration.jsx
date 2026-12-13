import {
  BookOpen,
  Coffee,
  Croissant,
  CupSoda,
  Martini,
  UtensilsCrossed,
} from "lucide-react";

const ICONS = {
  book: BookOpen,
  coffee: Coffee,
  cup: CupSoda,
  croissant: Croissant,
  utensils: UtensilsCrossed,
  martini: Martini,
};

/**
 * Ilustración de línea para las categorías de la carta.
 * Mantiene el lenguaje editorial de GALIA sin usar fotografías.
 */
export default function MenuIllustration({
  icon = "coffee",
  dark = false,
  variant = 0,
  className = "",
}) {
  const Icon = ICONS[icon] || Coffee;
  const line = dark ? "rgba(245, 227, 199, 0.4)" : "rgba(103, 39, 21, 0.3)";
  const faint = dark ? "rgba(245, 227, 199, 0.16)" : "rgba(103, 39, 21, 0.12)";
  const core = dark
    ? "border-cream/25 bg-espresso/70 text-cream"
    : "border-chocolate/18 bg-ivory text-chocolate";

  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 200 200"
        fill="none"
        className="h-full w-full transition-transform duration-700 ease-galia group-hover:rotate-[7deg]"
      >
        <g transform={`rotate(${variant * 9} 100 100)`}>
          <circle
            cx="100"
            cy="100"
            r="82"
            stroke={line}
            strokeWidth="1"
            strokeDasharray="1.5 7"
            strokeLinecap="round"
          />
          <circle cx="100" cy="100" r="64" stroke={faint} strokeWidth="1" />
          <path
            d="M30 116c14-42 49-66 94-66"
            stroke={line}
            strokeWidth="1"
            strokeLinecap="round"
          />
          <path
            d="M157 78c11 34-2 71-30 90"
            stroke={line}
            strokeWidth="1"
            strokeDasharray="3 8"
            strokeLinecap="round"
          />
          <circle cx="39" cy="84" r="3" fill={line} />
          <circle cx="157" cy="78" r="2.5" fill={line} />
          <circle cx="135" cy="166" r="2" fill={line} />
          <path
            d="M60 48c0-6 0-9 0-13M68 50c0-5 0-8 0-12"
            stroke={faint}
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </g>
      </svg>

      <span className="absolute inset-0 grid place-items-center">
        <span
          className={`grid h-[46%] w-[46%] place-items-center rounded-full border shadow-soft ${core}`}
        >
          <Icon className="h-[54%] w-[54%]" strokeWidth={1.15} aria-hidden="true" />
        </span>
      </span>
    </div>
  );
}
