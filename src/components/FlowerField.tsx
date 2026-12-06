'use client';

import { useEffect, useRef, type CSSProperties } from 'react';

type Tone = 'back' | 'mid' | 'front';
type Kind =
  | 'aster'
  | 'cosmos'
  | 'daisy'
  | 'allium'
  | 'poppy'
  | 'bud'
  | 'spray'
  | 'grass';

type Plant = {
  kind: Kind;
  x: number;
  scale: number;
  tone: Tone;
  delay: number;
  sway: number;
};

const desktopPlants: Plant[] = [
  { kind: 'grass', x: 22, scale: 0.95, tone: 'back', delay: 14, sway: 1.4 },
  { kind: 'bud', x: 92, scale: 0.95, tone: 'mid', delay: 58, sway: 0.8 },
  { kind: 'allium', x: 148, scale: 0.9, tone: 'back', delay: 93, sway: 0.9 },
  { kind: 'cosmos', x: 200, scale: 0.8, tone: 'back', delay: 125, sway: 1.1 },
  { kind: 'aster', x: 275, scale: 1, tone: 'front', delay: 172, sway: 0.8 },
  { kind: 'daisy', x: 340, scale: 0.9, tone: 'mid', delay: 213, sway: 1 },
  { kind: 'grass', x: 392, scale: 0.75, tone: 'back', delay: 245, sway: 1.3 },
  { kind: 'spray', x: 454, scale: 0.9, tone: 'mid', delay: 284, sway: 0.9 },
  { kind: 'poppy', x: 520, scale: 0.95, tone: 'front', delay: 325, sway: 0.7 },
  { kind: 'cosmos', x: 615, scale: 0.86, tone: 'mid', delay: 384, sway: 1 },
  { kind: 'bud', x: 672, scale: 0.82, tone: 'back', delay: 420, sway: 0.9 },
  { kind: 'daisy', x: 737, scale: 0.98, tone: 'front', delay: 461, sway: 0.8 },
  { kind: 'allium', x: 802, scale: 0.82, tone: 'back', delay: 501, sway: 0.8 },
  { kind: 'spray', x: 848, scale: 0.78, tone: 'back', delay: 530, sway: 1.1 },
  { kind: 'poppy', x: 912, scale: 0.92, tone: 'front', delay: 570, sway: 0.7 },
  { kind: 'grass', x: 962, scale: 0.72, tone: 'back', delay: 601, sway: 1.4 },
  { kind: 'aster', x: 1050, scale: 0.88, tone: 'back', delay: 656, sway: 1 },
  { kind: 'allium', x: 1112, scale: 0.95, tone: 'mid', delay: 695, sway: 0.9 },
  { kind: 'bud', x: 1175, scale: 0.86, tone: 'mid', delay: 734, sway: 0.8 },
  { kind: 'grass', x: 1228, scale: 0.8, tone: 'back', delay: 768, sway: 1.2 },
  { kind: 'cosmos', x: 1290, scale: 0.88, tone: 'front', delay: 806, sway: 0.9 },
  { kind: 'poppy', x: 1352, scale: 0.85, tone: 'mid', delay: 845, sway: 0.7 },
  { kind: 'grass', x: 1410, scale: 0.9, tone: 'back', delay: 881, sway: 1.5 },
];

const mobilePlants: Plant[] = [
  { kind: 'grass', x: 120, scale: 0.65, tone: 'back', delay: 92, sway: 1.3 },
  { kind: 'cosmos', x: 185, scale: 0.72, tone: 'back', delay: 142, sway: 1 },
  { kind: 'grass', x: 275, scale: 0.8, tone: 'back', delay: 212, sway: 1.4 },
  { kind: 'bud', x: 322, scale: 0.82, tone: 'mid', delay: 248, sway: 0.8 },
  { kind: 'allium', x: 372, scale: 0.8, tone: 'back', delay: 286, sway: 0.9 },
  { kind: 'cosmos', x: 420, scale: 0.8, tone: 'mid', delay: 323, sway: 1 },
  { kind: 'aster', x: 470, scale: 0.9, tone: 'front', delay: 362, sway: 0.8 },
  { kind: 'daisy', x: 522, scale: 0.85, tone: 'mid', delay: 402, sway: 0.9 },
  { kind: 'grass', x: 568, scale: 0.68, tone: 'back', delay: 437, sway: 1.3 },
  { kind: 'spray', x: 612, scale: 0.8, tone: 'mid', delay: 471, sway: 0.9 },
  { kind: 'poppy', x: 660, scale: 0.85, tone: 'front', delay: 508, sway: 0.7 },
  { kind: 'bud', x: 710, scale: 0.78, tone: 'back', delay: 546, sway: 0.9 },
  { kind: 'allium', x: 748, scale: 0.72, tone: 'back', delay: 583, sway: 0.8 },
  { kind: 'cosmos', x: 810, scale: 0.74, tone: 'mid', delay: 623, sway: 1.1 },
  { kind: 'grass', x: 900, scale: 0.7, tone: 'back', delay: 692, sway: 1.4 },
  { kind: 'cosmos', x: 960, scale: 0.7, tone: 'back', delay: 738, sway: 1 },
  { kind: 'allium', x: 1010, scale: 0.62, tone: 'back', delay: 777, sway: 0.9 },
];

