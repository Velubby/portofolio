'use client';

import { useEffect, useRef, useState } from 'react';
import { profile } from '@/data/profile';

export default function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(0);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const copy = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('unsupported');
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className="label link cursor-pointer"
    >
      {copied ? (
        'copied ✓'
      ) : (
        <>
          copy email <span aria-hidden="true">⧉</span>
        </>
      )}
    </button>
  );
}
