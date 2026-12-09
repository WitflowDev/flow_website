type EventParams = Record<string, string | number | boolean | undefined>;

type QueuedEvent = {
  name: string;
  params?: EventParams;
};

const AI_SOURCES: Record<string, string> = {
  'chatgpt.com': 'chatgpt',
  'chat.openai.com': 'chatgpt',
  'perplexity.ai': 'perplexity',
  'claude.ai': 'claude',
  'gemini.google.com': 'gemini',
  'copilot.microsoft.com': 'copilot',
};

const queue: QueuedEvent[] = [];

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

function sendEvent(name: string, params?: EventParams): void {
  window.gtag?.('event', name, params);
}

export function trackEvent(name: string, params?: EventParams): void {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    sendEvent(name, params);
    return;
  }
  queue.push({ name, params });
}

export function flushAnalyticsQueue(): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  while (queue.length > 0) {
    const item = queue.shift();
    if (!item) continue;
    sendEvent(item.name, item.params);
  }
}

export function trackDiagnosticCompleted(diagnosticName: string): void {
  trackEvent('diagnostic_completed', { diagnostic_name: diagnosticName });
}

export function trackAiReferralLanding(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  let host = '';
  try {
    if (!document.referrer) return;
    host = new URL(document.referrer).hostname.replace(/^www\./, '');
  } catch {
    return;
  }

  const aiSource = AI_SOURCES[host];
  if (!aiSource) return;

  const landingPage = `${window.location.pathname}${window.location.search}`;
  const storageKey = `ai-referral:${aiSource}:${landingPage}`;
  try {
    if (window.sessionStorage.getItem(storageKey)) return;
    window.sessionStorage.setItem(storageKey, '1');
  } catch {
    // Session storage can be blocked. The event can still be sent once in this document.
  }

  trackEvent('ai_referral_landing', {
    ai_source: aiSource,
    landing_page: landingPage,
  });
}
