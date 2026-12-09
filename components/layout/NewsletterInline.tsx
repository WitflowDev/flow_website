'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { trackEvent } from '@/lib/analytics';

export default function NewsletterInline() {
  const t = useTranslations('newsletter');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        trackEvent('newsletter_signup');
        setStatus('success');
        setEmail('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="bg-gray-100 py-12 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <h3 className="text-2xl font-bold mb-4">{t('title')}</h3>
        <form onSubmit={handleSubmit} className="flex gap-2 max-w-md mx-auto min-w-0">
          <label htmlFor="newsletter-email" className="sr-only">
            {t('placeholder')}
          </label>
          <input
            id="newsletter-email"
            type="email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('placeholder')}
            required
            maxLength={320}
            className="min-w-0 flex-1 px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            aria-busy={status === 'loading'}
            className="px-6 py-2 bg-black text-white rounded-full hover:bg-gray-800 transition-colors disabled:opacity-50 shrink-0"
          >
            {status === 'loading' ? t('loading') : t('submit')}
          </button>
        </form>
        {status === 'success' && (
          <p role="status" className="mt-4 text-green-700">{t('success')}</p>
        )}
        {status === 'error' && (
          <p role="alert" className="mt-4 text-red-600">{t('error')}</p>
        )}
      </div>
    </div>
  );
}
