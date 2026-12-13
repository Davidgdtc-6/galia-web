import { asset } from "../lib/assets";

export default function Logo({
  variant = "chocolate",
  className = "",
  alt = "GALIA, Cafetería",
}) {
  const src =
    variant === "cream"
      ? asset("/images/galia-logo-cream.png")
      : asset("/images/galia-logo-chocolate.png");

  return (
    <img
      src={src}
      alt={alt}
      width="598"
      height="341"
      draggable="false"
      className={`block w-auto select-none ${className}`}
    />
  );
}