const widePlants: Plant[] = [
  { kind: 'grass', x: 30, scale: 0.95, tone: 'back', delay: 10, sway: 1.4 },
  { kind: 'cosmos', x: 100, scale: 0.8, tone: 'back', delay: 45, sway: 1.1 },
  { kind: 'bud', x: 172, scale: 0.9, tone: 'mid', delay: 80, sway: 0.8 },
  ...desktopPlants.map((plant) => ({ ...plant, x: plant.x + 240 })),
  { kind: 'spray', x: 1720, scale: 0.85, tone: 'mid', delay: 950, sway: 0.9 },
  { kind: 'daisy', x: 1790, scale: 0.9, tone: 'front', delay: 985, sway: 0.8 },
  { kind: 'cosmos', x: 1860, scale: 0.75, tone: 'back', delay: 1020, sway: 1 },
  { kind: 'grass', x: 1905, scale: 0.9, tone: 'back', delay: 1050, sway: 1.5 },
];

const toneClass: Record<Tone, string> = {
  back: 'opacity-[0.3]',
  mid: 'opacity-[0.55]',
  front: 'opacity-[0.9]',
};

const toneOrder: Record<Tone, number> = { back: 0, mid: 1, front: 2 };

type FlowerVars = CSSProperties & {
  '--draw-delay': string;
  '--bloom-delay': string;
  '--sway-amount': string;
  '--sway-duration': string;
  '--sway-delay': string;
};

function AsterShape() {
  return (
    <>
      <path className="stem draw" pathLength={1} d="M0 0 C-4 -52 4 -112 0 -166" />
      <path
        className="leaf draw"
        pathLength={1}
        d="M0 -70 C-13 -70 -22 -79 -25 -91 C-12 -93 -2 -84 0 -70 Z"
      />
      <path
        className="leaf draw"
        pathLength={1}
        d="M1 -112 C13 -114 21 -123 23 -135 C10 -136 2 -127 1 -112 Z"
      />
      <g transform="translate(0 -168)">
        <g className="bloom">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <ellipse
              key={angle}
              cx="0"
              cy="-14"
              rx="2.8"
              ry="12"
              transform={`rotate(${angle})`}
            />
          ))}
          <circle cx="0" cy="0" r="2.4" fill="currentColor" stroke="none" />
        </g>
      </g>
    </>
  );
}

function CosmosShape() {
  return (
    <>
      <path className="stem draw" pathLength={1} d="M0 0 C5 -46 -5 -94 0 -138" />
      <path
        className="leaf draw"
        pathLength={1}
        d="M0 -62 C-12 -62 -20 -70 -23 -82 C-10 -84 -1 -76 0 -62 Z"
      />
      <path
        className="leaf draw"
        pathLength={1}
        d="M1 -100 C12 -102 19 -110 21 -121 C9 -122 2 -114 1 -100 Z"
      />
      <g transform="translate(0 -140)">
        <g className="bloom">
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <path
              key={angle}
              d="M0 -2 C-10 -9 -13 -23 0 -31 C13 -23 10 -9 0 -2 Z"
              transform={`rotate(${angle})`}
            />
          ))}
          <circle cx="0" cy="0" r="2.2" fill="currentColor" stroke="none" />
        </g>
      </g>
    </>
  );
}

