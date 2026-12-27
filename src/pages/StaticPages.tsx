import { Mail, ArrowLeft } from 'lucide-react';
import { CANONICAL_DOMAIN, CONTACT_EMAIL } from '../lib/seo';

interface PageNavProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: PageNavProps) {
  return (
    <main className="mx-auto max-w-3xl px-4 pb-10 pt-10 sm:px-6">
      <p className="text-xs font-medium text-[#0F4C81]">About</p>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
        About Standard Deviation Calculator
      </h1>
      <div className="prose-editorial mt-6">
        <p>
          Standard Deviation Calculator ({CANONICAL_DOMAIN}) is a free, lightweight educational tool
          designed for students, teachers, researchers, and analysts who want transparent
          statistical answers without accounts, uploads, or cluttered dashboards.
        </p>

        <h2>Client-side privacy and speed</h2>
        <p>
          Every calculation runs directly inside your web browser using JavaScript. No datasets,
          spreadsheet columns, or saved history items are transmitted to any server or third-party
          API. You can paste sensitive classroom grades, survey results, or engineering measurements
          knowing the raw numbers remain strictly on your device.
        </p>

        <h2>Mathematical methodology</h2>
        <p>
          We compute deviations directly around the arithmetic mean rather than using simplified
          shortcut formulas that can introduce floating-point rounding drift on large numbers. Both
          population standard deviation (dividing squared deviations by N) and sample standard
          deviation (applying Bessel’s correction and dividing by n − 1) are displayed together so
          you can verify the denominator at a glance.
        </p>
        <p>
          You can independently verify accuracy at any time with the classic eight-number test
          dataset <code>2, 4, 4, 4, 5, 5, 7, 9</code>: mean equals 5, sum of squared deviations
          equals 32, population variance equals 4, population SD equals 2, sample variance equals
          32/7 (≈ 4.571429), and sample SD equals √(32/7) (≈ 2.138090).
        </p>

        <h2>Editorial guides</h2>
        <p>
          Alongside the calculator, our{' '}
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
          >
            Guides library
          </a>{' '}
          publishes 10 practical articles explaining core statistical ideas such as Bessel’s
          correction, variance, the 68–95–99.7 empirical rule, z-scores, coefficient of variation,
          and spreadsheet functions.
        </p>

        <h2>Independent transparency</h2>
        <p>
          We do not display fabricated reviews, user counts, or star ratings. Advertising slots are
          clearly marked dashed placeholders with no active third-party ad network scripts loaded in
          this build, and any future partner recommendations will carry explicit disclosure labels.
        </p>
      </div>
      <div className="mt-8 border-t border-[#E2E8F0] pt-6">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F4C81] hover:underline underline-offset-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Return to Calculator
        </a>
      </div>
    </main>
  );
}

