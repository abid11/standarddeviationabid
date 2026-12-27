import { Fragment, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getRelatedArticles, type BlogArticle } from '../data/articles';
import { AdSlot } from '../components/AdSlot';

interface BlogArticlePageProps {
  article: BlogArticle;
  onNavigate: (path: string) => void;
}

function renderInlineLinks(text: string, onNavigate: (path: string) => void): ReactNode[] {
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = linkRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const label = match[1];
    const href = match[2];
    const isInternal = href.startsWith('/');
    nodes.push(
      <a
        key={`${href}-${match.index}`}
        href={href}
        onClick={(e) => {
          if (isInternal) {
            e.preventDefault();
            onNavigate(href);
          }
        }}
        className="font-medium text-[#0F4C81] underline underline-offset-3 hover:text-[#0B3A63]"
      >
        {label}
      </a>
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

export function BlogArticlePage({ article, onNavigate }: BlogArticlePageProps) {
  const related = getRelatedArticles(article.relatedSlugs);

  return (
    <main className="mx-auto max-w-4xl px-4 pb-10 pt-10 sm:px-6">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="hover:text-[#0F4C81] hover:underline underline-offset-2"
        >
          Calculator
        </a>
        <span aria-hidden="true">/</span>
        <a
          href="/blog"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/blog');
          }}
          className="hover:text-[#0F4C81] hover:underline underline-offset-2"
        >
          Guides
        </a>
        <span aria-hidden="true">/</span>
        <span className="truncate text-[#0F172A]">{article.category}</span>
      </nav>

      <article>
        <header className="border-b border-[#E2E8F0] pb-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
            <span className="font-semibold text-[#0F4C81]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>Published {article.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-[#0F172A] sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#475569]">
            {article.excerpt}
          </p>
        </header>

        <AdSlot variant="inline" className="my-8" />

        <div className="prose-editorial mt-6">
          {article.sections.map((section, idx) => (
            <Fragment key={section.heading}>
              <section>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p key={pIdx}>{renderInlineLinks(paragraph, onNavigate)}</p>
                ))}
                {section.formula && (
                  <div className="my-5 overflow-x-auto rounded-lg border border-[#E2E8F0] bg-white px-4 py-4 text-center font-mono text-sm font-medium text-[#0F172A] sm:text-base">
                    {section.formula}
                  </div>
                )}
                {section.listItems && (
                  <ul>
                    {section.listItems.map((item, lIdx) => (
                      <li key={lIdx}>{renderInlineLinks(item, onNavigate)}</li>
                    ))}
                  </ul>
                )}
                {section.table && (
                  <div className="my-6 overflow-x-auto rounded-lg border border-[#E2E8F0] bg-white">
                    <table className="w-full min-w-[420px] border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-[#CBD5E1] bg-[#F8FAFC] text-left text-xs text-[#475569]">
                          {section.table.headers.map((header) => (
                            <th key={header} className="px-4 py-2.5 font-semibold">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F1F5F9] font-mono tabular-nums text-[13px] text-[#0F172A]">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-2.5 ${cIdx === 0 ? 'font-sans font-medium' : ''}`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
              {idx === 2 && <AdSlot variant="inline" className="my-8" />}
            </Fragment>
          ))}
        </div>

        {/* Inline CTA back to Calculator */}
        <div className="mt-10 flex flex-col gap-4 rounded-xl border border-[#E2E8F0] bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              Try these formulas on your own numbers
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Paste any dataset into the calculator to inspect both population and sample results,
              empirical bands, and the live bell curve.
            </p>
          </div>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-md bg-[#0F4C81] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0B3A63]"
          >
            Open Calculator
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </article>

      {/* Related Guides */}
      {related.length > 0 && (
        <section aria-labelledby="related-articles-heading" className="mt-12 border-t border-[#E2E8F0] pt-10">
          <h2 id="related-articles-heading" className="font-display text-xl font-bold text-[#0F172A]">
            Continue Reading
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {related.map((item) => (
              <a
                key={item.slug}
                href={`/blog/${item.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/blog/${item.slug}`);
                }}
                className="group rounded-xl border border-[#E2E8F0] bg-white p-5 transition-colors hover:border-[#0F4C81]/50"
              >
                <p className="text-xs text-[#64748B]">
                  {item.category} · {item.readTime}
                </p>
                <h3 className="mt-2 font-display text-base font-semibold leading-snug text-[#0F172A] group-hover:text-[#0F4C81]">
                  {item.title}
                </h3>
              </a>
            ))}
          </div>
        </section>
      )}

      <div className="mt-10">
        <a
          href="/blog"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/blog');
          }}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#475569] hover:text-[#0F4C81]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all guides
        </a>
      </div>
    </main>
  );
}
