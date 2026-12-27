import { useMemo, useState } from 'react';
import { formatSigned, formatStat, type StatMode, type StatsResult } from '../lib/stats';

interface BellCurveChartProps {
  stats: StatsResult;
  mode: StatMode;
}

const VIEW_WIDTH = 720;
const VIEW_HEIGHT = 290;
const PAD_LEFT = 36;
const PAD_RIGHT = 36;
const PAD_TOP = 28;
const BASELINE_Y = 222;
const CURVE_HEIGHT = 178;

function normalPdf(z: number): number {
  return Math.exp(-0.5 * z * z);
}

interface StackedDot {
  id: string;
  value: number;
  x: number;
  y: number;
  deviation: number;
  zScore: number | null;
}

export function BellCurveChart({ stats, mode }: BellCurveChartProps) {
  const [hoveredDot, setHoveredDot] = useState<StackedDot | null>(null);

  const activeSD = mode === 'population' ? stats.populationSD : stats.sampleSD;
  const effectiveSD = activeSD ?? stats.populationSD;
  const hasSpread = effectiveSD > 0 && Number.isFinite(effectiveSD);
  const accentColor = mode === 'population' ? '#0F4C81' : '#0D9488';

  const chartData = useMemo(() => {
    const plotWidth = VIEW_WIDTH - PAD_LEFT - PAD_RIGHT;
    const mean = stats.mean;

    if (!hasSpread) {
      const centerX = PAD_LEFT + plotWidth / 2;
      const dots: StackedDot[] = stats.values.slice(0, 60).map((value, idx) => ({
        id: `${idx}-${value}`,
        value,
        x: centerX,
        y: BASELINE_Y - 12 - (idx % 12) * 11,
        deviation: 0,
        zScore: null,
      }));
      return {
        xMin: mean - 1,
        xMax: mean + 1,
        toX: () => centerX,
        curvePath: '',
        bandPath: () => '',
        dots,
        ticks: [{ z: 0, x: centerX, label: formatStat(mean, 3), sub: 'Mean' }],
      };
    }

    const maxAbsZ = Math.max(
      3.5,
      ...stats.values.map((v) => Math.min(5, Math.abs((v - mean) / effectiveSD) + 0.35))
    );
    const zBound = Math.min(4.8, Math.max(3.5, maxAbsZ));
    const xMin = mean - zBound * effectiveSD;
    const xMax = mean + zBound * effectiveSD;
    const toX = (val: number) => PAD_LEFT + ((val - xMin) / (xMax - xMin)) * plotWidth;

    const steps = 160;
    const buildCurvePoints = (zStart: number, zEnd: number) => {
      const pts: Array<[number, number]> = [];
      for (let i = 0; i <= steps; i++) {
        const z = zStart + ((zEnd - zStart) * i) / steps;
        const x = toX(mean + z * effectiveSD);
        const y = BASELINE_Y - normalPdf(z) * CURVE_HEIGHT;
        pts.push([x, y]);
      }
      return pts;
    };

    const fullPts = buildCurvePoints(-zBound, zBound);
    const curvePath = fullPts
      .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`)
      .join(' ');

    const bandPath = (k: number) => {
      const left = Math.max(-zBound, -k);
      const right = Math.min(zBound, k);
      const pts = buildCurvePoints(left, right);
      if (pts.length === 0) return '';
      const firstX = pts[0][0];
      const lastX = pts[pts.length - 1][0];
      return `${pts
        .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`)
        .join(' ')} L${lastX.toFixed(2)},${BASELINE_Y} L${firstX.toFixed(2)},${BASELINE_Y} Z`;
    };

    // Stack nearby dots cleanly on the dot-plot baseline
    const bins = new Map<number, number>();
    const rawDots = stats.values.slice(0, 120).map((value, idx) => {
      const x = toX(value);
      const binKey = Math.round(x / 10);
      const stackIdx = bins.get(binKey) ?? 0;
      bins.set(binKey, stackIdx + 1);
      const y = BASELINE_Y - 8 - Math.min(stackIdx, 10) * 11;
      const deviation = value - mean;
      const zScore = deviation / effectiveSD;
      return {
        id: `${idx}-${value}`,
        value,
        x,
        y,
        deviation,
        zScore,
      };
    });

    const ticks = [-3, -2, -1, 0, 1, 2, 3].map((z) => ({
      z,
      x: toX(mean + z * effectiveSD),
      label: formatStat(mean + z * effectiveSD, 2),
      sub: z === 0 ? (mode === 'population' ? 'μ' : 'x̄') : `${z > 0 ? `+${z}` : z}${mode === 'population' ? 'σ' : 's'}`,
    }));

    return {
      xMin,
      xMax,
      toX,
      curvePath,
      bandPath,
      dots: rawDots,
      ticks,
    };
  }, [stats, effectiveSD, hasSpread, mode]);

  return (
    <div className="relative">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="font-medium text-[#0F172A]">
            {mode === 'population' ? 'Population Normal Curve (σ)' : 'Sample Normal Curve (s)'}
          </span>
          <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
          <span>
            ±1 SD: 68.3%
          </span>
          <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
          <span>
            ±2 SD: 95.4%
          </span>
          <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
          <span>
            ±3 SD: 99.7%
          </span>
        </div>
        <span className="text-[#64748B]">
          Hover or focus dots to inspect values
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
          role="img"
          aria-label={`Bell curve and dot plot showing mean ${formatStat(stats.mean, 3)} and ${mode} standard deviation ${formatStat(effectiveSD, 3)}`}
          className="h-auto w-full min-w-[460px] select-none"
        >
          {/* Baseline grid */}
          <line
            x1={PAD_LEFT}
            y1={BASELINE_Y}
            x2={VIEW_WIDTH - PAD_RIGHT}
            y2={BASELINE_Y}
            stroke="#CBD5E1"
            strokeWidth="1.2"
          />

          {hasSpread ? (
            <>
              {/* Empirical rule shaded bands */}
              <path
                d={chartData.bandPath(3)}
                fill={accentColor}
                fillOpacity="0.06"
              />
              <path
                d={chartData.bandPath(2)}
                fill={accentColor}
                fillOpacity="0.11"
              />
              <path
                d={chartData.bandPath(1)}
                fill={accentColor}
                fillOpacity="0.18"
              />

              {/* SD tick guide lines */}
              {chartData.ticks.map((tick) => (
                <line
                  key={`guide-${tick.z}`}
                  x1={tick.x}
                  y1={tick.z === 0 ? PAD_TOP - 4 : BASELINE_Y - normalPdf(tick.z) * CURVE_HEIGHT}
                  x2={tick.x}
                  y2={BASELINE_Y + 5}
                  stroke={tick.z === 0 ? accentColor : '#94A3B8'}
                  strokeWidth={tick.z === 0 ? 1.5 : 1}
                  strokeDasharray={tick.z === 0 ? '4 3' : '2 3'}
                />
              ))}

              {/* Normal density curve stroke */}
              <path
                d={chartData.curvePath}
                fill="none"
                stroke={accentColor}
                strokeWidth="2.4"
                strokeLinecap="round"
              />

              {/* Mean top label */}
              <text
                x={chartData.toX(stats.mean)}
                y={PAD_TOP - 10}
                textAnchor="middle"
                fill={accentColor}
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
                fontWeight="600"
              >
                Mean = {formatStat(stats.mean, 3)}
              </text>
            </>
          ) : (
            <text
              x={VIEW_WIDTH / 2}
              y={76}
              textAnchor="middle"
              fill="#475569"
              fontSize="13"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              All values are identical (SD = 0). No bell-curve spread to plot.
            </text>
          )}

          {/* Individual data points (dot plot) */}
          {chartData.dots.map((dot) => {
            const isHovered = hoveredDot?.id === dot.id;
            return (
              <circle
                key={dot.id}
                cx={dot.x}
                cy={dot.y}
                r={isHovered ? 6 : 4.2}
                fill={isHovered ? '#0F172A' : '#FFFFFF'}
                stroke={isHovered ? accentColor : accentColor}
                strokeWidth={isHovered ? 2.5 : 1.8}
                tabIndex={0}
                role="graphics-symbol"
                aria-label={`Value ${formatStat(dot.value, 4)}, deviation ${formatSigned(dot.deviation, 4)}`}
                onMouseEnter={() => setHoveredDot(dot)}
                onMouseLeave={() => setHoveredDot(null)}
                onFocus={() => setHoveredDot(dot)}
                onBlur={() => setHoveredDot(null)}
                className="cursor-pointer transition-transform duration-150 focus:outline-none"
              />
            );
          })}

          {/* Axis ticks & labels */}
          {chartData.ticks.map((tick) => (
            <g key={`label-${tick.z}`}>
              <text
                x={tick.x}
                y={BASELINE_Y + 21}
                textAnchor="middle"
                fill="#0F172A"
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
                fontWeight={tick.z === 0 ? '600' : '400'}
              >
                {tick.label}
              </text>
              <text
                x={tick.x}
                y={BASELINE_Y + 38}
                textAnchor="middle"
                fill="#64748B"
                fontSize="10.5"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {tick.sub}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* Live readout bar for hovered/focused dot (no layout jump) */}
      <div className="mt-2 flex min-h-[32px] items-center justify-between border-t border-[#E2E8F0] pt-2 text-xs font-mono tabular-nums text-[#475569]">
        {hoveredDot ? (
          <span>
            <strong className="font-sans font-semibold text-[#0F172A]">x = {formatStat(hoveredDot.value, 4)}</strong>
            {' · '}Deviation: {formatSigned(hoveredDot.deviation, 4)}
            {hoveredDot.zScore !== null ? ` · z-score: ${formatSigned(hoveredDot.zScore, 3)}` : ''}
          </span>
        ) : (
          <span className="font-sans text-[#64748B]">
            Showing {Math.min(stats.values.length, 120)} of {stats.count} plotted data points
            {stats.values.length > 120 ? ' (first 120 displayed as dots; curve uses all values)' : ''}
          </span>
        )}
        <span className="hidden sm:inline text-[#64748B]">
          SD = {formatStat(effectiveSD, 4)}
        </span>
      </div>
    </div>
  );
}
