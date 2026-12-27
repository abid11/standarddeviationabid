import { type RefObject, useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { CalculatorTool } from '../components/CalculatorTool';
import { AdSlot } from '../components/AdSlot';
import { HOME_FAQS } from '../lib/seo';
import { ALL_ARTICLES } from '../data/articles';

interface HomePageProps {
  inputRef: RefObject<HTMLTextAreaElement | null>;
  onNavigate: (path: string) => void;
}

const RELATED_RESOURCES = [
  {
    title: 'Population vs. Sample SD Guide',
    description: 'Learn exactly when to divide by N versus n − 1 and understand Bessel’s correction.',
    path: '/blog/population-vs-sample-standard-deviation',
  },
  {
    title: 'Variance Calculator Method',
    description: 'Step-by-step arithmetic for finding σ² and s², including spreadsheet shortcuts.',
    path: '/blog/how-to-calculate-variance',
  },
  {
    title: 'Empirical Rule (68–95–99.7)',
    description: 'Translate ±1, ±2, and ±3 SD intervals into approximate normal percentages.',
    path: '/blog/empirical-rule-68-95-99-7-explained',
  },
  {
    title: 'Z-Score Reference',
    description: 'Convert individual observations into standard deviations above or below the mean.',
    path: '/blog/z-scores-explained',
  },
];

export function HomePage({ inputRef, onNavigate }: HomePageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="mx-auto max-w-6xl px-4 pb-8 pt-8 sm:px-6 sm:pt-10">
      {/* Compact Hero Header keeping calculator tool immediately above the fold */}
      <div className="mb-6 max-w-3xl">
        <p className="text-xs font-medium text-[#0F4C81]">
          Free browser-based statistics tool · No sign-up required
        </p>
        <h1 className="mt-1.5 font-display text-[clamp(2rem,3.6vw,2.75rem)] font-bold leading-[1.12] tracking-tight text-[#0F172A]">
          Standard Deviation Calculator
        </h1>
        <p className="mt-2.5 text-[15px] leading-relaxed text-[#475569]">
          Compute population (<span className="math-symbol">σ</span>) and sample (
          <span className="math-symbol">s</span>) standard deviation, variance, mean, median, CV,
          standard error, empirical rule ranges, and a live bell curve with step-by-step math.
        </p>
      </div>

      {/* Core Interactive Calculator above the fold */}
      <CalculatorTool inputRef={inputRef} />

      {/* Dashed Ad Placeholder */}
      <AdSlot className="my-12" />

      {/* How It Works */}
      <section aria-labelledby="how-it-works-heading" className="border-t border-[#E2E8F0] pt-12">
        <h2
          id="how-it-works-heading"
          className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl"
        >
          How It Works
        </h2>
        <p className="mt-2 max-w-2xl text-[15px] text-[#475569]">
          Every metric updates instantaneously in your browser using IEEE-754 floating-point precision.
        </p>

        <ol className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          <li>
            <p className="font-mono text-xs font-semibold text-[#0F4C81]">01</p>
            <h3 className="mt-2 font-display text-lg font-semibold text-[#0F172A]">
              Paste or type your dataset
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Enter numbers separated by commas, spaces, tabs, or new lines. Non-numeric entries are
              flagged clearly so nothing silently distorts your mean or count.
            </p>
          </li>
          <li>
            <p className="font-mono text-xs font-semibold text-[#0F4C81]">02</p>
            <h3 className="mt-2 font-display text-lg font-semibold text-[#0F172A]">
              Compare population &amp; sample
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Both σ (divisor <span className="math-symbol">N</span>) and s (divisor{' '}
              <span className="math-symbol">n − 1</span>) calculate side by side. Toggle the active
              mode to switch the bell curve, z-scores, CV, and ±1/2/3 SD ranges.
            </p>
          </li>
          <li>
            <p className="font-mono text-xs font-semibold text-[#0F4C81]">03</p>
            <h3 className="mt-2 font-display text-lg font-semibold text-[#0F172A]">
              Inspect every step &amp; export
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Verify your arithmetic in the step-by-step deviation table, hover individual dots on
              the curve, copy formatted results, or save entries locally to browser history.
            </p>
          </li>
        </ol>
      </section>

      {/* Formula Explanation */}
      <section aria-labelledby="formulas-heading" className="mt-14 border-t border-[#E2E8F0] pt-12">
        <h2
          id="formulas-heading"
          className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl"
        >
          Standard Deviation Formulas Explained
        </h2>
        <p className="mt-2 max-w-2xl text-[15px] text-[#475569]">
          Both formulas square each distance from the mean so positive and negative deviations never
          cancel out, then take the square root to return to the original unit.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-6">
            <p className="text-xs font-semibold text-[#0F4C81]">
              Population Standard Deviation (σ)
            </p>
            <p className="mt-3 rounded-lg bg-[#F8FAFC] px-4 py-4 text-center font-mono text-base font-medium text-[#0F172A] sm:text-lg">
              σ = √[ Σ(xᵢ − μ)² / N ]
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#475569]">
              Use when your numbers include <strong>every member</strong> of the group being studied.
              Divide the sum of squared deviations by total count <span className="math-symbol">N</span>.
              For the test dataset <span className="font-mono text-xs">2, 4, 4, 4, 5, 5, 7, 9</span>:
              SS = 32, σ² = 32 / 8 = 4, so <strong>σ = 2</strong>.
            </p>
          </div>

          <div className="rounded-xl border border-[#E2E8F0] bg-white p-6">
            <p className="text-xs font-semibold text-[#0D9488]">
              Sample Standard Deviation (s)
            </p>
            <p className="mt-3 rounded-lg bg-[#F8FAFC] px-4 py-4 text-center font-mono text-base font-medium text-[#0F172A] sm:text-lg">
              s = √[ Σ(xᵢ − x̄)² / (n − 1) ]
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#475569]">
              Use when your numbers are a <strong>subset</strong> drawn from a larger population.
              Dividing by <span className="math-symbol">n − 1</span> (Bessel’s correction) removes
              downward bias. For <span className="font-mono text-xs">2, 4, 4, 4, 5, 5, 7, 9</span>:
              SS = 32, s² = 32 / 7 ≈ 4.571429, so <strong>s ≈ 2.138090</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section matching FAQPage JSON-LD */}
      <section aria-labelledby="faq-heading" className="mt-14 border-t border-[#E2E8F0] pt-12">
        <div className="max-w-3xl">
          <h2
            id="faq-heading"
            className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl"
          >
            Frequently Asked Questions
          </h2>
          <div className="mt-6 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
            {HOME_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left text-[15px] font-semibold text-[#0F172A] transition-colors hover:text-[#0F4C81]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#64748B] transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-4 pr-6 text-sm leading-relaxed text-[#475569]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related Tools & Guides + Recommended Disclosure Placeholder */}
      <section aria-labelledby="related-heading" className="mt-14 border-t border-[#E2E8F0] pt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="related-heading"
              className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl"
            >
              Related Tools &amp; Statistics Guides
            </h2>
            <p className="mt-1.5 text-[15px] text-[#475569]">
              Explore {ALL_ARTICLES.length} in-depth tutorials covering formulas, Excel functions,
              and common pitfalls.
            </p>
          </div>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F4C81] hover:underline underline-offset-4"
          >
            View all 10 guides
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {RELATED_RESOURCES.map((item) => (
            <a
              key={item.path}
              href={item.path}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.path);
              }}
              className="group flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-5 transition-colors hover:border-[#0F4C81]/50"
            >
              <div>
                <h3 className="font-display text-base font-semibold text-[#0F172A] group-hover:text-[#0F4C81]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {item.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F4C81]">
                Read guide <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </a>
          ))}
        </div>

        {/* Transparent Recommended Disclosure Placeholder */}
        <div className="mt-8 flex flex-col gap-2 rounded-lg border border-[#E2E8F0] bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs leading-relaxed text-[#475569]">
            <span className="font-semibold text-[#0F172A]">Recommended</span>
            <span aria-hidden="true" className="mx-2 text-[#CBD5E1]">·</span>
            Disclosure placeholder: future partner or textbook recommendations linked here may earn a
            referral fee at no extra cost to you.
          </div>
          <a
            href="#"
            rel="nofollow sponsored"
            onClick={(e) => e.preventDefault()}
            className="whitespace-nowrap shrink-0 text-xs font-semibold text-[#0F4C81] underline underline-offset-4 hover:text-[#0B3A63]"
          >
            Recommended resource link
          </a>
        </div>
      </section>
    </main>
  );
}
