import type { Layer } from "@/content/projects";

const W = 170; // half the width of a slab
const H = 85; // half its height
const T = 46; // thickness
const GAP = 88; // distance between slabs
const CX = 200;

/** The parts of a system, drawn as a stack of slabs with the interface on top. */
export function Slabs({ layers, className }: { layers: Layer[]; className?: string }) {
  const height = 2 * H + T + GAP * (layers.length - 1) + 50;
  const slabs = layers.map((layer, i) => ({ ...layer, y: 10 + i * GAP })).reverse();

  return (
    <svg
      viewBox={`0 0 400 ${height}`}
      className={className}
      role="img"
      aria-label={`System layers, top to bottom: ${layers.map((l) => l.label).join(", ")}`}
    >
      <polygon
        points={`${CX},${height - 2 * H - 4} ${CX + W + 24},${height - H - 4} ${CX},${height - 4} ${CX - W - 24},${height - H - 4}`}
        fill="#17141f"
        opacity="0.16"
      />
      {slabs.map(({ label, fill, side, ink, y }) => {
        const mid = y + H;
        const front = y + 2 * H;
        const isTop = label === layers[0].label;
        return (
          <g key={label}>
            <polygon points={`${CX},${y} ${CX + W},${mid} ${CX},${front} ${CX - W},${mid}`} fill={fill} />
            <polygon points={`${CX - W},${mid} ${CX},${front} ${CX},${front + T} ${CX - W},${mid + T}`} fill={side} />
            <polygon points={`${CX + W},${mid} ${CX},${front} ${CX},${front + T} ${CX + W},${mid + T}`} fill={side} />
            <polygon
              points={`${CX + W},${mid} ${CX},${front} ${CX},${front + T} ${CX + W},${mid + T}`}
              fill="#17141f"
              opacity="0.22"
            />
            <text
              transform={`matrix(1 0.5 0 1 ${CX - W + 16} ${mid + 38})`}
              fill={ink}
              fontSize="21"
              fontWeight="700"
            >
              {label}
            </text>
            {isTop && <Screen y={y} dark={ink === "#ffffff"} />}
          </g>
        );
      })}
    </svg>
  );
}

/** A small page layout lying flat on the top slab. */
function Screen({ y, dark }: { y: number; dark: boolean }) {
  const line = dark ? "#ffffff" : "#17141f";
  return (
    <g transform={`matrix(${W / 100} ${H / 100} ${-W / 100} ${H / 100} ${CX} ${y})`}>
      <rect x="10" y="10" width="80" height="9" rx="2" fill={line} />
      <rect x="10" y="27" width="36" height="30" rx="2" fill="#40d9cf" />
      <rect x="54" y="29" width="36" height="5" rx="2" fill={line} />
      <rect x="54" y="39" width="28" height="5" rx="2" fill={line} opacity="0.5" />
      <rect x="54" y="49" width="18" height="8" rx="2" fill="#e2452f" />
      <rect x="10" y="66" width="22" height="24" rx="2" fill={line} opacity="0.2" />
      <rect x="39" y="66" width="22" height="24" rx="2" fill={line} opacity="0.2" />
      <rect x="68" y="66" width="22" height="24" rx="2" fill={line} opacity="0.2" />
    </g>
  );
}