function DaisyShape() {
  return (
    <>
      <path className="stem draw" pathLength={1} d="M0 0 C-3 -46 3 -94 0 -142" />
      <path
        className="leaf draw"
        pathLength={1}
        d="M0 -66 C-11 -66 -18 -74 -21 -86 C-9 -87 -1 -79 0 -66 Z"
      />
      <path
        className="leaf draw"
        pathLength={1}
        d="M1 -104 C11 -106 18 -113 20 -124 C9 -125 2 -117 1 -104 Z"
      />
      <g transform="translate(0 -146)">
        <g className="bloom">
          {Array.from({ length: 12 }, (_, index) => (
            <line
              key={index}
              x1="0"
              y1="-6"
              x2="0"
              y2="-21"
              transform={`rotate(${index * 30})`}
            />
          ))}
          <circle cx="0" cy="0" r="4.2" />
          <circle cx="0" cy="0" r="1.3" fill="currentColor" stroke="none" />
        </g>
      </g>
    </>
  );
}

function AlliumShape() {
  return (
    <>
      <path className="stem draw" pathLength={1} d="M0 0 C-1 -58 1 -128 0 -206" />
      <path
        className="leaf draw"
        pathLength={1}
        d="M0 -42 C-9 -50 -14 -62 -16 -74 C-7 -74 -1 -62 0 -52 Z"
      />
      <g transform="translate(0 -210)">
        <g className="bloom">
          {Array.from({ length: 18 }, (_, index) => {
            const angle = (index * Math.PI * 2) / 18;
            const radius = 15 + (index % 3) * 1.2;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            return (
              <g key={index}>
                <line x1="0" y1="0" x2={x} y2={y} />
                <circle cx={x} cy={y} r="1" fill="currentColor" stroke="none" />
              </g>
            );
          })}
          <circle cx="0" cy="0" r="1.5" fill="currentColor" stroke="none" />
        </g>
      </g>
    </>
  );
}

function PoppyShape() {
  return (
    <>
      <path className="stem draw" pathLength={1} d="M0 0 C4 -48 -4 -96 0 -163" />
      <path
        className="leaf draw"
        pathLength={1}
        d="M0 -72 C-13 -72 -21 -81 -24 -93 C-11 -95 -1 -86 0 -72 Z"
      />
      <path
        className="leaf draw"
        pathLength={1}
        d="M1 -112 C13 -114 20 -123 22 -135 C10 -136 2 -127 1 -112 Z"
      />
      <g transform="translate(0 -166)">
        <g className="bloom">
          {[45, 135, 225, 315].map((angle) => (
            <path
              key={angle}
              d="M0 -2 C-14 -10 -18 -28 0 -37 C18 -28 14 -10 0 -2 Z"
              transform={`rotate(${angle})`}
            />
          ))}
          <circle cx="0" cy="0" r="3.2" />
          {Array.from({ length: 8 }, (_, index) => {
            const angle = (index * Math.PI * 2) / 8;
            const x1 = Math.cos(angle) * 4;
            const y1 = Math.sin(angle) * 4;
            const x2 = Math.cos(angle) * 7.5;
            const y2 = Math.sin(angle) * 7.5;
            return (
              <g key={index}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} />
                <circle cx={x2} cy={y2} r="0.9" fill="currentColor" stroke="none" />
              </g>
            );
          })}
        </g>
      </g>
    </>
  );
}

function BudShape() {
  return (
    <>
      <path className="stem draw" pathLength={1} d="M0 0 C-6 -40 6 -84 0 -134" />
      <path
        className="leaf draw"
        pathLength={1}
        d="M0 -58 C-11 -58 -18 -66 -21 -78 C-9 -79 -1 -71 0 -58 Z"
      />
      <path
        className="leaf draw"
        pathLength={1}
        d="M1 -96 C11 -98 18 -105 20 -116 C9 -117 2 -109 1 -96 Z"
      />
      <g transform="translate(0 -134)">
        <g className="bloom">
          <path d="M0 0 C-9 -12 -7 -30 0 -40 C7 -30 9 -12 0 0 Z" />
          <path d="M0 0 C-3 -12 -2 -28 0 -36" />
          <path d="M0 2 C-8 0 -13 -8 -12 -16" />
          <path d="M0 2 C8 0 13 -8 12 -16" />
        </g>
      </g>
    </>
  );
}

