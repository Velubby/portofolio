'use client';

import { useEffect, useState } from 'react';
import {
  COMMAND_PALETTE_OPEN_EVENT,
  COMMAND_PALETTE_STATE_EVENT,
} from '@/components/CommandPalette';

export default function CommandTrigger() {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const onState = (event: Event) => {
      const detail = (event as CustomEvent<{ open?: boolean }>).detail;
      setExpanded(Boolean(detail?.open));
    };

    window.addEventListener(COMMAND_PALETTE_STATE_EVENT, onState);
    return () => window.removeEventListener(COMMAND_PALETTE_STATE_EVENT, onState);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent(COMMAND_PALETTE_OPEN_EVENT))}
      aria-label="Open command menu"
      aria-haspopup="dialog"
      aria-expanded={expanded}
      title="Command menu (Ctrl+K / ⌘K or /)"
      className="label border border-rule px-1.5 py-0.5 text-[10px] leading-none text-muted transition-colors hover:border-ink hover:text-ink"
    >
      <span className="hidden min-[480px]:inline">⌘k</span>
      <span className="min-[480px]:hidden">menu</span>
    </button>
  );
}
