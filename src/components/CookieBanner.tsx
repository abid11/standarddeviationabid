import { useEffect, useState } from 'react';
import { CONSENT_STORAGE_KEY } from '../lib/stats';

type ConsentValue = 'accepted' | 'rejected' | null;

interface CookieBannerProps {
  onNavigate: (path: string) => void;
}

export function CookieBanner({ onNavigate }: CookieBannerProps) {
  const [consent, setConsent] = useState<ConsentValue>(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (saved === 'accepted' || saved === 'rejected') {
        return saved;
      }
      return null;
    } catch {
      return null;
    }
  });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (consent === null) {
      setVisible(true);
    }
  }, [consent]);

  const handleChoice = (choice: 'accepted' | 'rejected') => {
    setConsent(choice);
    setVisible(false);
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  if (!visible || consent !== null) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Cookie preferences"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#CBD5E1] bg-white/95 backdrop-blur-sm shadow-[0_-4px_20px_rgba(15,23,42,0.06)]"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6">
        <p className="text-xs leading-relaxed text-[#334155] sm:text-sm">
          We use local browser storage for calculation history and cookie preference settings, and reserve space for future ads. Read our{' '}
          <a
            href="/privacy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/privacy');
            }}
            className="font-medium text-[#0F4C81] underline underline-offset-2 hover:text-[#0B3A63]"
          >
            Privacy Policy
          </a>
          .
        </p>
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => handleChoice('rejected')}
            className="min-h-[38px] whitespace-nowrap rounded-md border border-[#CBD5E1] bg-white px-4 py-1.5 text-xs font-medium text-[#0F172A] transition-colors hover:bg-[#F1F5F9]"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={() => handleChoice('accepted')}
            className="min-h-[38px] whitespace-nowrap rounded-md bg-[#0F4C81] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#0B3A63]"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
