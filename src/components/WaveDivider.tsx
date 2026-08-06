/**
 * Curved section dividers — the site's signature motif.
 * Inline SVG so curve depth is easy to tune. Smooth S-curves and shallow
 * arcs only, never zig-zags.
 *
 * `fill`   color of the wave body (the section it leads INTO)
 * `flip`   mirror vertically (wave opens the other way)
 * `stroke` optional accent line traced along the curve (e.g. mint outline)
 */
const PATHS = {
  "s-curve": {
    body: "M0,72 C240,128 480,8 720,40 C960,72 1200,136 1440,56 L1440,161 L0,161 Z",
    line: "M0,72 C240,128 480,8 720,40 C960,72 1200,136 1440,56",
  },
  arc: {
    body: "M0,104 C480,16 960,16 1440,104 L1440,161 L0,161 Z",
    line: "M0,104 C480,16 960,16 1440,104",
  },
} as const;

export function WaveDivider({
  variant = "s-curve",
  fill = "var(--bg-black)",
  flip = false,
  stroke,
  className = "",
}: {
  variant?: keyof typeof PATHS;
  fill?: string;
  flip?: boolean;
  stroke?: string;
  className?: string;
}) {
  const p = PATHS[variant];
  return (
    <div aria-hidden="true" className={`pointer-events-none ${className}`}>
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className={`block h-16 w-full sm:h-24 lg:h-28 ${flip ? "-scale-y-100" : ""}`}
      >
        {stroke && <path d={p.line} fill="none" stroke={stroke} strokeWidth="2.5" transform="translate(0,-14)" />}
        <path d={p.body} fill={fill} />
      </svg>
    </div>
  );
}
