'use client';

import { useEffect, useState, type ComponentType } from 'react';

export default function DeferredCopyPageAsMarkdown() {
  const [CopyPage, setCopyPage] = useState<ComponentType | null>(null);

  useEffect(() => {
    let cancelled = false;
    let started = false;
    let idleId = 0;

    const load = () => {
      if (started) return;
      started = true;
      window.removeEventListener('pointerdown', load);
      window.removeEventListener('keydown', load);
      if (idleId !== 0) window.cancelIdleCallback(idleId);

      void import('@/components/layout/CopyPageAsMarkdown').then((mod) => {
        if (!cancelled) setCopyPage(() => mod.default);
      });
    };

    window.addEventListener('pointerdown', load, { once: true });
    window.addEventListener('keydown', load, { once: true });
    idleId = window.requestIdleCallback(load, { timeout: 2500 });

    return () => {
      cancelled = true;
      window.removeEventListener('pointerdown', load);
      window.removeEventListener('keydown', load);
      if (idleId !== 0) window.cancelIdleCallback(idleId);
    };
  }, []);

  if (!CopyPage) return null;
  return <CopyPage />;
}
