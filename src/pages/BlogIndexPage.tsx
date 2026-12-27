import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { ALL_ARTICLES, ARTICLE_CATEGORIES } from '../data/articles';
import { AdSlot } from '../components/AdSlot';

interface BlogIndexPageProps {
  onNavigate: (path: string) => void;
}

export function BlogIndexPage({ onNavigate }: BlogIndexPageProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof ARTICLE_CATEGORIES)[number]>('All');
  const [query, setQuery] = useState('');

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_ARTICLES.filter((article) => {
      const categoryMatch =
        selectedCategory === 'All' || article.category === selectedCategory;
      if (!categoryMatch) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  return (
    <main className="mx-auto max-w-6xl px-4 pb-8 pt-10 sm:px-6">
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-[#0F4C81]">
          Statistics Library · {ALL_ARTICLES.length} Complete Guides
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
          Standard Deviation Guides &amp; Tutorials
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
          Practical explanations, step-by-step worked examples, spreadsheet formulas, and real-world
          interpretation rules written to accompany the calculator.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="mt-8 flex flex-col gap-4 border-y border-[#E2E8F0] py-4 md:flex-row md:items-center md:justify-between">
        <div
          role="tablist"
          aria-label="Filter guides by category"
          className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F1F5F9] p-1"
        >
          {ARTICLE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides..."
            aria-label="Search guides"
            className="w-full rounded-md border border-[#CBD5E1] bg-white py-2 pl-9 pr-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0F4C81] focus:outline-none focus:ring-2 focus:ring-[#0F4C81]/15"
          />
        </div>
      </div>

      {/* Articles Grid */}
      {filteredArticles.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-sm font-medium text-[#0F172A]">No guides match your search.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setQuery('');
            }}
            className="mt-3 text-xs font-semibold text-[#0F4C81] underline underline-offset-4"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredArticles.map((article) => (
            <article
              key={article.slug}
              className="group flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-6 transition-colors hover:border-[#0F4C81]/50"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-[#64748B]">
                  <span className="font-medium text-[#0F4C81]">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.publishedDate}</span>
                </div>
                <h2 className="mt-2.5 font-display text-xl font-bold leading-snug text-[#0F172A]">
                  <a
                    href={`/blog/${article.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${article.slug}`);
                    }}
                    className="group-hover:text-[#0F4C81]"
                  >
                    {article.title}
                  </a>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  {article.excerpt}
                </p>
              </div>
              <div className="mt-5 border-t border-[#F1F5F9] pt-4">
                <a
                  href={`/blog/${article.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${article.slug}`);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F4C81] hover:underline underline-offset-4"
                >
                  Read full guide <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      <AdSlot className="mt-12" />
    </main>
  );
}
