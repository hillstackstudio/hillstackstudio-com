import React, { useEffect, useRef, useState } from 'react';

export interface SearchRankHeroProps {
  /** Optional extra classes for positioning or width overrides */
  className?: string;
  /** Accessible description for screen readers */
  ariaLabel?: string;
}

interface MutedRowSpec {
  id: string;
  shiftClass: string;
  titleWidth: string;
  snippetWidth: string;
}

const MUTED_ROWS: MutedRowSpec[] = [
  {
    id: 'result-1',
    shiftClass: 'sr-muted-1',
    titleWidth: 'w-[66%]',
    snippetWidth: 'w-[44%]',
  },
  {
    id: 'result-2',
    shiftClass: 'sr-muted-2',
    titleWidth: 'w-[58%]',
    snippetWidth: 'w-[38%]',
  },
  {
    id: 'result-3',
    shiftClass: 'sr-muted-3',
    titleWidth: 'w-[62%]',
    snippetWidth: 'w-[42%]',
  },
];

type RanksTuple = [number, number, number, number];

/**
 * Minimalist looping search-ranking wireframe component.
 *
 * Uses CSS @keyframes (defined in src/styles/global.css) for GPU-accelerated
 * motion and measures live row Y positions via requestAnimationFrame so every
 * row's rank pill (#1–#4) updates dynamically as rows swap positions.
 */
