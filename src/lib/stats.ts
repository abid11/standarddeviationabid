export type StatMode = 'population' | 'sample';

export interface DeviationRow {
  index: number;
  value: number;
  deviation: number;
  squaredDeviation: number;
  zScorePopulation: number | null;
  zScoreSample: number | null;
}

export interface SdRangeBand {
  multiplier: 1 | 2 | 3;
  empiricalPercent: string;
  lower: number;
  upper: number;
  actualCount: number;
  actualPercent: number;
}

export interface StatsResult {
  values: number[];
  count: number;
  sum: number;
  mean: number;
  median: number;
  min: number;
  max: number;
  range: number;
  sumSquaredDeviations: number;
  populationVariance: number;
  populationSD: number;
  sampleVariance: number | null;
  sampleSD: number | null;
  populationCV: number | null;
  sampleCV: number | null;
  standardError: number | null;
  populationSE: number;
  rows: DeviationRow[];
  populationBands: SdRangeBand[];
  sampleBands: SdRangeBand[] | null;
}

export interface ParseResult {
  values: number[];
  invalidTokens: string[];
}

export interface HistoryEntry {
  id: string;
  rawInput: string;
  mode: StatMode;
  count: number;
  mean: number;
  populationSD: number;
  sampleSD: number | null;
  timestamp: number;
}

export const DEFAULT_DATASET = '2, 4, 4, 4, 5, 5, 7, 9';

export const SAMPLE_PRESETS: Array<{ label: string; description: string; data: string; mode: StatMode }> = [
  {
    label: 'Classic Test Set',
    description: 'n = 8 · σ = 2, s ≈ 2.138',
    data: '2, 4, 4, 4, 5, 5, 7, 9',
    mode: 'population',
  },
  {
    label: 'Exam Scores',
    description: 'n = 12 · classroom scores',
    data: '68, 72, 75, 78, 81, 82, 84, 86, 88, 91, 93, 96',
    mode: 'sample',
  },
  {
    label: 'Daily Response Times',
    description: 'n = 10 · milliseconds',
    data: '112, 118, 121, 124, 126, 129, 134, 141, 148, 195',
    mode: 'sample',
  },
];

const NUMBER_PATTERN = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/;

export function parseDatasetInput(raw: string): ParseResult {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { values: [], invalidTokens: [] };
  }

  const tokens = trimmed.split(/[\s,;]+/).filter(Boolean);
  const values: number[] = [];
  const invalidTokens: string[] = [];

  for (const token of tokens) {
    if (NUMBER_PATTERN.test(token)) {
      const parsed = Number(token);
      if (Number.isFinite(parsed)) {
        values.push(parsed);
      } else {
        invalidTokens.push(token);
      }
    } else {
      invalidTokens.push(token);
    }
  }

  return { values, invalidTokens };
}

function computeMedian(sorted: number[]): number {
  const n = sorted.length;
  const mid = Math.floor(n / 2);
  if (n % 2 === 1) {
    return sorted[mid];
  }
  return (sorted[mid - 1] + sorted[mid]) / 2;
}

function computeBands(values: number[], mean: number, sd: number): SdRangeBand[] {
  const specs: Array<{ multiplier: 1 | 2 | 3; empiricalPercent: string }> = [
    { multiplier: 1, empiricalPercent: '68.27%' },
    { multiplier: 2, empiricalPercent: '95.45%' },
    { multiplier: 3, empiricalPercent: '99.73%' },
  ];

  const eps = 1e-12 * Math.max(1, Math.abs(mean), sd);

  return specs.map(({ multiplier, empiricalPercent }) => {
    const lower = mean - multiplier * sd;
    const upper = mean + multiplier * sd;
    const actualCount = values.filter((v) => v >= lower - eps && v <= upper + eps).length;
    const actualPercent = (actualCount / values.length) * 100;
    return {
      multiplier,
      empiricalPercent,
      lower,
      upper,
      actualCount,
      actualPercent,
    };
  });
}

