import { FLEET } from "@/data/fleet";

type Pt = { x: number; y: number };

type ArmSpec = {
  id: string | null;
  a: Pt;
  b: Pt;
  c: Pt;
  d: Pt;
  w0: number;
  w1: number;
};

type BuiltArm = ArmSpec & {
  samples: Pt[];
  normals: Pt[];
  widths: number[];
  polygon: string;
  labelAt: Pt;
  labelN: Pt;
};

const SPECS: ArmSpec[] = [
  { id: null, w0: 13, w1: 2.2, a: { x: 168, y: 246 }, b: { x: 78, y: 196 }, c: { x: 62, y: 286 }, d: { x: 124, y: 348 } },
  { id: "math", w0: 26, w1: 3.2, a: { x: 188, y: 286 }, b: { x: 62, y: 340 }, c: { x: 36, y: 500 }, d: { x: 132, y: 648 } },
  { id: "hunt", w0: 28, w1: 3.4, a: { x: 228, y: 312 }, b: { x: 108, y: 410 }, c: { x: 96, y: 548 }, d: { x: 198, y: 688 } },
  { id: "audit", w0: 30, w1: 3.6, a: { x: 278, y: 324 }, b: { x: 236, y: 450 }, c: { x: 214, y: 572 }, d: { x: 286, y: 700 } },
  { id: "basilisk", w0: 28, w1: 3.4, a: { x: 332, y: 320 }, b: { x: 412, y: 438 }, c: { x: 448, y: 560 }, d: { x: 372, y: 688 } },
  { id: "govern", w0: 26, w1: 3.2, a: { x: 378, y: 300 }, b: { x: 508, y: 368 }, c: { x: 536, y: 508 }, d: { x: 454, y: 650 } },
  { id: "sweep", w0: 22, w1: 2.8, a: { x: 408, y: 268 }, b: { x: 530, y: 300 }, c: { x: 568, y: 430 }, d: { x: 498, y: 548 } },
  { id: null, w0: 12, w1: 2, a: { x: 424, y: 232 }, b: { x: 520, y: 176 }, c: { x: 556, y: 248 }, d: { x: 508, y: 324 } },
];

function sampleCubic(a: Pt, b: Pt, c: Pt, d: Pt, n: number): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const u = 1 - t;
    out.push({
      x: u * u * u * a.x + 3 * u * u * t * b.x + 3 * u * t * t * c.x + t * t * t * d.x,
      y: u * u * u * a.y + 3 * u * u * t * b.y + 3 * u * t * t * c.y + t * t * t * d.y,
    });
  }
  return out;
}

function build(spec: ArmSpec): BuiltArm {
  const samples = sampleCubic(spec.a, spec.b, spec.c, spec.d, 42);
  const normals: Pt[] = [];
  const widths: number[] = [];
  const left: Pt[] = [];
  const right: Pt[] = [];
  for (let i = 0; i < samples.length; i++) {
    const prev = samples[Math.max(0, i - 1)]!;
    const next = samples[Math.min(samples.length - 1, i + 1)]!;
    const dx = next.x - prev.x;
    const dy = next.y - prev.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const t = i / (samples.length - 1);
    const width = spec.w0 * (1 - t) ** 0.82 + spec.w1;
    normals.push({ x: nx, y: ny });
    widths.push(width);
    const p = samples[i]!;
    left.push({ x: p.x + nx * width, y: p.y + ny * width });
    right.push({ x: p.x - nx * width, y: p.y - ny * width });
  }
  const ring = [...left, ...right.reverse()];
  const polygon =
    ring.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ") + " Z";
  const li = samples.length - 5;
  return {
    ...spec,
    samples,
    normals,
    widths,
    polygon,
    labelAt: samples[li]!,
    labelN: normals[li]!,
  };
}

const ARMS = SPECS.map(build);

const SPOTS: Array<[number, number, number, number]> = [
  [248, 154, 8, 0],
  [292, 132, 5, 0.6],
  [338, 148, 7, 1.1],
  [362, 188, 4, 1.8],
  [236, 196, 6, 0.4],
  [274, 214, 4, 1.4],
  [318, 228, 5, 2.1],
  [210, 168, 3.5, 2.4],
];

const ORDER = [0, 7, 1, 6, 2, 5, 4, 3];

