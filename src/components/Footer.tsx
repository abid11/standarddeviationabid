interface FooterProps {
  onNavigate: (path: string) => void;
}

const FEATURED_GUIDES = [
  { label: 'Standard Deviation Explained', slug: 'standard-deviation-explained-simply' },
  { label: 'Population vs Sample SD', slug: 'population-vs-sample-standard-deviation' },
  { label: 'Empirical Rule (68–95–99.7)', slug: 'empirical-rule-68-95-99-7-explained' },
  { label: 'Excel SD Formulas', slug: 'standard-deviation-in-excel-and-statistics' },
  { label: 'Z-Scores Explained', slug: 'z-scores-explained' },
];

export function Footer({ onNavigate }: FooterProps) {
  const linkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="mt-16 border-t border-[#E2E8F0] bg-white pb-10 pt-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-lg font-bold text-[#0F172A]">SD Calculator</p>
            <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-[#475569]">
              Free browser-based calculator for population and sample standard deviation, variance,
              empirical rule intervals, and step-by-step deviation breakdowns.
            </p>
            <p className="mt-3 text-xs text-[#64748B]">
              standarddeviationabid.vercel.app
            </p>
          </div>

          <div>
            <h2 className="font-sans text-sm font-semibold text-[#0F172A]">Statistical Guides</h2>
            <ul className="mt-3 space-y-2 text-sm text-[#475569]">
              {FEATURED_GUIDES.map((guide) => (
                <li key={guide.slug}>
                  <a
                    href={`/blog/${guide.slug}`}
                    onClick={(e) => linkClick(e, `/blog/${guide.slug}`)}
                    className="hover:text-[#0F4C81] hover:underline underline-offset-4"
                  >
                    {guide.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/blog"
                  onClick={(e) => linkClick(e, '/blog')}
                  className="font-medium text-[#0F4C81] hover:underline underline-offset-4"
                >
                  Browse all 10 guides
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-sm font-semibold text-[#0F172A]">Site &amp; Compliance</h2>
            <ul className="mt-3 space-y-2 text-sm text-[#475569]">
              <li>
                <a
                  href="/"
                  onClick={(e) => linkClick(e, '/')}
                  className="hover:text-[#0F4C81] hover:underline underline-offset-4"
                >
                  Standard Deviation Calculator
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => linkClick(e, '/about')}
                  className="hover:text-[#0F4C81] hover:underline underline-offset-4"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => linkClick(e, '/contact')}
                  className="hover:text-[#0F4C81] hover:underline underline-offset-4"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="/privacy"
                  onClick={(e) => linkClick(e, '/privacy')}
                  className="hover:text-[#0F4C81] hover:underline underline-offset-4"
                >
                  Privacy Policy &amp; Cookies
                </a>
              </li>
              <li className="pt-1 text-xs text-[#64748B]">
                Recommended resource:{' '}
                <a
                  href="#"
                  rel="nofollow sponsored"
                  onClick={(e) => e.preventDefault()}
                  className="underline underline-offset-2 hover:text-[#0F4C81]"
                >
                  Partner textbook placeholder
                </a>{' '}
                (disclosure)
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#E2E8F0] pt-6 text-xs text-[#64748B] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Standard Deviation Calculator. All calculations run locally in your browser.</p>
          <div className="flex items-center gap-3">
            <a href="/sitemap.xml" className="hover:text-[#0F4C81] hover:underline underline-offset-2">
              Sitemap
            </a>
            <span aria-hidden="true">·</span>
            <a href="/robots.txt" className="hover:text-[#0F4C81] hover:underline underline-offset-2">
              Robots
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
