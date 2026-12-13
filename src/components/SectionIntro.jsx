export default function SectionIntro({
  index,
  eyebrow,
  title,
  description,
  titleId,
  align = "left",
  dark = false,
  layout = "stack",
  className = "",
}) {
  const centered = align === "center";
  const split = layout === "split";

  return (
    <div
      className={`${split ? "flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between" : ""} ${centered ? "text-center" : ""} ${className}`}
      data-reveal
    >
      <div className={centered ? "mx-auto max-w-3xl" : ""}>
        <p
          className={`eyebrow flex items-center gap-3 ${
            centered ? "justify-center" : ""
          } ${dark ? "text-cream/60" : "text-espresso/70"}`}
        >
          {index ? <span>{index}</span> : null}
          <span
            className={`h-px w-8 ${dark ? "bg-cream/30" : "bg-espresso/25"}`}
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </p>
        <h2
          id={titleId}
          className={`section-title mt-5 ${dark ? "text-cream" : "text-espresso"}`}
        >
          {title}
        </h2>
      </div>

      {description ? (
        <div
          className={`section-lede ${
            split ? "max-w-md lg:pb-2 lg:text-right" : "mt-5 max-w-2xl"
          } ${centered ? "mx-auto" : ""} ${dark ? "text-cream/70" : "text-espresso/68"}`}
        >
          {description}
        </div>
      ) : null}
    </div>
  );
}