function SprayShape() {
  return (
    <>
      <path className="stem draw" pathLength={1} d="M0 0 C-2 -42 2 -94 0 -140" />
      <path
        className="stem draw"
        pathLength={1}
        d="M0 -54 C-10 -64 -18 -72 -24 -86"
      />
      <path
        className="stem draw"
        pathLength={1}
        d="M0 -80 C10 -90 17 -98 23 -112"
      />
      <path
        className="stem draw"
        pathLength={1}
        d="M0 -104 C-8 -114 -14 -122 -18 -134"
      />
      <g className="bloom">
        <circle cx="-24" cy="-86" r="2.2" />
        <circle cx="23" cy="-112" r="2.2" />
        <circle cx="-18" cy="-134" r="2.2" />
      </g>
      <g transform="translate(0 -142)">
        <g className="bloom">
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <ellipse
              key={angle}
              cx="0"
              cy="-5"
              rx="1.4"
              ry="5"
              transform={`rotate(${angle})`}
            />
          ))}
          <circle cx="0" cy="0" r="1.4" fill="currentColor" stroke="none" />
        </g>
      </g>
    </>
  );
}

function GrassShape() {
  return (
    <>
      <path className="stem draw" pathLength={1} d="M0 0 C-2 -38 -8 -66 -22 -96" />
      <path className="stem draw" pathLength={1} d="M0 0 C2 -36 8 -60 22 -84" />
      <path className="stem draw" pathLength={1} d="M0 0 C0 -28 -4 -50 -12 -68" />
      <path className="stem draw" pathLength={1} d="M0 0 C4 -28 10 -44 16 -58" />
      <path className="stem draw" pathLength={1} d="M0 0 C-1 -20 1 -38 6 -50" />
    </>
  );
}

function FlowerShape({ kind }: { kind: Kind }) {
  switch (kind) {
    case 'aster':
      return <AsterShape />;
    case 'cosmos':
      return <CosmosShape />;
    case 'daisy':
      return <DaisyShape />;
    case 'allium':
      return <AlliumShape />;
    case 'poppy':
      return <PoppyShape />;
    case 'bud':
      return <BudShape />;
    case 'spray':
      return <SprayShape />;
    case 'grass':
      return <GrassShape />;
  }
}

function FieldSvg({
  plants,
  viewBox,
  className,
}: {
  plants: Plant[];
  viewBox: string;
  className: string;
}) {
  const ordered = [...plants].sort(
    (a, b) => toneOrder[a.tone] - toneOrder[b.tone],
  );
  const viewWidth = Number(viewBox.split(' ')[2]) || 1920;

  return (
    <svg
      className={`flower-svg h-full w-full ${className}`}
      viewBox={viewBox}
      preserveAspectRatio="xMidYMax slice"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ordered.map((plant) => {
        const duration = 9.5 + ((plant.x * 0.13) % 1.2);
        const phase = -((plant.x / viewWidth) * duration);
        const style: FlowerVars = {
          '--draw-delay': `${plant.delay}ms`,
          '--bloom-delay': `${plant.delay + 460}ms`,
          '--sway-amount': `${plant.sway}deg`,
          '--sway-duration': `${duration.toFixed(2)}s`,
          '--sway-delay': `${phase.toFixed(2)}s`,
        };
        const lean = (Math.sin(plant.x * 0.019) * 1.6).toFixed(2);

        return (
          <g
            key={`${plant.kind}-${plant.x}`}
            transform={`translate(${plant.x} 240) rotate(${lean}) scale(${plant.scale})`}
            className={toneClass[plant.tone]}
            data-kind={plant.kind}
            data-plant=""
            data-x={plant.x}
            data-depth={plant.tone}
            style={style}
          >
            <g className="flower-sway">
              <g className="flower-lean">
                <FlowerShape kind={plant.kind} />
              </g>
            </g>
          </g>
        );
      })}
    </svg>
  );
}

