export const CANONICAL_DOMAIN = 'https://standarddeviationabid.vercel.app';
export const SITE_NAME = 'Standard Deviation Calculator';
export const CONTACT_EMAIL = 'contact@standarddeviationabid.vercel.app';

export interface SeoConfig {
  title: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article';
  jsonLd?: Record<string, unknown>;
}

function setMetaTag(attrName: 'name' | 'property', key: string, content: string): void {
  let tag = document.head.querySelector(`meta[${attrName}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setCanonicalLink(url: string): void {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function setJsonLd(data: Record<string, unknown>): void {
  const id = 'sd-jsonld-primary';
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export function buildCanonicalUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (normalized === '/') {
    return `${CANONICAL_DOMAIN}/`;
  }
  return `${CANONICAL_DOMAIN}${normalized.replace(/\/+$/, '')}`;
}

export function applySeo({ title, description, path, ogType = 'website', jsonLd }: SeoConfig): void {
  const canonicalUrl = buildCanonicalUrl(path);
  document.title = title;
  setMetaTag('name', 'description', description);
  setCanonicalLink(canonicalUrl);

  setMetaTag('property', 'og:type', ogType);
  setMetaTag('property', 'og:site_name', SITE_NAME);
  setMetaTag('property', 'og:title', title);
  setMetaTag('property', 'og:description', description);
  setMetaTag('property', 'og:url', canonicalUrl);

  setMetaTag('name', 'twitter:card', 'summary_large_image');
  setMetaTag('name', 'twitter:title', title);
  setMetaTag('name', 'twitter:description', description);

  if (jsonLd) {
    setJsonLd(jsonLd);
  }
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqEntry[] = [
  {
    question: 'What is the difference between population and sample standard deviation?',
    answer:
      'Population standard deviation (σ) divides the sum of squared deviations by N because your dataset contains every member of the group you are studying. Sample standard deviation (s) divides by n − 1 (Bessel’s correction) because you are using a subset to estimate the variability of a larger population.',
  },
  {
    question: 'Why does sample standard deviation divide by n − 1 instead of n?',
    answer:
      'When you measure spread around the sample mean rather than the true population mean, squared deviations come out slightly too small on average. Dividing by n − 1 instead of n corrects this downward bias so that sample variance averages out to the true population variance across repeated random samples.',
  },
  {
    question: 'How can I verify that the calculator produces exact results?',
    answer:
      'Run the standard textbook dataset: 2, 4, 4, 4, 5, 5, 7, 9. It has 8 values, a sum of 40, a mean of 5, and a sum of squared deviations of 32. The population variance is 4, population SD is 2, sample variance is 32/7 (≈ 4.571429), and sample SD is √(32/7) (≈ 2.138090).',
  },
  {
    question: 'Can standard deviation be negative or equal to zero?',
    answer:
      'Standard deviation is never negative because it is the positive square root of squared deviations. It equals zero only when every single value in the dataset is identical, meaning there is zero dispersion around the mean.',
  },
  {
    question: 'What do the ±1 SD, ±2 SD, and ±3 SD ranges represent?',
    answer:
      'Under the Empirical Rule (68–95–99.7 rule) for roughly bell-shaped normal distributions, about 68.27% of values lie within ±1 standard deviation of the mean, 95.45% lie within ±2 standard deviations, and 99.73% lie within ±3 standard deviations. The calculator also shows how many of your actual entered values fall in each band.',
  },
  {
    question: 'What is the difference between standard deviation and standard error?',
    answer:
      'Standard deviation describes how spread out individual observations are within your dataset. Standard error of the mean (SEM = s / √n) describes how precisely your sample mean estimates the true population mean. Larger samples reduce standard error even when the underlying spread remains the same.',
  },
  {
    question: 'Which separators are supported when pasting numbers?',
    answer:
      'You can separate numbers with commas, spaces, newlines (one per line), tabs from Excel or Google Sheets, or semicolons. Decimals, negative numbers, and scientific notation such as 1.5e-2 are supported automatically.',
  },
  {
    question: 'Is my data sent to a server or stored online?',
    answer:
      'No. All statistical calculations run 100% locally in your browser. Nothing is uploaded to a backend or third-party API. Optional calculation history and your cookie consent choice remain solely in your browser’s localStorage.',
  },
];

export function buildHomeJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'Standard Deviation Calculator — Population & Sample SD Online Free',
        url: buildCanonicalUrl('/'),
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript. Runs entirely inside the browser.',
        description:
          'Free online calculator that computes population and sample standard deviation, variance, mean, median, range, coefficient of variation, standard error, empirical rule ranges, and step-by-step deviations with an interactive bell curve chart.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };
}
