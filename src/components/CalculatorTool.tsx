import { type RefObject, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookmarkPlus,
  Check,
  Copy,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  calculateStatistics,
  DEFAULT_DATASET,
  formatSigned,
  formatStat,
  formatSummaryText,
  loadHistory,
  parseDatasetInput,
  SAMPLE_PRESETS,
  saveHistory,
  type HistoryEntry,
  type StatMode,
} from '../lib/stats';
import { BellCurveChart } from './BellCurveChart';

interface CalculatorToolProps {
  inputRef: RefObject<HTMLTextAreaElement | null>;
}

export function CalculatorTool({ inputRef }: CalculatorToolProps) {
  const [rawInput, setRawInput] = useState<string>(DEFAULT_DATASET);
  const [mode, setMode] = useState<StatMode>('population');
  const [copied, setCopied] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [showAllRows, setShowAllRows] = useState(false);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  const parsed = useMemo(() => parseDatasetInput(rawInput), [rawInput]);
  const stats = useMemo(
    () => (parsed.values.length > 0 ? calculateStatistics(parsed.values) : null),
    [parsed.values]
  );

  const activeBands = stats
    ? mode === 'population'
      ? stats.populationBands
      : stats.sampleBands
    : null;

  const activeCV = stats
    ? mode === 'population'
      ? stats.populationCV
      : stats.sampleCV
    : null;

  const hasInvalidTokens = parsed.invalidTokens.length > 0;
  const sampleNeedsTwo = mode === 'sample' && stats !== null && stats.count < 2;

  const handleCopy = async () => {
    if (!stats) return;
    const text = formatSummaryText(stats, mode);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', 'true');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } finally {
        document.body.removeChild(helper);
      }
    }
  };

  const handleSaveToHistory = () => {
    if (!stats) return;
    const trimmed = rawInput.trim();
    const entry: HistoryEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      rawInput: trimmed,
      mode,
      count: stats.count,
      mean: stats.mean,
      populationSD: stats.populationSD,
      sampleSD: stats.sampleSD,
      timestamp: Date.now(),
    };

    const deduped = history.filter(
      (item) => !(item.rawInput === entry.rawInput && item.mode === entry.mode)
    );
    const updated = [entry, ...deduped].slice(0, 12);
    setHistory(updated);
    saveHistory(updated);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  const handleRestore = (entry: HistoryEntry) => {
    setRawInput(entry.rawInput);
    setMode(entry.mode);
    inputRef.current?.focus();
  };

  const handleDeleteHistoryItem = (id: string) => {
    const updated = history.filter((item) => item.id !== id);
    setHistory(updated);
    saveHistory(updated);
  };

  const handleClearHistory = () => {
    setHistory([]);
    saveHistory([]);
  };

  const visibleRows = stats
    ? showAllRows
      ? stats.rows
      : stats.rows.slice(0, 20)
    : [];

  return (
    <section
      id="calculator-tool"
      aria-label="Standard deviation calculator workspace"
      className="space-y-8"
    >
      {/* Primary Split Panel: Input + Core Results */}
      <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Dataset Input & Mode Controls */}
          <div className="flex flex-col border-b border-[#E2E8F0] p-5 sm:p-6 lg:col-span-5 lg:border-b-0 lg:border-r">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label
                htmlFor="dataset-input"
                className="text-sm font-semibold text-[#0F172A]"
              >
                Enter your numbers
              </label>

              {/* Interactive Segmented Toggle: Population vs Sample */}
              <div
                role="group"
                aria-label="Standard deviation mode"
                className="inline-flex rounded-lg bg-[#F1F5F9] p-1"
              >
                <button
                  type="button"
                  onClick={() => setMode('population')}
                  aria-pressed={mode === 'population'}
                  className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    mode === 'population'
                      ? 'bg-[#0F4C81] text-white shadow-sm'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  Population (σ)
                </button>
                <button
                  type="button"
                  onClick={() => setMode('sample')}
                  aria-pressed={mode === 'sample'}
                  className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    mode === 'sample'
                      ? 'bg-[#0D9488] text-white shadow-sm'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  Sample (s)
                </button>
              </div>
            </div>

            <p className="mt-1.5 text-xs text-[#64748B]">
              Separate values with commas, spaces, tabs, or line breaks. Both population and sample results are shown side by side.
            </p>

            <textarea
              ref={inputRef}
              id="dataset-input"
              value={rawInput}
              onChange={(e) => setRawInput(e.target.value)}
              rows={6}
              spellCheck={false}
              placeholder="Example: 2, 4, 4, 4, 5, 5, 7, 9"
              aria-describedby="dataset-validation"
              className="mt-3 w-full flex-1 resize-y rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-3.5 font-mono text-sm leading-relaxed text-[#0F172A] tabular-nums placeholder:text-[#94A3B8] focus:border-[#0F4C81] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F4C81]/15"
            />

            {/* Validation Messages (never hue-only: always icon + text) */}
            <div id="dataset-validation" aria-live="polite" className="mt-2.5 space-y-1.5">
              {hasInvalidTokens && (
                <div className="flex items-start gap-2 rounded-md border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-xs text-[#991B1B]">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>
                    <strong className="font-semibold">Ignored non-numeric input:</strong>{' '}
                    <span className="font-mono">
                      {parsed.invalidTokens.slice(0, 6).join(', ')}
                      {parsed.invalidTokens.length > 6
                        ? ` (+${parsed.invalidTokens.length - 6} more)`
                        : ''}
                    </span>
                    . Edit or remove these entries for an exact dataset count.
                  </span>
                </div>
              )}

              {sampleNeedsTwo && (
                <div className="flex items-start gap-2 rounded-md border border-[#FDE68A] bg-[#FFFBEB] px-3 py-2 text-xs text-[#92400E]">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>
                    <strong className="font-semibold">Sample SD needs at least 2 values:</strong>{' '}
                    With n = 1, dividing by n − 1 is undefined. Add another number or switch to Population (σ).
                  </span>
                </div>
              )}

              {!hasInvalidTokens && stats && (
                <p className="text-xs text-[#475569]">
                  Parsed <strong className="font-mono font-semibold text-[#0F172A]">{stats.count}</strong> valid{' '}
                  {stats.count === 1 ? 'number' : 'numbers'} · Active formula uses{' '}
                  <strong className="font-semibold text-[#0F172A]">
                    {mode === 'population' ? 'N' : 'n − 1'}
                  </strong>
                </p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setRawInput(DEFAULT_DATASET);
                  setMode('population');
                }}
                className="min-h-[38px] whitespace-nowrap rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] transition-colors hover:bg-[#F1F5F9]"
              >
                Sample Data
              </button>
              <button
                type="button"
                onClick={() => setRawInput('')}
                className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#475569] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Clear
              </button>
              <button
                type="button"
                onClick={handleSaveToHistory}
                disabled={!stats}
                className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] transition-colors hover:bg-[#F1F5F9] disabled:cursor-not-allowed disabled:opacity-45"
              >
                {savedNotice ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#0D9488]" />
                    Saved
                  </>
                ) : (
                  <>
                    <BookmarkPlus className="h-3.5 w-3.5" />
                    Save to History
                  </>
                )}
              </button>
            </div>

            {/* Quick Presets */}
            <div className="mt-5 border-t border-[#E2E8F0] pt-4">
              <p className="text-xs font-medium text-[#64748B]">Quick datasets</p>
              <div className="mt-2 flex flex-col gap-1.5">
                {SAMPLE_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setRawInput(preset.data);
                      setMode(preset.mode);
                    }}
                    className="flex items-center justify-between rounded-md px-2.5 py-2 text-left text-xs transition-colors hover:bg-[#F1F5F9]"
                  >
                    <span className="font-medium text-[#0F172A]">{preset.label}</span>
                    <span className="font-mono text-[#64748B] tabular-nums">{preset.description}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Live Results Readout */}
          <div className="flex flex-col p-5 sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-lg font-bold text-[#0F172A]">
                Calculated Results
              </h2>
              <button
                type="button"
                onClick={handleCopy}
                disabled={!stats}
                className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-md bg-[#0F4C81] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0B3A63] disabled:cursor-not-allowed disabled:opacity-45"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied Results
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Results
                  </>
                )}
              </button>
            </div>

            {!stats ? (
              <div className="flex flex-1 flex-col items-center justify-center py-16 text-center">
                <p className="text-sm font-medium text-[#0F172A]">
                  Enter one or more numbers to compute standard deviation.
                </p>
                <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-[#64748B]">
                  Try pasting a column from a spreadsheet or load the classic test set (2, 4, 4, 4, 5, 5, 7, 9).
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setRawInput(DEFAULT_DATASET);
                    setMode('population');
                  }}
                  className="mt-4 min-h-[38px] rounded-md border border-[#CBD5E1] bg-white px-4 py-1.5 text-xs font-semibold text-[#0F4C81] hover:bg-[#F8FAFC]"
                >
                  Load Classic Test Set
                </button>
              </div>
            ) : (
              <>
                {/* Dual Highlight Row: Show BOTH Population & Sample SD */}
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setMode('population')}
                    className={`rounded-lg border p-4 text-left transition-colors ${
                      mode === 'population'
                        ? 'border-[#0F4C81] bg-[#0F4C81]/[0.04]'
                        : 'border-[#E2E8F0] bg-[#F8FAFC]/70 hover:border-[#CBD5E1]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#0F4C81]">
                        Population SD (<span className="math-symbol">σ</span>)
                      </span>
                      <span className="text-[#64748B]">
                        {mode === 'population' ? 'Active' : 'Divisor N'}
                      </span>
                    </div>
                    <p className="mt-2 font-mono text-3xl font-semibold tracking-tight text-[#0F172A] tabular-nums">
                      {formatStat(stats.populationSD, 6)}
                    </p>
                    <p className="mt-1.5 text-xs text-[#475569] tabular-nums">
                      Variance (<span className="math-symbol">σ²</span>):{' '}
                      <span className="font-mono font-medium text-[#0F172A]">
                        {formatStat(stats.populationVariance, 6)}
                      </span>
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMode('sample')}
                    className={`rounded-lg border p-4 text-left transition-colors ${
                      mode === 'sample'
                        ? 'border-[#0D9488] bg-[#0D9488]/[0.05]'
                        : 'border-[#E2E8F0] bg-[#F8FAFC]/70 hover:border-[#CBD5E1]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#0D9488]">
                        Sample SD (<span className="math-symbol">s</span>)
                      </span>
                      <span className="text-[#64748B]">
                        {mode === 'sample' ? 'Active' : 'Divisor n − 1'}
                      </span>
                    </div>
                    <p className="mt-2 font-mono text-3xl font-semibold tracking-tight text-[#0F172A] tabular-nums">
                      {stats.sampleSD !== null ? formatStat(stats.sampleSD, 6) : 'Undefined'}
                    </p>
                    <p className="mt-1.5 text-xs text-[#475569] tabular-nums">
                      Variance (<span className="math-symbol">s²</span>):{' '}
                      <span className="font-mono font-medium text-[#0F172A]">
                        {stats.sampleVariance !== null ? formatStat(stats.sampleVariance, 6) : 'n < 2'}
                      </span>
                    </p>
                  </button>
                </div>

                {/* Hairline Summary Statistics Grid */}
                <dl className="mt-6 grid grid-cols-2 divide-y divide-[#E2E8F0] border-t border-[#E2E8F0] sm:grid-cols-3">
                  {[
                    { label: 'Mean (x̄ / μ)', value: formatStat(stats.mean, 6) },
                    { label: 'Count (n)', value: String(stats.count) },
                    { label: 'Sum (Σx)', value: formatStat(stats.sum, 6) },
                    { label: 'Median', value: formatStat(stats.median, 6) },
                    { label: 'Min / Max', value: `${formatStat(stats.min, 4)} / ${formatStat(stats.max, 4)}` },
                    { label: 'Range (Max − Min)', value: formatStat(stats.range, 6) },
                    {
                      label: `CV (${mode === 'population' ? 'σ/|μ|' : 's/|x̄|'})`,
                      value: activeCV !== null ? `${formatStat(activeCV, 2)}%` : 'Undefined',
                    },
                    {
                      label: 'Standard Error (s/√n)',
                      value: stats.standardError !== null ? formatStat(stats.standardError, 6) : 'n < 2',
                    },
                    {
                      label: 'Sum of Sq. Dev. (SS)',
                      value: formatStat(stats.sumSquaredDeviations, 6),
                    },
                  ].map((metric) => (
                    <div key={metric.label} className="py-3.5 pr-4">
                      <dt className="text-xs text-[#64748B]">{metric.label}</dt>
                      <dd className="mt-1 font-mono text-sm font-semibold text-[#0F172A] tabular-nums">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* Active Empirical Rule Range Strips */}
                <div className="mt-5 border-t border-[#E2E8F0] pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-sans text-xs font-semibold text-[#0F172A]">
                      Margin-style ±1 / ±2 / ±3 SD ranges ({mode === 'population' ? 'Population σ' : 'Sample s'})
                    </h3>
                    <span className="text-xs text-[#64748B]">
                      Normal rule vs. your data
                    </span>
                  </div>

                  {activeBands ? (
                    <div className="mt-3 overflow-x-auto">
                      <table className="w-full min-w-[440px] border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-[#E2E8F0] text-left text-[#64748B]">
                            <th className="py-2 pr-3 font-medium">Interval</th>
                            <th className="py-2 pr-3 font-medium">Rule %</th>
                            <th className="py-2 pr-3 font-medium">Range (Low to High)</th>
                            <th className="py-2 text-right font-medium">In Your Data</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F1F5F9] font-mono tabular-nums">
                          {activeBands.map((band) => (
                            <tr key={band.multiplier}>
                              <td className="py-2 pr-3 font-sans font-semibold text-[#0F172A]">
                                Mean ± {band.multiplier} SD
                              </td>
                              <td className="py-2 pr-3 text-[#475569]">{band.empiricalPercent}</td>
                              <td className="py-2 pr-3 text-[#0F172A]">
                                {formatStat(band.lower, 3)} to {formatStat(band.upper, 3)}
                              </td>
                              <td className="py-2 text-right text-[#475569]">
                                {band.actualCount}/{stats.count} ({formatStat(band.actualPercent, 1)}%)
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className="mt-2 text-xs text-[#64748B]">
                      Add at least 2 values to compute sample ±1/2/3 SD ranges.
                    </p>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Bell Curve & Dot Plot Visualizer */}
      {stats && (
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                Distribution Bell Curve &amp; Data Dots
              </h2>
              <p className="mt-1 text-sm text-[#475569]">
                Reference normal curve centered on your mean ({formatStat(stats.mean, 4)}) with each entered value plotted along the baseline.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#64748B]">
              <span>Pop σ: {formatStat(stats.populationSD, 3)}</span>
              <span aria-hidden="true">·</span>
              <span>Sample s: {stats.sampleSD !== null ? formatStat(stats.sampleSD, 3) : '—'}</span>
            </div>
          </div>
          <BellCurveChart stats={stats} mode={mode} />
        </div>
      )}

      {/* Step-by-Step Deviation Table */}
      {stats && (
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                Step-by-Step Deviation Table
              </h2>
              <p className="mt-1 text-sm text-[#475569]">
                Each observation minus the mean ({formatStat(stats.mean, 4)}), then squared and summed to obtain variance.
              </p>
            </div>
            {stats.rows.length > 20 && (
              <button
                type="button"
                onClick={() => setShowAllRows((prev) => !prev)}
                className="text-xs font-semibold text-[#0F4C81] underline underline-offset-4 hover:text-[#0B3A63]"
              >
                {showAllRows ? 'Show first 20 rows' : `Show all ${stats.rows.length} rows`}
              </button>
            )}
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#CBD5E1] text-xs text-[#475569]">
                  <th className="py-2.5 pr-4 text-left font-semibold">#</th>
                  <th className="py-2.5 px-4 text-right font-semibold">Value (x)</th>
                  <th className="py-2.5 px-4 text-right font-semibold">Deviation (x − mean)</th>
                  <th className="py-2.5 px-4 text-right font-semibold">Squared Dev. (x − mean)²</th>
                  <th className="py-2.5 pl-4 text-right font-semibold">
                    z-score ({mode === 'population' ? 'σ' : 's'})
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9] font-mono tabular-nums text-[13px]">
                {visibleRows.map((row) => {
                  const z = mode === 'population' ? row.zScorePopulation : row.zScoreSample;
                  return (
                    <tr key={row.index} className="hover:bg-[#F8FAFC]">
                      <td className="py-2.5 pr-4 text-[#64748B]">{row.index}</td>
                      <td className="py-2.5 px-4 text-right font-medium text-[#0F172A]">
                        {formatStat(row.value, 4)}
                      </td>
                      <td className="py-2.5 px-4 text-right text-[#475569]">
                        {formatSigned(row.deviation, 4)}
                      </td>
                      <td className="py-2.5 px-4 text-right text-[#0F172A]">
                        {formatStat(row.squaredDeviation, 6)}
                      </td>
                      <td className="py-2.5 pl-4 text-right text-[#475569]">
                        {z !== null ? formatSigned(z, 3) : '—'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-[#CBD5E1] bg-[#F8FAFC] font-mono text-[13px] font-semibold tabular-nums text-[#0F172A]">
                  <td className="py-3 pr-4 font-sans text-xs text-[#475569]">Totals</td>
                  <td className="py-3 px-4 text-right">Σ = {formatStat(stats.sum, 4)}</td>
                  <td className="py-3 px-4 text-right">Σ = 0</td>
                  <td className="py-3 px-4 text-right">
                    SS = {formatStat(stats.sumSquaredDeviations, 6)}
                  </td>
                  <td className="py-3 pl-4 text-right font-sans text-xs font-normal text-[#475569]">
                    {mode === 'population'
                      ? `σ² = SS / ${stats.count}`
                      : stats.count >= 2
                        ? `s² = SS / ${stats.count - 1}`
                        : 'n < 2'}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
          {!showAllRows && stats.rows.length > 20 && (
            <p className="mt-3 text-xs text-[#64748B]">
              Displaying first 20 of {stats.rows.length} rows. Summary totals above include all {stats.rows.length} values.
            </p>
          )}
        </div>
      )}

      {/* LocalStorage History */}
      <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              Saved Calculation History
            </h2>
            <p className="mt-0.5 text-xs text-[#64748B]">
              Stored privately in your browser’s localStorage. Never uploaded anywhere.
            </p>
          </div>
          {history.length > 0 && (
            <button
              type="button"
              onClick={handleClearHistory}
              className="text-xs font-medium text-[#64748B] underline underline-offset-4 hover:text-[#991B1B]"
            >
              Clear history
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <p className="mt-4 text-sm text-[#64748B]">
            No saved calculations yet. Click “Save to History” above to bookmark a dataset for quick comparison later.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-[#E2E8F0] border-t border-[#E2E8F0]">
            {history.map((item) => (
              <li
                key={item.id}
                className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <button
                  type="button"
                  onClick={() => handleRestore(item)}
                  className="min-w-0 flex-1 text-left transition-colors hover:text-[#0F4C81]"
                >
                  <p className="truncate font-mono text-xs font-medium text-[#0F172A]">
                    {item.rawInput}
                  </p>
                  <p className="mt-1 text-xs text-[#64748B] tabular-nums">
                    {item.mode === 'population' ? 'Population (σ)' : 'Sample (s)'} · n = {item.count} · Mean {formatStat(item.mean, 3)} ·{' '}
                    σ = {formatStat(item.populationSD, 3)}
                    {item.sampleSD !== null ? ` · s = ${formatStat(item.sampleSD, 3)}` : ''}
                  </p>
                </button>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="text-[11px] text-[#64748B]">
                    {new Date(item.timestamp).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDeleteHistoryItem(item.id)}
                    aria-label="Remove saved calculation"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#64748B] hover:bg-[#FEF2F2] hover:text-[#991B1B]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