export default function FlowerField() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const field = ref.current;
    if (!field) return;

    field.dataset.inview = 'false';

    // Each visit gets a subtly different garden: height, bloom twist and size.
    let seed = (Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0;
    const random = () => {
      seed = (seed + 0x6d2b79f5) >>> 0;
      let value = seed;
      value = Math.imul(value ^ (value >>> 15), value | 1);
      value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
      return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    };

    for (const group of field.querySelectorAll<SVGGElement>('[data-plant]')) {
      group.style.setProperty('--var-height', (0.93 + random() * 0.12).toFixed(3));
      group.style.setProperty(
        '--var-twist',
        `${((random() * 2 - 1) * 9).toFixed(2)}deg`,
      );
      group.style.setProperty('--var-bloom', (0.86 + random() * 0.18).toFixed(3));
    }

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      field.dataset.state = 'grown';
      field.dataset.inview = 'true';
      field.style.setProperty('--field-presence', '1');
      return;
    }

    const rect = field.getBoundingClientRect();
    const visible = rect.top < window.innerHeight && rect.bottom > 0;

    if (visible) {
      field.dataset.state = 'grown';
      field.dataset.inview = 'true';
    } else {
      field.dataset.state = 'armed';
    }

    let frame = 0;
    let leanFrame = 0;
    let pointerX = 0;

    const updatePresence = () => {
      frame = 0;
      const bounds = field.getBoundingClientRect();
      const visibleHeight = Math.max(
        0,
        Math.min(bounds.bottom, window.innerHeight) - Math.max(bounds.top, 0),
      );
      const visibility = bounds.height > 0 ? visibleHeight / bounds.height : 1;
      const t = Math.min(1, Math.max(0, (visibility - 0.1) / 0.85));
      const presence = t * t * (3 - 2 * t);
      field.style.setProperty('--field-presence', presence.toFixed(3));
      field.style.setProperty('--field-shift', ((1 - presence) * 18).toFixed(2));
    };

    const schedulePresence = () => {
      if (frame) return;
      frame = requestAnimationFrame(updatePresence);
    };

    const visibleSvg = () =>
      Array.from(field.querySelectorAll('svg')).find(
        (svg) => !svg.classList.contains('field-moth') && svg.getBoundingClientRect().width > 0,
      );

    const updateLean = () => {
      leanFrame = 0;
      const svg = visibleSvg();
      if (!svg) return;
      const bounds = svg.getBoundingClientRect();
      const scale = bounds.width / (svg.viewBox.baseVal.width || 1);

      for (const group of svg.querySelectorAll<SVGGElement>('[data-plant]')) {
        const plantX = bounds.left + Number(group.dataset.x) * scale;
        const dx = Math.max(-1, Math.min(1, (pointerX - plantX) / 180));
        group.style.setProperty('--lean', `${(-dx * 1.7).toFixed(2)}deg`);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      if (!leanFrame) leanFrame = requestAnimationFrame(updateLean);
    };

    const resetLean = () => {
      for (const group of field.querySelectorAll<SVGGElement>('[data-plant]')) {
        group.style.setProperty('--lean', '0deg');
      }
    };

    const hasFinePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine)',
    ).matches;

    if (hasFinePointer) {
      field.addEventListener('pointermove', onPointerMove, { passive: true });
      field.addEventListener('pointerleave', resetLean);
    }

    updatePresence();
    window.addEventListener('scroll', schedulePresence, { passive: true });
    window.addEventListener('resize', schedulePresence);

    const observer = new IntersectionObserver(
      ([entry]) => {
        field.dataset.inview = entry.isIntersecting ? 'true' : 'false';
        if (entry.isIntersecting) field.dataset.state = 'grown';
      },
      { threshold: 0.08 },
    );

    observer.observe(field);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedulePresence);
      window.removeEventListener('resize', schedulePresence);
      if (hasFinePointer) {
        field.removeEventListener('pointermove', onPointerMove);
        field.removeEventListener('pointerleave', resetLean);
      }
      if (frame) cancelAnimationFrame(frame);
      if (leanFrame) cancelAnimationFrame(leanFrame);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-state="idle"
      data-inview="false"
      className="flower-field relative mx-auto h-[180px] w-full max-w-[1920px] overflow-hidden md:h-[240px]"
    >
      <FieldSvg
        plants={mobilePlants}
        viewBox="0 0 1040 240"
        className="md:hidden"
      />
      <FieldSvg
        plants={widePlants}
        viewBox="0 0 1920 240"
        className="hidden md:block"
      />
      <svg
        className="field-moth"
        viewBox="0 0 28 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <g className="moth-wings">
          <path className="moth-wing" d="M14 9 C10 1 2 0 1 5 C0 10 8 13 14 10 Z" />
          <path className="moth-wing" d="M14 9 C18 1 26 0 27 5 C28 10 20 13 14 10 Z" />
          <path className="moth-wing" d="M14 11 C10 16 4 19 4 15 C4 12 9 11 14 12 Z" />
          <path className="moth-wing" d="M14 11 C18 16 24 19 24 15 C24 12 19 11 14 12 Z" />
        </g>
        <path d="M14 8 L14 15" />
        <path d="M14 8 C12 5 10 4 9 3" />
        <path d="M14 8 C16 5 18 4 19 3" />
      </svg>
    </div>
  );
}