export function ContactPage({ onNavigate }: PageNavProps) {
  return (
    <main className="mx-auto max-w-3xl px-4 pb-10 pt-10 sm:px-6">
      <p className="text-xs font-medium text-[#0F4C81]">Contact</p>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
        Get in Touch
      </h1>
      <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
        Have a question about a statistical formula, found a typo in one of our guides, or want to
        suggest an improvement? Reach out directly by email. Because this site operates without a
        backend server or contact database, direct email ensures your note is never lost in an
        unmonitored form.
      </p>

      <div className="mt-8 rounded-xl border border-[#E2E8F0] bg-white p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0F4C81]/10 text-[#0F4C81]">
            <Mail className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-[#0F172A]">Direct Email</h2>
            <p className="mt-1 text-sm text-[#475569]">
              For feedback, bug reports, academic inquiries, or privacy questions:
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=Standard%20Deviation%20Calculator%20Feedback`}
              className="mt-3 inline-flex min-h-[40px] items-center rounded-md bg-[#0F4C81] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0B3A63]"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </div>

      <div className="prose-editorial mt-8">
        <h2>Helpful details to include</h2>
        <ul>
          <li>If reporting a calculation discrepancy, include the exact numbers you entered and whether Population or Sample mode was selected.</li>
          <li>If pointing out a guide correction, include the article URL under <code>/blog/</code>.</li>
          <li>Please avoid emailing sensitive personal or confidential data.</li>
        </ul>
      </div>

      <div className="mt-8 border-t border-[#E2E8F0] pt-6">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F4C81] hover:underline underline-offset-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Return to Calculator
        </a>
      </div>
    </main>
  );
}

export function PrivacyPage({ onNavigate }: PageNavProps) {
  return (
    <main className="mx-auto max-w-3xl px-4 pb-10 pt-10 sm:px-6">
      <p className="text-xs font-medium text-[#0F4C81]">Privacy Policy · Effective 2026-12-27</p>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
        Privacy Policy &amp; Cookie Information
      </h1>
      <div className="prose-editorial mt-6">
        <p>
          Your privacy matters. This policy explains what happens when you visit{' '}
          <strong>Standard Deviation Calculator</strong> at{' '}
          <a href={CANONICAL_DOMAIN}>{CANONICAL_DOMAIN}</a>.
        </p>

        <h2>1. Zero server-side data collection</h2>
        <p>
          This application runs entirely inside your browser with no user accounts, login forms,
          databases, or backend APIs. Numbers you enter into the calculator are processed locally in
          memory and are never sent to our servers or third parties.
        </p>

        <h2>2. Browser localStorage usage</h2>
        <p>
          To keep the tool convenient between visits, we store two small keys strictly inside your
          browser’s <code>localStorage</code>:
        </p>
        <ul>
          <li>
            <code>sd_calc_history_v1</code> — optional calculation snapshots saved only when you
            click “Save to History”. You may remove individual rows or clear the entire history at
            any time from the calculator page.
          </li>
          <li>
            <code>sd_cookie_consent_v1</code> — records whether you clicked “Accept” or “Reject” on
            the cookie preferences banner so the banner does not repeatedly interrupt you.
          </li>
        </ul>
        <p>
          You can inspect or erase all locally stored data at any time through your browser’s site
          settings or developer tools.
        </p>

        <h2>3. Cookies and consent banner</h2>
        <p>
          When you first visit the site, a non-blocking cookie notice lets you choose Accept or
          Reject. Currently, this build does not set tracking cookies or run third-party analytics
          scripts. Saving your preference ensures your choice is honored if optional advertising or
          measurement features are ever enabled in the future.
        </p>

        <h2>4. Advertising placeholders (AdSense readiness)</h2>
        <p>
          Certain pages include dashed placeholder boxes labelled <strong>“Advertisement”</strong>.
          These boxes are visual layout reservations only: no Google AdSense code, publisher ID, or
          third-party advertising script is loaded on this site today. If advertising is activated
          in a future update, this policy will be updated accordingly and advertising cookies will
          respect your consent preference. Third-party ad vendors such as Google may then use
          cookies to serve ads based on prior visits, and users will be able to opt out of
          personalized advertising through Google’s Ad Settings.
        </p>

        <h2>5. Recommended &amp; sponsored links disclosure</h2>
        <p>
          We include a clearly labelled “Recommended” placeholder link carrying{' '}
          <code>rel="nofollow sponsored"</code>. No external affiliate destination is active right
          now; any future sponsored or partner textbook links will always remain transparently
          labelled.
        </p>

        <h2>6. Contact regarding privacy</h2>
        <p>
          If you have any questions about this Privacy Policy, please email{' '}
          <a href={`mailto:${CONTACT_EMAIL}?subject=Privacy%20Inquiry`}>{CONTACT_EMAIL}</a>.
        </p>
      </div>

      <div className="mt-8 border-t border-[#E2E8F0] pt-6">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F4C81] hover:underline underline-offset-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Return to Calculator
        </a>
      </div>
    </main>
  );
}

export function NotFoundPage({ onNavigate }: PageNavProps) {
  return (
    <main className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
      <p className="font-mono text-sm font-semibold text-[#0F4C81]">404</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-[#0F172A]">Page not found</h1>
      <p className="mt-3 text-sm text-[#475569]">
        The page you requested does not exist. Return to the calculator or browse our statistical
        guides.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="rounded-md bg-[#0F4C81] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B3A63]"
        >
          Open Calculator
        </a>
        <a
          href="/blog"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/blog');
          }}
          className="rounded-md border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-[#F1F5F9]"
        >
          Browse Guides
        </a>
      </div>
    </main>
  );
}
