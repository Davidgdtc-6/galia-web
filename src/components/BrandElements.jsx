import { useId } from "react";

export function BeanIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M19.6 4.4c-2.7-2.7-7.6-1.9-10.9 1.4-3.3 3.3-4.1 8.2-1.4 10.9 2.7 2.7 7.6 1.9 10.9-1.4 3.3-3.3 4.1-8.2 1.4-10.9Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M8.6 15.4c1.9-1.3 2.7-3.1 3.1-5.4.4-2.3 1.4-4.1 3.3-5.4"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function OrganicBlob({
  className = "",
  variant = 1,
  filled = true,
  strokeWidth = 1,
}) {
  const paths = {
    1: "M47.6,-60.9C61.3,-52.8,72.1,-39.7,76.9,-24.8C81.7,-9.9,80.5,6.8,74.4,21.4C68.4,36,57.5,48.5,44.1,57.1C30.7,65.7,15.3,70.4,-0.3,70.8C-16,71.2,-31.9,67.3,-45.1,59C-58.3,50.7,-68.7,38,-73.6,23.3C-78.5,8.6,-78, -8.1,-71.1,-22.2C-64.3,-36.3,-51.2,-47.8,-36.8,-55.7C-22.4,-63.6,-6.8,-67.9,8.4,-68.1C23.6,-68.2,33.9,-69,47.6,-60.9Z",
    2: "M51.5,-63.1C65.8,-53.4,75.8,-37.5,78.9,-21.1C82,-4.7,78.2,12.2,70.5,26.8C62.8,41.4,51.1,53.7,37.5,61.1C23.9,68.5,8.4,71, -7.6,70.3C-23.6,69.6,-40.1,65.7,-52.4,55.9C-64.7,46.1,-72.8,30.4,-75.6,13.8C-78.4,-2.8,-75.9,-20.2,-67.6,-34.3C-59.3,-48.4,-45.2,-59.2,-30.2,-66.6C-15.2,-74,0.7,-78,16.7,-75.5C32.7,-73,47.2,-72.8,51.5,-63.1Z",
  };

  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d={paths[variant] || paths[1]}
        transform="translate(100 100)"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={filled ? 0 : strokeWidth}
      />
    </svg>
  );
}

export function Seal({ className = "", text = "CAFÉ DE ESPECIALIDAD · GALIA · CAFETERÍA · " }) {
  const rawId = useId();
  const id = `seal-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <svg viewBox="0 0 140 140" className="seal h-full w-full">
        <defs>
          <path
            id={id}
            d="M70,70 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0"
          />
        </defs>
        <circle
          cx="70"
          cy="70"
          r="68"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <circle
          cx="70"
          cy="70"
          r="43"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
        <text
          fill="currentColor"
          fontSize="8.2"
          fontFamily="'Source Code Pro', monospace"
          letterSpacing="1.75"
          opacity="0.9"
        >
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      <span className="absolute inset-0 grid place-items-center">
        <BeanIcon className="h-8 w-8 opacity-80" />
      </span>
    </div>
  );
}

export function WavyRule({ className = "", flip = false }) {
  return (
    <svg
      viewBox="0 0 420 22"
      fill="none"
      aria-hidden="true"
      className={className}
      style={flip ? { transform: "scaleY(-1)" } : undefined}
    >
      <path
        d="M2 12C26 2 44 20 68 12s42-10 66 0 42 10 66 0 42-10 66 0 42 10 66 0 44 10 66 0"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
