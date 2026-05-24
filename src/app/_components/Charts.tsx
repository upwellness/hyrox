// Lightweight inline SVG charts — ไม่พึ่ง library ภายนอก
// ใช้สีจาก design system: perf (green), caution (yellow), strain (red), recovery (blue), primary (orange)

type Point = { x: number; y: number };

// -- Sparkline (line + area)
export function Sparkline({
  data,
  width = 240,
  height = 64,
  color = "var(--color-rox-primary)",
  fillOpacity = 0.18,
}: {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  fillOpacity?: number;
}) {
  if (data.length < 2) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const stepX = width / (data.length - 1);
  const points: Point[] = data.map((v, i) => ({
    x: i * stepX,
    y: height - ((v - min) / range) * (height - 8) - 4,
  }));
  const path = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
    .join(" ");
  const areaPath = `${path} L ${width} ${height} L 0 ${height} Z`;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden
    >
      <defs>
        <linearGradient id="spark-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={fillOpacity * 1.4} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={areaPath} fill="url(#spark-grad)" />
      <path d={path} stroke={color} strokeWidth={2} fill="none" strokeLinecap="round" />
    </svg>
  );
}

// -- Ring / Gauge (เปอร์เซ็นต์)
export function Ring({
  value,
  max = 100,
  size = 80,
  stroke = 8,
  color = "var(--color-rox-primary)",
  trackColor = "rgba(255,255,255,0.08)",
  label,
  sub,
}: {
  value: number;
  max?: number;
  size?: number;
  stroke?: number;
  color?: string;
  trackColor?: string;
  label?: string;
  sub?: string;
}) {
  const radius = (size - stroke) / 2;
  const circ = 2 * Math.PI * radius;
  const pct = Math.min(1, Math.max(0, value / max));
  const dash = circ * pct;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} aria-hidden>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circ}`}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: "stroke-dasharray 600ms cubic-bezier(0.16,1,0.3,1)" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {label && (
          <div className="text-rox-text-hi font-semibold text-base leading-none rox-tabular">
            {label}
          </div>
        )}
        {sub && (
          <div className="text-[10px] text-rox-text-lo uppercase tracking-wider mt-0.5">
            {sub}
          </div>
        )}
      </div>
    </div>
  );
}

// -- Multi-ring (Macros: P/C/F)
export function MacroRings({
  protein,
  carb,
  fat,
  proteinTarget,
  carbTarget,
  fatTarget,
  size = 120,
}: {
  protein: number;
  carb: number;
  fat: number;
  proteinTarget: number;
  carbTarget: number;
  fatTarget: number;
  size?: number;
}) {
  const stroke = 7;
  const layers = [
    {
      v: protein / proteinTarget,
      color: "var(--color-rox-strain)",
      r: (size - stroke) / 2,
    },
    {
      v: carb / carbTarget,
      color: "var(--color-rox-caution)",
      r: (size - stroke) / 2 - stroke - 2,
    },
    {
      v: fat / fatTarget,
      color: "var(--color-rox-recovery)",
      r: (size - stroke) / 2 - 2 * (stroke + 2),
    },
  ];

  return (
    <svg width={size} height={size} aria-hidden>
      {layers.map((L, i) => {
        const circ = 2 * Math.PI * L.r;
        const pct = Math.min(1, L.v);
        return (
          <g key={i}>
            <circle
              cx={size / 2}
              cy={size / 2}
              r={L.r}
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth={stroke}
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={L.r}
              fill="none"
              stroke={L.color}
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={`${circ * pct} ${circ}`}
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
              style={{ transition: "stroke-dasharray 600ms cubic-bezier(0.16,1,0.3,1)" }}
            />
          </g>
        );
      })}
    </svg>
  );
}

// -- Bar chart แนวตั้ง
export function VerticalBars({
  data,
  labels,
  width = 280,
  height = 120,
  highlight,
}: {
  data: number[];
  labels?: string[];
  width?: number;
  height?: number;
  highlight?: number; // index ที่ highlight
}) {
  const max = Math.max(...data);
  const barW = width / data.length - 6;
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height + 18}`} aria-hidden>
      {data.map((v, i) => {
        const h = (v / max) * (height - 10);
        const x = i * (width / data.length) + 3;
        const y = height - h;
        const isHi = i === highlight;
        return (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width={barW}
              height={h}
              rx={2}
              fill={isHi ? "var(--color-rox-primary)" : "rgba(255,255,255,0.15)"}
            />
            {labels?.[i] && (
              <text
                x={x + barW / 2}
                y={height + 12}
                textAnchor="middle"
                fontSize="9"
                fill="var(--color-rox-text-lo)"
                fontFamily="var(--font-mono-rox)"
              >
                {labels[i]}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// -- Progress bar (horizontal)
export function ProgressBar({
  value,
  max = 100,
  color = "var(--color-rox-primary)",
  height = 6,
}: {
  value: number;
  max?: number;
  color?: string;
  height?: number;
}) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div
      className="w-full rounded-full overflow-hidden"
      style={{ height, background: "rgba(255,255,255,0.06)" }}
    >
      <div
        className="h-full rounded-full transition-all duration-700 ease-out"
        style={{ width: `${pct}%`, background: color }}
      />
    </div>
  );
}
