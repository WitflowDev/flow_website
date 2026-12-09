'use client';

import { useState } from 'react';
import { trackEvent } from '@/lib/analytics';
import { useTranslations } from 'next-intl';

type FieldKey = 'name' | 'email' | 'message' | 'consent';

type FieldErrors = Partial<Record<FieldKey, string>>;

type FormData = {
  name: string;
  email: string;
  message: string;
  consent: boolean;
};

const emptyForm: FormData = { name: '', email: '', message: '', consent: false };

function isFieldKey(value: unknown): value is FieldKey {
  return value === 'name' || value === 'email' || value === 'message' || value === 'consent';
}

function issueMessage(field: FieldKey, code: string, t: (key: string) => string): string {
  switch (field) {
    case 'name':
      return code === 'too_big' ? t('nameTooLong') : t('nameTooShort');
    case 'email':
      return t('emailInvalid');
    case 'message':
      return code === 'too_big' ? t('messageTooLong') : t('messageTooShort');
    case 'consent':
      return t('consentRequired');
    default: {
      const _exhaustive: never = field;
      return _exhaustive;
    }
  }
}

export function ContactDetails() {
  const footer = useTranslations('footer');
  const phone = footer('phone');
  const email = footer('email');
  const tel = phone.replace(/[^\d+]/g, '');

  return (
    <div className="space-y-6 text-gray-700">
      <div className="flex items-start gap-3 justify-center md:justify-start">
        <svg className="w-5 h-5 mt-1 text-gray-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <p className="leading-relaxed">{footer('address')}</p>
      </div>

      <div className="flex items-start gap-3 justify-center md:justify-start">
        <svg className="w-5 h-5 mt-1 text-gray-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
        <a href={`tel:${tel}`} className="hover:text-black transition-colors font-semibold">
          {phone}
        </a>
      </div>

      <div className="flex items-start gap-3 justify-center md:justify-start">
        <svg className="w-5 h-5 mt-1 text-gray-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        <a href={`mailto:${email}`} className="hover:text-black transition-colors">
          {email}
        </a>
      </div>
    </div>
  );
}

export function ContactForm({ idPrefix, submitLabel }: { idPrefix: string; submitLabel?: string }) {
  const formT = useTranslations('contact.form');
  const [formData, setFormData] = useState<FormData>(emptyForm);
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState(false);

  const nameId = `${idPrefix}-name`;
  const emailId = `${idPrefix}-email`;
  const messageId = `${idPrefix}-message`;
  const consentId = `${idPrefix}-consent`;
  const hintId = `${idPrefix}-message-hint`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setFieldErrors({});
    setFormError(false);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, honeypot }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        trackEvent('generate_lead', { method: 'contact_form' });
        setStatus('success');
        setFormData(emptyForm);
        setHoneypot('');
        return;
      }

      const nextErrors: FieldErrors = {};
      if (response.status === 400 && Array.isArray(data.details)) {
        for (const issue of data.details) {
          const field = issue?.path?.[0];
          if (!isFieldKey(field) || nextErrors[field]) continue;
          const code = typeof issue.code === 'string' ? issue.code : '';
          nextErrors[field] = issueMessage(field, code, formT);
        }
      }

      if (Object.keys(nextErrors).length === 0) setFormError(true);
      setFieldErrors(nextErrors);
      setStatus('error');
    } catch {
      setFieldErrors({});
      setFormError(true);
      setStatus('error');
    }
  };

  const inputClass = (invalid: boolean) =>
    `w-full pl-12 pr-4 py-3 border-b bg-transparent outline-none transition-colors ${
      invalid ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-black'
    }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor={`${idPrefix}-honeypot`}>Company</label>
        <input
          id={`${idPrefix}-honeypot`}
          type="text"
          name="honeypot"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor={nameId} className="sr-only">
          {formT('name')}
        </label>
        <div className="relative">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <input
            id={nameId}
            type="text"
            name="name"
            autoComplete="name"
            placeholder={formT('name')}
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            minLength={2}
            maxLength={200}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? `${nameId}-error` : undefined}
            className={inputClass(Boolean(fieldErrors.name))}
          />
        </div>
        {fieldErrors.name && (
          <p id={`${nameId}-error`} role="alert" className="mt-1 text-sm text-red-600">
            {fieldErrors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={emailId} className="sr-only">
          {formT('email')}
        </label>
        <div className="relative">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <input
            id={emailId}
            type="email"
            name="email"
            autoComplete="email"
            placeholder={formT('email')}
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? `${emailId}-error` : undefined}
            className={inputClass(Boolean(fieldErrors.email))}
          />
        </div>
        {fieldErrors.email && (
          <p id={`${emailId}-error`} role="alert" className="mt-1 text-sm text-red-600">
            {fieldErrors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={messageId} className="sr-only">
          {formT('message')}
        </label>
        <div className="relative">
          <svg className="absolute left-4 top-4 w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          <textarea
            id={messageId}
            name="message"
            autoComplete="off"
            placeholder={formT('message')}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            rows={4}
            required
            minLength={10}
            maxLength={10000}
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={[hintId, fieldErrors.message ? `${messageId}-error` : null].filter(Boolean).join(' ')}
            className={`${inputClass(Boolean(fieldErrors.message))} resize-none`}
          />
        </div>
        <p id={hintId} className="mt-1 text-xs text-gray-600">
          {formT('messageHint')}
        </p>
        {fieldErrors.message && (
          <p id={`${messageId}-error`} role="alert" className="mt-1 text-sm text-red-600">
            {fieldErrors.message}
          </p>
        )}
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            id={consentId}
            name="consent"
            checked={formData.consent}
            onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
            required
            aria-invalid={Boolean(fieldErrors.consent)}
            aria-describedby={fieldErrors.consent ? `${consentId}-error` : undefined}
            className="mt-1 w-4 h-4 cursor-pointer"
          />
          <label htmlFor={consentId} className="text-sm text-gray-700 cursor-pointer">
            {formT('consent')}
          </label>
        </div>
        {fieldErrors.consent && (
          <p id={`${consentId}-error`} role="alert" className="mt-1 text-sm text-red-600">
            {fieldErrors.consent}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        aria-busy={status === 'loading'}
        className="w-full md:w-auto px-8 py-3 bg-[#5b54a0] hover:bg-[#4a4480] text-white rounded-full font-medium transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M22 2L11 13" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M22 2L15 22 11 13 2 9l20-7z" />
        </svg>
        {status === 'loading' ? formT('loading') : submitLabel ?? formT('submit')}
      </button>

      {status === 'success' && (
        <p role="status" className="text-green-700 text-sm">
          {formT('success')}
        </p>
      )}
      {status === 'error' && formError && (
        <p role="alert" className="text-red-600 text-sm">
          {formT('error')}
        </p>
      )}
    </form>
  );
}
