import { useCallback, useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';
import { HomePage } from './pages/HomePage';
import { BlogIndexPage } from './pages/BlogIndexPage';
import { BlogArticlePage } from './pages/BlogArticlePage';
import { AboutPage, ContactPage, NotFoundPage, PrivacyPage } from './pages/StaticPages';
import { getArticleBySlug } from './data/articles';
import {
  applySeo,
  buildCanonicalUrl,
  buildHomeJsonLd,
  CANONICAL_DOMAIN,
  SITE_NAME,
} from './lib/seo';

function normalizePath(rawPath: string): string {
  const clean = rawPath.split('?')[0].split('#')[0];
  if (!clean || clean === '/') return '/';
  return clean.replace(/\/+$/, '');
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  const navigate = useCallback((to: string) => {
    const nextPath = normalizePath(to);
    if (nextPath !== normalizePath(window.location.pathname)) {
      window.history.pushState({}, '', nextPath);
    }
    setCurrentPath(nextPath);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const focusTool = useCallback(() => {
    if (currentPath !== '/') {
      navigate('/');
      window.setTimeout(() => {
        inputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        inputRef.current?.focus();
      }, 60);
    } else {
      inputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      inputRef.current?.focus();
    }
  }, [currentPath, navigate]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update unique title, meta description, canonical URL, OpenGraph, and JSON-LD per route
  useEffect(() => {
    if (currentPath === '/') {
      applySeo({
        title: 'Standard Deviation Calculator — Population & Sample SD Online Free',
        description:
          'Calculate population and sample standard deviation, variance, mean, median, CV, standard error, and ±1/2/3 SD ranges online free with step-by-step math and a live bell curve.',
        path: '/',
        ogType: 'website',
        jsonLd: buildHomeJsonLd(),
      });
      return;
    }

    if (currentPath === '/blog') {
      applySeo({
        title: 'Statistics Guides & Tutorials — Standard Deviation Calculator',
        description:
          'Read 10 practical guides covering standard deviation, population vs. sample SD, variance, empirical rule, Excel formulas, z-scores, CV, and common mistakes.',
        path: '/blog',
        ogType: 'website',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Standard Deviation Guides & Tutorials',
          url: buildCanonicalUrl('/blog'),
          isPartOf: {
            '@type': 'WebSite',
            name: SITE_NAME,
            url: `${CANONICAL_DOMAIN}/`,
          },
        },
      });
      return;
    }

    if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.slice('/blog/'.length);
      const article = getArticleBySlug(slug);
      if (article) {
        applySeo({
          title: `${article.metaTitle} | SD Calculator`,
          description: article.description,
          path: `/blog/${article.slug}`,
          ogType: 'article',
          jsonLd: {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Article',
                headline: article.title,
                description: article.description,
                datePublished: article.publishedDate,
                dateModified: article.publishedDate,
                mainEntityOfPage: buildCanonicalUrl(`/blog/${article.slug}`),
                author: {
                  '@type': 'Organization',
                  name: SITE_NAME,
                },
                publisher: {
                  '@type': 'Organization',
                  name: SITE_NAME,
                  url: `${CANONICAL_DOMAIN}/`,
                },
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'Calculator',
                    item: buildCanonicalUrl('/'),
                  },
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name: 'Guides',
                    item: buildCanonicalUrl('/blog'),
                  },
                  {
                    '@type': 'ListItem',
                    position: 3,
                    name: article.title,
                    item: buildCanonicalUrl(`/blog/${article.slug}`),
                  },
                ],
              },
            ],
          },
        });
        return;
      }
    }

    if (currentPath === '/about') {
      applySeo({
        title: 'About — Standard Deviation Calculator',
        description:
          'Learn how Standard Deviation Calculator works client-side in your browser, our Bessel’s correction methodology, and our commitment to transparent statistics.',
        path: '/about',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'About Standard Deviation Calculator',
          url: buildCanonicalUrl('/about'),
        },
      });
      return;
    }

    if (currentPath === '/contact') {
      applySeo({
        title: 'Contact — Standard Deviation Calculator',
        description:
          'Contact Standard Deviation Calculator by email for feedback, formula questions, bug reports, or guide corrections.',
        path: '/contact',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Contact Standard Deviation Calculator',
          url: buildCanonicalUrl('/contact'),
        },
      });
      return;
    }

    if (currentPath === '/privacy') {
      applySeo({
        title: 'Privacy Policy & Cookies — Standard Deviation Calculator',
        description:
          'Read our privacy policy covering local browser processing, localStorage history, cookie consent preferences, and AdSense placeholder disclosures.',
        path: '/privacy',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Privacy Policy & Cookies',
          url: buildCanonicalUrl('/privacy'),
        },
      });
      return;
    }

    applySeo({
      title: 'Page Not Found — Standard Deviation Calculator',
      description: 'The requested page could not be found.',
      path: currentPath,
    });
  }, [currentPath]);

  const renderPage = () => {
    if (currentPath === '/') {
      return <HomePage inputRef={inputRef} onNavigate={navigate} />;
    }
    if (currentPath === '/blog') {
      return <BlogIndexPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.slice('/blog/'.length);
      const article = getArticleBySlug(slug);
      if (article) {
        return <BlogArticlePage article={article} onNavigate={navigate} />;
      }
      return <NotFoundPage onNavigate={navigate} />;
    }
    if (currentPath === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (currentPath === '/contact') {
      return <ContactPage onNavigate={navigate} />;
    }
    if (currentPath === '/privacy') {
      return <PrivacyPage onNavigate={navigate} />;
    }
    return <NotFoundPage onNavigate={navigate} />;
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Header
        currentPath={currentPath}
        onNavigate={navigate}
        onFocusTool={focusTool}
      />
      <div className="flex-1">{renderPage()}</div>
      <Footer onNavigate={navigate} />
      <CookieBanner onNavigate={navigate} />
    </div>
  );
}
