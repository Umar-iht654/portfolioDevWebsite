/**
 * Small SVG building blocks for architecture diagrams.
 * Colours come from the site's CSS tokens, so diagrams follow light/dark mode.
 */

type NodeVariant = "service" | "store" | "external";

const nodeStyles: Record<NodeVariant, string> = {
  service: "fill-bg stroke-line-strong",
  store: "fill-accent-soft stroke-accent/45",
  external: "fill-surface stroke-line-strong",
};

export function Defs({ id }: { id: string }) {
  return (
    <defs>
      <marker
        id={`${id}-arrow`}
        viewBox="0 0 10 10"
        refX="9"
        refY="5"
        markerWidth="7"
        markerHeight="7"
        orient="auto-start-reverse"
      >
        <path d="M0,1 L9,5 L0,9 z" className="fill-muted" />
      </marker>
    </defs>
  );
}

export function Node({
  x,
  y,
  w,
  h = 52,
  title,
  sub,
  variant = "service",
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  title: string;
  sub?: string;
  variant?: NodeVariant;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={8}
        strokeWidth={1}
        strokeDasharray={variant === "external" ? "4 3" : undefined}
        className={nodeStyles[variant]}
      />
      <text
        x={x + 12}
        y={sub ? y + h / 2 - 3 : y + h / 2 + 4}
        fontSize={12.5}
        fontWeight={600}
        className="fill-fg"
      >
        {title}
      </text>
      {sub && (
        <text
          x={x + 12}
          y={y + h / 2 + 13}
          fontSize={10}
          className="fill-muted font-mono"
        >
          {sub}
        </text>
      )}
    </g>
  );
}

/** A labelled boundary, e.g. a VM or Docker network. */
export function Group({
  x,
  y,
  w,
  h,
  label,
  solid = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  solid?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={12}
        strokeWidth={1}
        strokeDasharray={solid ? undefined : "5 4"}
        className={solid ? "fill-surface stroke-line-strong" : "fill-none stroke-line-strong"}
      />
      <text
        x={x + 12}
        y={y + 18}
        fontSize={9.5}
        letterSpacing={1.2}
        className="fill-muted font-mono"
      >
        {label.toUpperCase()}
      </text>
    </g>
  );
}

export function Edge({
  d,
  arrowId,
  both = false,
  dashed = false,
}: {
  d: string;
  arrowId: string;
  both?: boolean;
  dashed?: boolean;
}) {
  return (
    <path
      d={d}
      fill="none"
      strokeWidth={1.25}
      strokeLinejoin="round"
      strokeDasharray={dashed ? "4 4" : undefined}
      markerEnd={`url(#${arrowId}-arrow)`}
      markerStart={both ? `url(#${arrowId}-arrow)` : undefined}
      className="stroke-muted"
    />
  );
}

export function Label({
  x,
  y,
  children,
  anchor = "start",
}: {
  x: number;
  y: number;
  children: string;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={10}
      textAnchor={anchor}
      className="fill-muted font-mono"
    >
      {children}
    </text>
  );
}

/** Numbered marker that matches a step in the walkthrough below the diagram. */
export function Step({ n, cx, cy }: { n: number; cx: number; cy: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={9} strokeWidth={1.25} className="fill-bg stroke-accent" />
      <text
        x={cx}
        y={cy + 3.5}
        fontSize={10}
        fontWeight={600}
        textAnchor="middle"
        className="fill-accent font-mono"
      >
        {n}
      </text>
    </g>
  );
}