export const SearchRankHero: React.FC<SearchRankHeroProps> = ({
  className = '',
  ariaLabel = 'Animated search ranking preview showing a featured business rising from position 4 to the #1 result',
}) => {
  const rowRefs = useRef<(HTMLDivElement | null)[]>([null, null, null, null]);
  const prevRanksRef = useRef<RanksTuple>([1, 2, 3, 4]);
  const [ranks, setRanks] = useState<RanksTuple>([1, 2, 3, 4]);

  useEffect(() => {
    let rafId: number | null = null;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncRanksFromPositions = () => {
      const elements = rowRefs.current;
      if (elements.some((el) => el === null)) return;

      const tops = elements.map((el) => el!.getBoundingClientRect().top);
      const order = [0, 1, 2, 3].sort((a, b) => tops[a] - tops[b]);

      const nextRanks: RanksTuple = [1, 2, 3, 4];
      order.forEach((rowIdx, positionIdx) => {
        nextRanks[rowIdx] = positionIdx + 1;
      });

      const prev = prevRanksRef.current;
      if (
        prev[0] !== nextRanks[0] ||
        prev[1] !== nextRanks[1] ||
        prev[2] !== nextRanks[2] ||
        prev[3] !== nextRanks[3]
      ) {
        prevRanksRef.current = nextRanks;
        setRanks(nextRanks);
      }
    };

    const tick = () => {
      syncRanksFromPositions();
      if (!motionQuery.matches) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const handleMotionChange = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      tick();
    };

    tick();
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  const targetRank = ranks[3];
  const isTargetFirst = targetRank === 1;
  const isTargetFourth = targetRank === 4;

  const targetPillClass = isTargetFirst
    ? 'bg-[#E6F4EA] border-[#A8DAB5] text-[#137333]'
    : isTargetFourth
      ? 'bg-[#FCE8E6] border-[#F6AEA9] text-[#C5221F]'
      : 'bg-[#E8F0FE] border-[#AECBFA] text-[#1967D2]';

  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className={`w-full max-w-md mx-auto select-none ${className}`.trim()}
    >
      {/* Browser Window Card — Google Search Result Theme */}
      <div
        aria-hidden="true"
        className="w-full rounded-2xl sm:rounded-3xl bg-white border border-[#DADCE0] shadow-[0_1px_6px_rgba(32,33,36,0.08),0_14px_32px_-10px_rgba(32,33,36,0.12)] overflow-hidden flex flex-col"
      >
        {/* Browser Chrome Bar */}
        <div className="flex items-center gap-2 px-3.5 py-2.5 bg-[#F1F3F4] border-b border-[#DADCE0]">
          {/* Window Controls: Close, Minimize, Maximize */}
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56] ring-1 ring-inset ring-black/10" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E] ring-1 ring-inset ring-black/10" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F] ring-1 ring-inset ring-black/10" />
          </div>

          {/* Browser Address Bar */}
          <div className="flex-1 min-w-0 mx-1.5 h-5 rounded-md bg-white border border-[#DADCE0]/90 flex items-center justify-center gap-1 px-2">
            <svg
              className="w-2.5 h-2.5 text-[#5F6368] shrink-0"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3.5" y="7" width="9" height="6.5" rx="1.5" />
              <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
            </svg>
            <span className="text-[10px] font-medium text-[#5F6368] tracking-tight truncate">
              google.com
            </span>
          </div>

          {/* Right symmetry spacer matching traffic lights */}
          <span className="w-9 shrink-0" />
        </div>

        {/* Browser Viewport Content */}
        <div className="p-3.5 xl:p-4">
          {/* Minimal Google-Style Search Bar Header */}
          <div className="mb-3.5 pb-3 border-b border-[#E8EAED]">
            <div className="h-10 flex items-center gap-2.5 rounded-full bg-white border border-[#DFE1E5] px-3 shadow-[0_1px_4px_rgba(32,33,36,0.08)]">
              <svg
                className="w-4 h-4 text-[#4285F4] shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="7" />
                <line x1="20" y1="20" x2="16.65" y2="16.65" />
              </svg>
              <div className="flex items-center gap-1 min-w-0">
                <span className="text-[11px] xl:text-xs font-medium text-[#202124] tracking-tight truncate">
                  Local businesses near me
                </span>
                <span className="w-0.5 h-3.5 rounded-full bg-[#4285F4] animate-cursor-blink shrink-0" />
              </div>
              {/* Subtle Google 4-color indicator dots on right */}
              <div className="ml-auto flex items-center gap-1" aria-hidden="true">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4285F4]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#EA4335]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#FBBC05]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#34A853]" />
              </div>
            </div>
          </div>

          {/* Vertical Stack of 4 Abstract Search Result Rows */}
          <div
            className="sr-stack relative flex flex-col"
            style={{ gap: 'var(--sr-row-gap)' }}
          >
            {/* Rows 1–3: Muted / Neutral Competitor Results */}
            {MUTED_ROWS.map((row, idx) => (
              <div
                key={row.id}
                ref={(el) => {
                  rowRefs.current[idx] = el;
                }}
                className={`relative z-10 ${row.shiftClass}`}
                style={{ height: 'var(--sr-row-h)' }}
              >
                <div className="sr-muted-surface h-full w-full rounded-2xl bg-[#F8F9FA] border border-[#E8EAED] px-2.5 xl:px-3 flex items-center gap-2.5 xl:gap-3">
                  {/* Rounded square thumbnail / favicon placeholder */}
                  <div className="w-8 h-8 xl:w-9 xl:h-9 rounded-xl bg-[#E8EAED] shrink-0" />

                  {/* Two horizontal pill bars: muted Google link blue title, gray snippet */}
                  <div className="flex-1 min-w-0 flex flex-col gap-2">
                    <div className={`h-2.5 ${row.titleWidth} rounded-full bg-[#AECBFA]`} />
                    <div className={`h-2 ${row.snippetWidth} rounded-full bg-[#DADCE0]`} />
                  </div>

                  {/* Dynamic Position Rank Pill */}
                  <div className="inline-flex items-center justify-center px-2 xl:px-2.5 py-0.5 xl:py-1 rounded-full bg-white border border-[#DADCE0] text-[#5F6368] text-[10px] xl:text-[11px] font-semibold tracking-tight tabular-nums shrink-0 transition-colors duration-200">
                    <span>#{ranks[idx]}</span>
                  </div>
                </div>
              </div>
            ))}

            {/* Row 4 (Target Brand Result): Starts at Position #4 -> Elevates & Glides to Position #1 */}
            <div
              ref={(el) => {
                rowRefs.current[3] = el;
              }}
              className="relative z-20 sr-target-move"
              style={{ height: 'var(--sr-row-h)' }}
            >
              <div className="sr-target-surface h-full w-full rounded-2xl bg-white border px-2.5 xl:px-3 flex items-center gap-2.5 xl:gap-3">
                {/* Google Blue Accent Rounded Square */}
                <div className="w-8 h-8 xl:w-9 xl:h-9 rounded-xl bg-[#4285F4] shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] shrink-0" />

                {/* Active Google SERP Title & Snippet Pill Bars */}
                <div className="flex-1 min-w-0 flex flex-col gap-2">
                  <div className="h-2.5 w-[78%] rounded-full bg-[#1A73E8]" />
                  <div className="h-2 w-[52%] rounded-full bg-[#BDC1C6]" />
                </div>

                {/* Dynamic Rank Pill: #4 (light red) -> #3/#2 -> Trending #1 (light green) */}
                <div
                  className={`inline-flex items-center gap-1 px-2 xl:px-2.5 py-0.5 xl:py-1 rounded-full border text-[10px] xl:text-[11px] font-bold tracking-tight tabular-nums shrink-0 transition-colors duration-200 ${targetPillClass}`}
                >
                  {!isTargetFourth && (
                    <svg
                      className="w-3 h-3 shrink-0"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 10.5L6.5 7L9 9.5L13 5" />
                      <path d="M9.5 5H13V8.5" />
                    </svg>
                  )}
                  <span>#{targetRank}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchRankHero;