export function calculateStatistics(values: number[]): StatsResult | null {
  const count = values.length;
  if (count === 0) {
    return null;
  }

  const sum = values.reduce((acc, v) => acc + v, 0);
  const mean = sum / count;
  const sorted = [...values].sort((a, b) => a - b);
  const min = sorted[0];
  const max = sorted[count - 1];
  const range = max - min;
  const median = computeMedian(sorted);

  let sumSquaredDeviations = 0;
  const rawDeviations = values.map((value, idx) => {
    const deviation = value - mean;
    const squaredDeviation = deviation * deviation;
    sumSquaredDeviations += squaredDeviation;
    return { index: idx + 1, value, deviation, squaredDeviation };
  });

  const populationVariance = sumSquaredDeviations / count;
  const populationSD = Math.sqrt(populationVariance);
  const populationSE = populationSD / Math.sqrt(count);

  const sampleVariance = count >= 2 ? sumSquaredDeviations / (count - 1) : null;
  const sampleSD = sampleVariance !== null ? Math.sqrt(sampleVariance) : null;
  const standardError = sampleSD !== null ? sampleSD / Math.sqrt(count) : null;

  const nonZeroMean = Math.abs(mean) > 1e-15;
  const populationCV = nonZeroMean ? (populationSD / Math.abs(mean)) * 100 : null;
  const sampleCV = nonZeroMean && sampleSD !== null ? (sampleSD / Math.abs(mean)) * 100 : null;

  const rows: DeviationRow[] = rawDeviations.map((row) => ({
    ...row,
    zScorePopulation: populationSD > 0 ? row.deviation / populationSD : null,
    zScoreSample: sampleSD !== null && sampleSD > 0 ? row.deviation / sampleSD : null,
  }));

  const populationBands = computeBands(values, mean, populationSD);
  const sampleBands = sampleSD !== null ? computeBands(values, mean, sampleSD) : null;

  return {
    values,
    count,
    sum,
    mean,
    median,
    min,
    max,
    range,
    sumSquaredDeviations,
    populationVariance,
    populationSD,
    sampleVariance,
    sampleSD,
    populationCV,
    sampleCV,
    standardError,
    populationSE,
    rows,
    populationBands,
    sampleBands,
  };
}

export function formatStat(value: number | null | undefined, decimals = 6): string {
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return '—';
  }
  const abs = Math.abs(value);
  if (abs === 0) {
    return '0';
  }
  if (abs >= 1e9 || (abs > 0 && abs < 1e-6)) {
    return value.toExponential(4);
  }
  const fixed = value.toFixed(decimals);
  return fixed.replace(/\.?0+$/, '');
}

export function formatSigned(value: number, decimals = 4): string {
  if (Math.abs(value) < 1e-12) return '0';
  const formatted = formatStat(value, decimals);
  return value > 0 ? `+${formatted}` : formatted;
}

export function formatSummaryText(stats: StatsResult, mode: StatMode): string {
  const activeSD = mode === 'population' ? stats.populationSD : stats.sampleSD;
  const activeVar = mode === 'population' ? stats.populationVariance : stats.sampleVariance;
  const activeCV = mode === 'population' ? stats.populationCV : stats.sampleCV;
  const activeBands = mode === 'population' ? stats.populationBands : stats.sampleBands;

  const lines = [
    'Standard Deviation Calculator Results',
    'Source: https://standarddeviationabid.vercel.app/',
    `Primary Mode: ${mode === 'population' ? 'Population (σ)' : 'Sample (s)'}`,
    `Count (n): ${stats.count}`,
    `Sum (Σx): ${formatStat(stats.sum)}`,
    `Mean: ${formatStat(stats.mean)}`,
    `Median: ${formatStat(stats.median)}`,
    `Min / Max / Range: ${formatStat(stats.min)} / ${formatStat(stats.max)} / ${formatStat(stats.range)}`,
    `Sum of Squared Deviations: ${formatStat(stats.sumSquaredDeviations)}`,
    `Population SD (σ): ${formatStat(stats.populationSD)}`,
    `Population Variance (σ²): ${formatStat(stats.populationVariance)}`,
    `Sample SD (s): ${stats.sampleSD !== null ? formatStat(stats.sampleSD) : 'Undefined (n < 2)'}`,
    `Sample Variance (s²): ${stats.sampleVariance !== null ? formatStat(stats.sampleVariance) : 'Undefined (n < 2)'}`,
    `Active Variance: ${activeVar !== null ? formatStat(activeVar) : 'Undefined'}`,
    `Active SD: ${activeSD !== null ? formatStat(activeSD) : 'Undefined'}`,
    `Coefficient of Variation: ${activeCV !== null ? `${formatStat(activeCV, 2)}%` : 'Undefined (mean = 0)'}`,
    `Standard Error of Mean (s/√n): ${stats.standardError !== null ? formatStat(stats.standardError) : 'Undefined (n < 2)'}`,
  ];

  if (activeBands) {
    lines.push('Empirical Rule Ranges:');
    for (const band of activeBands) {
      lines.push(
        `  ±${band.multiplier} SD (${band.empiricalPercent}): ${formatStat(band.lower, 4)} to ${formatStat(band.upper, 4)} (${band.actualCount}/${stats.count} values, ${formatStat(band.actualPercent, 1)}%)`
      );
    }
  }

  return lines.join('\n');
}

export const HISTORY_STORAGE_KEY = 'sd_calc_history_v1';
export const CONSENT_STORAGE_KEY = 'sd_cookie_consent_v1';

export function loadHistory(): HistoryEntry[] {
  try {
    const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.slice(0, 12);
  } catch {
    return [];
  }
}

export function saveHistory(entries: HistoryEntry[]): void {
  try {
    window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(entries.slice(0, 12)));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}
