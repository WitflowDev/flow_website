'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { useLocale } from 'next-intl';
import { trackEvent } from '@/lib/analytics';
import Image from 'next/image';
import { registerSgaChatConsumer } from '@/lib/openSgaChat';
import { useMobileMenu } from '@/components/context/MobileMenuContext';
import { useDialogA11y } from '@/components/a11y/useDialogA11y';

const SGA_URL = 'https://sga.flowproductions.pt/';

const CHAT_LABELS = {
  pt: 'Falar com a Flowi',
  en: 'Ask Flowi',
  fr: 'Parler à Flowi',
} as const;

function chatLabel(locale: string): string {
  if (locale === 'pt' || locale === 'en' || locale === 'fr') {
    return CHAT_LABELS[locale];
  }
  return CHAT_LABELS.pt;
}

export default function SGAChatWidget() {
  const locale = useLocale();
  const label = chatLabel(locale);
  const [isOpen, setIsOpen] = useState(false);
  const isOpenRef = useRef(false);
  const [diagnosticContext, setDiagnosticContext] = useState<Record<string, unknown> | null>(null);
  const { isOpen: mobileMenuOpen } = useMobileMenu();

  const open = useCallback(() => {
    if (!isOpenRef.current) {
      trackEvent('open_ai_chat');
    }
    isOpenRef.current = true;
    setIsOpen(true);
  }, []);
  const close = useCallback(() => {
    isOpenRef.current = false;
    setIsOpen(false);
    setDiagnosticContext(null);
  }, []);
  const dialogRef = useDialogA11y(isOpen, close);

  useEffect(() => {
    return registerSgaChatConsumer((detail) => {
      if (detail?.diagnosticContext) setDiagnosticContext(detail.diagnosticContext);
      open();
    });
  }, [open]);

  return (
    <>
      {/* Floating bubble — hidden when mobile menu is open */}
      <div
        className={`group fixed right-4 z-[9999] bottom-[max(1rem,env(safe-area-inset-bottom))] md:bottom-6 md:right-6 ${mobileMenuOpen ? 'invisible pointer-events-none' : ''}`}
      >
        <button
          type="button"
          onClick={open}
          aria-label={label}
          aria-expanded={isOpen}
          className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border-2 border-white shadow-lg transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5b54a0] focus-visible:ring-offset-2 md:h-16 md:w-16 md:border-[3px]"
        >
          <Image
            src="/images/flowi-avatar.png"
            alt=""
            width={64}
            height={64}
            sizes="64px"
            className="h-full w-full object-cover"
          />
        </button>
        <span
          role="tooltip"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-full right-0 mb-2 hidden whitespace-nowrap rounded-full bg-black/90 px-3 py-1.5 text-xs font-medium text-white shadow-md [@media(hover:hover)]:group-hover:block group-has-[:focus-visible]:block"
        >
          {label}
        </span>
      </div>

      {/* Panel with iframe — only mounted when open for performance */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[9998] flex items-end justify-end p-4 pb-20 sm:p-6 sm:pb-24"
        >
          {/* Backdrop — click to close, darker */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={close}
            onKeyDown={(e) => e.key === 'Escape' && close()}
            aria-hidden
          />
          {/* Panel — header black, assistant highlighted */}
          <div
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal
            aria-label="Assistente Flowi"
            className="relative flex h-[min(85vh,600px)] w-full max-w-[min(420px,100%)] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl focus:outline-none"
          >
            <div className="flex shrink-0 items-center justify-between bg-black px-4 py-3">
              <div className="flex flex-col">
                <span className="text-sm font-bold tracking-tight text-white">
                  Flow Productions
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-white/80">
                  Strategic Growth Advisor
                </span>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Fechar assistente"
                className="rounded-full p-2 text-white/90 transition hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-black"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>
            <div className="relative min-h-0 flex-1">
              <iframe
                src={
                  diagnosticContext
                    ? `${SGA_URL}?diagnostic=${encodeURIComponent(JSON.stringify(diagnosticContext))}`
                    : SGA_URL
                }
                title="Flowi - Strategic Growth Advisor"
                className="absolute inset-0 h-full w-full border-0"
                allow="microphone"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
