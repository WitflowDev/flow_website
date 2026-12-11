'use client';

import { useEffect, useState, type ComponentType } from 'react';

function scheduleWhenIdle(task: () => void, timeout: number): () => void {
  if (typeof window.requestIdleCallback === 'function') {
    const id = window.requestIdleCallback(task, { timeout });
    return () => {
      if (typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(id);
      }
    };
  }

  const timeoutId = window.setTimeout(task, timeout);
  return () => window.clearTimeout(timeoutId);
}

export default function DeferredCopyPageAsMarkdown() {
  const [CopyPage, setCopyPage] = useState<ComponentType | null>(null);

  useEffect(() => {
    let cancelled = false;
    let started = false;
    let cancelScheduled = () => {};

    const load = () => {
      if (started) return;
      started = true;
      window.removeEventListener('pointerdown', load);
      window.removeEventListener('keydown', load);
      cancelScheduled();

      void import('@/components/layout/CopyPageAsMarkdown').then((mod) => {
        if (!cancelled) setCopyPage(() => mod.default);
      });
    };

    window.addEventListener('pointerdown', load, { once: true });
    window.addEventListener('keydown', load, { once: true });
    cancelScheduled = scheduleWhenIdle(load, 2500);

    return () => {
      cancelled = true;
      window.removeEventListener('pointerdown', load);
      window.removeEventListener('keydown', load);
      cancelScheduled();
    };
  }, []);

  if (!CopyPage) return null;
  return <CopyPage />;
}
