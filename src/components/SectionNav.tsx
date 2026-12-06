'use client';

import { useEffect, useState } from 'react';

const links = [
  { id: 'work', label: 'work' },
  { id: 'stack', label: 'stack' },
  { id: 'contact', label: 'contact' },
];

export default function SectionNav() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const marker = window.innerHeight * 0.25;
      let current: string | null = null;

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= marker) current = section.id;
      }

      const root = document.documentElement;
      if (window.innerHeight + window.scrollY >= root.scrollHeight - 2) {
        current = sections[sections.length - 1].id;
      }

      setActive(current);
    };

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    frame = window.requestAnimationFrame(update);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      {links.map((link) => (
        <a
          key={link.id}
          href={`/#${link.id}`}
          aria-current={active === link.id ? 'location' : undefined}
          className={`label underline-draw ${
            active === link.id ? 'text-ink' : 'hover:text-ink'
          }`}
        >
          {link.label}
        </a>
      ))}
    </>
  );
}