function armFill(id: string | null, selected: boolean, ok: boolean): string {
  if (id == null) return "var(--color-belly)";
  if (selected) return "var(--color-arm-hot)";
  if (ok) return "var(--color-arm-live)";
  return "var(--color-arm)";
}

export function Octopus({
  selectedId,
  okIds,
  onSelect,
}: {
  selectedId: string;
  okIds: ReadonlySet<string>;
  onSelect: (id: string) => void;
}) {
  return (
    <svg viewBox="40 90 540 640" role="img" aria-label="Octopus. Each long arm is one Grok bot." className="h-auto w-full">
      <ellipse cx="300" cy="318" rx="148" ry="34" fill="var(--color-belly)" />
      {ORDER.map((index) => {
        const arm = ARMS[index]!;
        const bot = arm.id ? FLEET.find((b) => b.id === arm.id) : undefined;
        const ok = arm.id != null && okIds.has(arm.id);
        const selected = arm.id === selectedId;
        const suckerEvery = 3;
        return (
          <g
            key={arm.id ?? `spare-${index}`}
            className="arm"
            style={{
              transformOrigin: `${arm.a.x}px ${arm.a.y}px`,
              animationDuration: `${6.2 + index * 0.45}s`,
              animationDelay: `${index * -0.7}s`,
            }}
          >
            <path
              d={arm.polygon}
              fill={armFill(arm.id, selected, ok)}
              stroke={selected ? "var(--color-phosphor)" : "transparent"}
              strokeWidth={selected ? 1.4 : 0}
              opacity={arm.id == null ? 0.85 : 1}
            />
            {arm.samples.map((p, i) => {
              if (i < 4 || i > arm.samples.length - 4 || i % suckerEvery !== 0) return null;
              const lit = ok;
              const r = Math.max(1.7, (arm.widths[i] ?? 4) * 0.34);
              return (
                <circle
                  key={i}
                  cx={p.x}
                  cy={p.y}
                  r={lit ? r + 0.6 : r}
                  fill={lit ? "var(--color-phosphor)" : "var(--color-sucker)"}
                  opacity={arm.id == null ? 0.4 : lit ? 1 : 0.9}
                />
              );
            })}
            {bot ? (
              <text
                x={arm.labelAt.x + arm.labelN.x * ((arm.widths[arm.samples.length - 5] ?? 8) + 14)}
                y={arm.labelAt.y + arm.labelN.y * ((arm.widths[arm.samples.length - 5] ?? 8) + 14)}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={selected ? "var(--color-phosphor)" : "var(--color-foam)"}
                fontFamily="IBM Plex Mono, ui-monospace, monospace"
                fontSize="13"
              >
                {String(FLEET.findIndex((b) => b.id === bot.id) + 1).padStart(2, "0")}
              </text>
            ) : null}
            {arm.id ? (
              <path
                d={arm.polygon}
                fill="transparent"
                className="cursor-pointer"
                tabIndex={0}
                role="button"
                aria-pressed={selected}
                aria-label={`${bot?.name ?? arm.id}. ${bot?.role ?? ""}`}
                onClick={() => onSelect(arm.id!)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelect(arm.id!);
                  }
                }}
              />
            ) : null}
          </g>
        );
      })}
      <g className="mantle">
        <ellipse cx="300" cy="196" rx="126" ry="108" fill="var(--color-arm-live)" />
        <ellipse cx="286" cy="168" rx="78" ry="52" fill="var(--color-arm-hot)" opacity="0.55" />
        <ellipse cx="274" cy="228" rx="70" ry="42" fill="var(--color-belly)" opacity="0.65" />
        {SPOTS.map(([x, y, r, delay]) => (
          <circle
            key={`${x}-${y}`}
            className="spot"
            cx={x}
            cy={y}
            r={r}
            fill="var(--color-phosphor)"
            style={{ animationDelay: `${delay}s` }}
          />
        ))}
        <ellipse cx="352" cy="186" rx="22" ry="26" fill="var(--color-mist)" />
        <ellipse cx="358" cy="188" rx="8" ry="16" fill="var(--color-ink)" />
        <circle cx="362" cy="178" r="3" fill="var(--color-phosphor)" />
      </g>
    </svg>
  );
}
