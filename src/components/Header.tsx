import Link from 'next/link';
import ScrollProgress from '@/components/ScrollProgress';
import CommandTrigger from '@/components/CommandTrigger';
import SectionNav from '@/components/SectionNav';

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-rule bg-canvas">
      <div className="wrap flex h-12 items-center justify-between">
        <Link href="/#top" className="label font-medium text-ink">
          velubby
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-4 sm:gap-5">
          <SectionNav />
          <CommandTrigger />
        </nav>
      </div>
      <ScrollProgress />
    </header>
  );
}
