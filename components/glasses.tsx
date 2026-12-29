import type { ReactNode } from "react";

// The glasses are drawn once, in a 600 x 220 box, and reused across the site.
export const BOX = { w: 600, h: 220, cx: 300, cy: 110 };
/** Horizontal distance from the bridge to the middle of a lens. */
export const LENS_OFFSET = 142;

// Left lens as one move followed by cubic curves. The right lens is its mirror.
const LENS = [
  52, 48, 90, 30, 200, 30, 248, 46, 268, 54, 268, 80, 262, 110, 254, 160, 226, 188, 160, 188, 90, 188, 60, 160, 50, 110,
  44, 80, 40, 56, 52, 48,
];

/** Lens outline moved to (x, y), scaled and rotated, as an SVG path in pixels. */
export function lensPath(mirror: boolean, x = BOX.cx, y = BOX.cy, scale = 1, angle = 0) {
  const cos = Math.cos(angle) * scale;
  const sin = Math.sin(angle) * scale;
  const pts: string[] = [];
  for (let i = 0; i < LENS.length; i += 2) {
    const dx = (mirror ? BOX.w - LENS[i] : LENS[i]) - BOX.cx;
    const dy = LENS[i + 1] - BOX.cy;
    pts.push(`${(x + dx * cos - dy * sin).toFixed(1)} ${(y + dx * sin + dy * cos).toFixed(1)}`);
  }
  return `M${pts[0]}C${pts.slice(1).join(" ")}Z`;
}

const LEFT = lensPath(false);
const RIGHT = lensPath(true);

export function Frame({ color = "#2340ff", edge = "#8fa0ff" }: { color?: string; edge?: string }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M46 62 14 54M554 62l32-8" stroke={color} strokeWidth="20" />
      <path d="M262 76c22-16 54-16 76 0" stroke={color} strokeWidth="20" />
      <path d={LEFT} stroke={color} strokeWidth="18" />
      <path d={RIGHT} stroke={color} strokeWidth="18" />
      <path d="M58 42c40-16 142-16 186-2M542 42c-40-16-142-16-186-2M270 66c18-10 42-10 60 0" stroke={edge} strokeWidth="4" />
      <path d="M78 116 116 62M98 128l46-66M368 116l38-54" stroke="#fff" strokeOpacity=".45" strokeWidth="7" />
    </g>
  );
}

/** Glasses with anything you like inside each lens. */
export function Glasses({
  id,
  left,
  right,
  className,
  color,
  edge,
  label,
}: {
  id: string;
  left?: ReactNode;
  right?: ReactNode;
  className?: string;
  color?: string;
  edge?: string;
  label?: string;
}) {
  return (
    <svg
      viewBox="0 10 600 200"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <clipPath id={`${id}-l`}><path d={LEFT} /></clipPath>
      <clipPath id={`${id}-r`}><path d={RIGHT} /></clipPath>
      <g clipPath={`url(#${id}-l)`}>{left}</g>
      <g clipPath={`url(#${id}-r)`}>{right}</g>
      <Frame color={color} edge={edge} />
    </svg>
  );
}
