import React, { useEffect, useId, useRef, useState } from 'react';

export interface AiChatRankHeroProps {
  /** Optional extra classes for positioning or width overrides */
  className?: string;
  /** Accessible description for screen readers */
  ariaLabel?: string;
}

interface MutedRowSpec {
  id: string;
  titleWidth: string;
  snippetWidth: string;
}

const QUERY_TEXT = 'Local businesses near me';
const AI_CYCLE_MS = 9000;
const TYPE_START_MS = 270; // 3%
const TYPE_END_MS = 1530; // 17%
const SEND_MS = 1800; // 20% — matches when .ai-user-bubble slides in
const MOBILE_STOP_LOOPS = 3;
const MOBILE_STOP_AT_MS = (MOBILE_STOP_LOOPS - 1) * AI_CYCLE_MS + 7200; // 80% of 3rd loop (settled at #1)

const MUTED_ROWS: MutedRowSpec[] = [
  { id: 'ai-result-1', titleWidth: 'w-[62%]', snippetWidth: 'w-[42%]' },
  { id: 'ai-result-2', titleWidth: 'w-[54%]', snippetWidth: 'w-[38%]' },
  { id: 'ai-result-3', titleWidth: 'w-[66%]', snippetWidth: 'w-[44%]' },
  { id: 'ai-result-4', titleWidth: 'w-[50%]', snippetWidth: 'w-[34%]' },
  { id: 'ai-result-5', titleWidth: 'w-[60%]', snippetWidth: 'w-[40%]' },
  { id: 'ai-result-6', titleWidth: 'w-[56%]', snippetWidth: 'w-[45%]' },
  { id: 'ai-result-7', titleWidth: 'w-[64%]', snippetWidth: 'w-[36%]' },
  { id: 'ai-result-8', titleWidth: 'w-[52%]', snippetWidth: 'w-[42%]' },
  { id: 'ai-result-9', titleWidth: 'w-[58%]', snippetWidth: 'w-[38%]' },
  { id: 'ai-result-10', titleWidth: 'w-[63%]', snippetWidth: 'w-[41%]' },
];

const TOTAL_RESULTS = 11;
const INITIAL_RANKS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const SETTLED_RANKS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 1];
const ROW_INDICES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

/**
 * Minimalist looping Gemini-themed AI chat search ranking component (`search.ai`).
 *
 * Types "Local businesses near me" in the bottom chatbox, clears it on send
 * leaving only the blinking cursor while the sent bubble appears, populates 11
 * AI search results inside a compact 3-row viewport, smoothly scrolls down to
 * reveal the business buried at #11 (light red), then elevates and rides it
 * smoothly all the way to #1 (light green) with live rank pills updating from
 * each row's real Y position.
 */
export const AiChatRankHero: React.FC<AiChatRankHeroProps> = ({
  className = '',
  ariaLabel = 'Animated AI search preview showing a typed query, 11 results scrolling to position 11, and the featured business rising smoothly from #11 to #1',
}) => {
  const starGradientId = useId();
  const bubbleRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>(Array(TOTAL_RESULTS).fill(null));
  const prevRanksRef = useRef<number[]>(INITIAL_RANKS);
  const prevTypedRef = useRef<number>(0);
  const prevReadyRef = useRef<boolean>(false);

  const [ranks, setRanks] = useState<number[]>(INITIAL_RANKS);
  const [typedCount, setTypedCount] = useState<number>(0);
  const [isReadyToSend, setIsReadyToSend] = useState<boolean>(false);
  const [isSettled, setIsSettled] = useState<boolean>(false);

  useEffect(() => {
    let rafId: number | null = null;
    let settled = false;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const fallbackStart = performance.now();

    const syncRanksFromPositions = () => {
      const elements = rowRefs.current;
      if (elements.some((el) => el === null)) return;

      const tops = elements.map((el) => el!.getBoundingClientRect().top);
      const order = [...ROW_INDICES].sort((a, b) => tops[a] - tops[b]);

      const nextRanks = Array<number>(TOTAL_RESULTS);
      order.forEach((rowIdx, positionIdx) => {
        nextRanks[rowIdx] = positionIdx + 1;
      });

      const prev = prevRanksRef.current;
      let changed = false;
      for (let i = 0; i < TOTAL_RESULTS; i++) {
        if (prev[i] !== nextRanks[i]) {
          changed = true;
          break;
        }
      }
      if (changed) {
        prevRanksRef.current = nextRanks;
        setRanks(nextRanks);
      }
    };

    const getTotalElapsedMs = () => {
      const anim = bubbleRef.current?.getAnimations?.()[0];
      const rawTime = anim?.currentTime;
      if (typeof rawTime === 'number' && Number.isFinite(rawTime)) {
        return Math.max(0, rawTime);
      }
      return Math.max(0, performance.now() - fallbackStart);
    };

    const syncTypedPrompt = (totalElapsedMs: number) => {
      if (motionQuery.matches || settled) {
        if (prevTypedRef.current !== 0) {
          prevTypedRef.current = 0;
          setTypedCount(0);
        }
        if (prevReadyRef.current) {
          prevReadyRef.current = false;
          setIsReadyToSend(false);
        }
        return;
      }

      const elapsedMs = ((totalElapsedMs % AI_CYCLE_MS) + AI_CYCLE_MS) % AI_CYCLE_MS;

      let nextTyped = 0;
      let nextReady = false;

      if (elapsedMs >= TYPE_START_MS && elapsedMs < TYPE_END_MS) {
        const progress = (elapsedMs - TYPE_START_MS) / (TYPE_END_MS - TYPE_START_MS);
        nextTyped = Math.min(QUERY_TEXT.length, Math.floor(progress * QUERY_TEXT.length) + 1);
      } else if (elapsedMs >= TYPE_END_MS && elapsedMs < SEND_MS) {
        nextTyped = QUERY_TEXT.length;
        nextReady = true;
      }

      if (prevTypedRef.current !== nextTyped) {
        prevTypedRef.current = nextTyped;
        setTypedCount(nextTyped);
      }
      if (prevReadyRef.current !== nextReady) {
        prevReadyRef.current = nextReady;
        setIsReadyToSend(nextReady);
      }
    };

    const tick = () => {
      const totalElapsedMs = getTotalElapsedMs();

      // On mobile (< 768px), stop cleanly on the settled #1 trending state after 3 loops
      if (!motionQuery.matches && mobileQuery.matches && totalElapsedMs >= MOBILE_STOP_AT_MS) {
        settled = true;
        setIsSettled(true);
        prevRanksRef.current = SETTLED_RANKS;
        setRanks(SETTLED_RANKS);
        syncTypedPrompt(totalElapsedMs);
        rafId = null;
        return;
      }

      syncRanksFromPositions();
      syncTypedPrompt(totalElapsedMs);
      if (!motionQuery.matches && !settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const handleViewportOrMotionChange = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (!mobileQuery.matches && settled) {
        settled = false;
        setIsSettled(false);
      }
      tick();
    };

    tick();
    motionQuery.addEventListener('change', handleViewportOrMotionChange);
    mobileQuery.addEventListener('change', handleViewportOrMotionChange);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      motionQuery.removeEventListener('change', handleViewportOrMotionChange);
      mobileQuery.removeEventListener('change', handleViewportOrMotionChange);
    };
  }, []);

  const targetRank = ranks[10];
  const isTargetFirst = targetRank === 1;
  const isTargetEleventh = targetRank === 11;

  const targetPillClass = isTargetFirst
    ? 'bg-[#81C995]/15 border-[#81C995]/50 text-[#81C995]'
    : isTargetEleventh
      ? 'bg-[#F28B82]/15 border-[#F28B82]/45 text-[#F28B82]'
      : 'bg-[#8AB4F8]/15 border-[#8AB4F8]/45 text-[#A8C7FA]';

  const typedQuery = QUERY_TEXT.slice(0, typedCount);

  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className={`w-full max-w-6xl mx-auto md:pl-[82px] md:pr-[128px] select-none ${isSettled ? 'ai-settled' : ''} ${className}`.trim()}
    >
      {/* Browser Window Card — Aligned from "H" in Hill Stack Studio to start of "Let's Chat" */}
      <div
        aria-hidden="true"
        className="w-full rounded-2xl sm:rounded-3xl bg-[#131314] border border-[#2E3033] shadow-[0_22px_52px_-14px_rgba(11,15,25,0.42),0_10px_28px_-10px_rgba(66,133,244,0.22)] overflow-hidden flex flex-col"
      >
        {/* Browser Chrome Bar */}
        <div className="flex items-center gap-2 px-4 sm:px-5 py-2.5 bg-[#1E1F20] border-b border-[#2E3033]">
          {/* Window Controls: Close, Minimize, Maximize */}
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56] ring-1 ring-inset ring-white/10" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E] ring-1 ring-inset ring-white/10" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F] ring-1 ring-inset ring-white/10" />
          </div>

          {/* Browser Address Bar */}
          <div className="flex-1 min-w-0 mx-3 max-w-md sm:mx-auto h-5 rounded-md bg-[#131314] border border-[#333537] flex items-center justify-center gap-1 px-2.5">
            <svg
              className="w-2.5 h-2.5 text-[#9AA0A6] shrink-0"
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
            <span className="text-[10px] font-medium text-[#9AA0A6] tracking-tight truncate">
              search.ai
            </span>
          </div>

          {/* Right symmetry spacer matching traffic lights */}
          <span className="w-9 shrink-0" />
        </div>

        {/* Browser Viewport Body: Left AI Chat Sidebar + Main AI Chat Column */}
        <div className="flex flex-1 min-w-0">
          {/* Left AI Chat Sidebar (Desktop / Tablet) */}
          <aside className="hidden md:flex flex-col justify-between md:w-40 lg:w-48 xl:w-52 shrink-0 bg-[#1B1C1E] border-r border-[#2E3033] p-3">
            <div>
              {/* Top Sidebar Action Icons */}
              <div className="flex items-center justify-between px-1 mb-3 text-[#9AA0A6]">
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                >
                  <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" />
                </svg>
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                >
                  <circle cx="7.2" cy="7.2" r="4.2" />
                  <path d="M13 13l-2.6-2.6" />
                </svg>
              </div>

              {/* New Chat Pill Button */}
              <div className="w-full flex items-center gap-2 px-2.5 py-2 rounded-full bg-[#282A2C] border border-[#3C4043]/60 mb-4">
                <svg
                  className="w-3.5 h-3.5 text-[#A8C7FA] shrink-0"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M8 3.5v9M3.5 8h9" />
                </svg>
                <div className="h-2 w-14 rounded-full bg-[#E3E3E3]/70" />
              </div>

              {/* Recent Chats Section */}
              <div className="px-1.5 mb-2">
                <div className="h-1.5 w-10 rounded-full bg-[#9AA0A6]/45" />
              </div>

              <div className="flex flex-col gap-1">
                {/* Active Current Thread */}
                <div className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-[#282A2C] border border-[#3C4043]/50">
                  <svg
                    className="w-3 h-3 text-[#8AB4F8] shrink-0"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M2.5 3.5h11v7.5h-6l-3 2.5V11H2.5z" />
                  </svg>
                  <div className="h-2 w-[74%] rounded-full bg-[#E3E3E3]/80" />
                </div>

                {/* Muted Previous Chat Threads */}
                {['w-[64%]', 'w-[52%]', 'w-[70%]'].map((barWidth, i) => (
                  <div key={i} className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl">
                    <svg
                      className="w-3 h-3 text-[#9AA0A6]/55 shrink-0"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M2.5 3.5h11v7.5h-6l-3 2.5V11H2.5z" />
                    </svg>
                    <div className={`h-1.5 ${barWidth} rounded-full bg-[#E3E3E3]/20`} />
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Sidebar Account / Settings Footer */}
            <div className="pt-2.5 border-t border-[#2E3033] flex items-center gap-2 px-1">
              <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#4285F4]/85 to-[#9B72CB]/85 shrink-0" />
              <div className="h-1.5 w-14 rounded-full bg-[#E3E3E3]/30" />
              <svg
                className="w-3.5 h-3.5 text-[#9AA0A6]/65 ml-auto shrink-0"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="8" cy="8" r="2.2" />
                <path d="M8 2.2v1.3M8 12.5v1.3M2.2 8h1.3M12.5 8h1.3M3.9 3.9l.9.9M11.2 11.2l.9.9M12.1 3.9l-.9.9M4.8 11.2l-.9.9" />
              </svg>
            </div>
          </aside>

          {/* Main Chat Column */}
          <div className="flex-1 min-w-0 px-4 py-4 sm:px-6 sm:py-5">
            <div className="w-full max-w-2xl mx-auto">
          {/* Chat Thread Body: 1 User Query Bubble + Compact 3-Row Scrollable 11-Result Viewport */}
          <div
            className="ai-chat-stack relative flex flex-col"
            style={{ gap: 'var(--sr-row-gap)' }}
          >
            {/* Slot 1: Sent User Query Message Bubble (appears when message is sent) */}
            <div className="h-11 flex items-center justify-end">
              <div
                ref={bubbleRef}
                className="ai-user-bubble inline-flex items-center max-w-[90%] rounded-2xl rounded-br-sm bg-[#282A2C] border border-[#3C4043]/80 px-3.5 py-2 shadow-[0_6px_18px_-6px_rgba(0,0,0,0.45)]"
              >
                <span className="text-xs font-medium text-[#E3E3E3] leading-snug tracking-tight">
                  {QUERY_TEXT}
                </span>
              </div>
            </div>

            {/* 3-Row Scrollable Viewport Showing 11 Populated AI Search Results */}
            <div className="ai-viewport-fade relative flex items-stretch gap-2.5">
              {/* Clipped viewport with breathing padding so glow & scale(1.02) never hard-crop */}
              <div
                className="flex-1 min-w-0 overflow-hidden -my-2.5 py-2.5 -mx-2 px-2"
                style={{
                  height: 'calc(var(--sr-row-h) * 3 + var(--sr-row-gap) * 2 + 20px)',
                  maskImage:
                    'linear-gradient(to bottom, transparent 0%, black 4%, black 96%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, transparent 0%, black 4%, black 96%, transparent 100%)',
                }}
              >
                <div
                  className="ai-list-scroll relative flex flex-col"
                  style={{ gap: 'var(--sr-row-gap)' }}
                >
                  {/* Rows 1–10: Muted Competitor Recommendations */}
                  {MUTED_ROWS.map((row, idx) => (
                    <div
                      key={row.id}
                      ref={(el) => {
                        rowRefs.current[idx] = el;
                      }}
                      className="relative z-10 ai-muted-shift shrink-0"
                      style={{ height: 'var(--sr-row-h)' }}
                    >
                      <div className="h-full w-full rounded-2xl bg-[#1E1F20] border border-[#2E3033] px-3.5 flex items-center gap-3.5">
                        {/* Rounded square source badge placeholder */}
                        <div className="w-8 h-8 rounded-xl bg-[#282A2C] shrink-0" />

                        {/* Two horizontal pill bars: response heading & citation summary */}
                        <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                          <div className={`h-2.5 ${row.titleWidth} rounded-full bg-[#A8C7FA]/40`} />
                          <div className={`h-2 ${row.snippetWidth} rounded-full bg-[#E3E3E3]/15`} />
                        </div>

                        {/* Dynamic Position Rank Pill (#1..#11) */}
                        <div className="inline-flex items-center justify-center min-w-[36px] px-2 py-0.5 rounded-full bg-[#131314] border border-[#3C4043] text-[#C4C7C5] text-[11px] font-semibold tracking-tight tabular-nums shrink-0 transition-colors duration-200">
                          <span>#{ranks[idx]}</span>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Row 11 (Target Brand Recommendation): Buried at #11 -> Rides Smoothly to #1 */}
                  <div
                    ref={(el) => {
                      rowRefs.current[10] = el;
                    }}
                    className="relative z-20 ai-target-move shrink-0"
                    style={{ height: 'var(--sr-row-h)' }}
                  >
                    <div className="ai-target-surface h-full w-full rounded-2xl bg-[#202225] border px-3.5 flex items-center gap-3.5">
                      {/* Gemini Gradient Citation Rounded Square */}
                      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#4285F4] via-[#7B83EB] to-[#9B72CB] shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] flex items-center justify-center shrink-0">
                        <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2C12 7.5 16.5 12 22 12C16.5 12 12 16.5 12 22C12 16.5 7.5 12 2 12C7.5 12 12 7.5 12 2Z" />
                        </svg>
                      </div>

                      {/* Active AI Answer Title & Citation Pill Bars */}
                      <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                        <div className="h-2.5 w-[72%] rounded-full bg-[#E3E3E3]" />
                        <div className="h-2 w-[48%] rounded-full bg-[#A8C7FA]/55" />
                      </div>

                      {/* Dynamic Rank Pill: #11 (light red) -> #10..#2 (Gemini blue) -> Trending #1 (light green) */}
                      <div
                        className={`inline-flex items-center justify-center gap-1 min-w-[46px] px-2.5 py-0.5 rounded-full border text-[11px] font-bold tracking-tight tabular-nums shrink-0 transition-colors duration-200 ${targetPillClass}`}
                      >
                        {!isTargetEleventh && (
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

              {/* Subtle Vertical Scrollbar Rail Showing Depth Through All 11 Results */}
              <div
                className="w-1 rounded-full bg-white/[0.06] overflow-hidden shrink-0"
                style={{
                  height: 'calc(var(--sr-row-h) * 3 + var(--sr-row-gap) * 2)',
                }}
              >
                <div className="ai-scroll-thumb w-full h-[28%] rounded-full bg-[#8AB4F8]/45" />
              </div>
            </div>
          </div>

          {/* Bottom Gemini Chat Input Box (types query, then clears to blinking cursor only on send) */}
          <div className="mt-3 pt-3 border-t border-[#2E3033]">
            <div className="h-10 flex items-center gap-2.5 rounded-full bg-[#1E1F20] border border-[#3C4043] px-3.5">
              {/* Gemini 4-Point Sparkle Star */}
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
                <defs>
                  <linearGradient id={starGradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4285F4" />
                    <stop offset="55%" stopColor="#9B72CB" />
                    <stop offset="100%" stopColor="#D96570" />
                  </linearGradient>
                </defs>
                <path
                  d="M12 2C12 7.5 16.5 12 22 12C16.5 12 12 16.5 12 22C12 16.5 7.5 12 2 12C7.5 12 12 7.5 12 2Z"
                  fill={`url(#${starGradientId})`}
                />
              </svg>

              {/* Live Typed Prompt + Blinking Cursor */}
              <div className="flex items-center min-w-0">
                {typedQuery && (
                  <span className="text-xs font-medium text-[#E3E3E3] tracking-tight whitespace-nowrap">
                    {typedQuery}
                  </span>
                )}
                <span className="w-0.5 h-3.5 rounded-full bg-[#8AB4F8] animate-cursor-blink shrink-0 ml-0.5" />
              </div>

              {/* Chat Prompt Send Button */}
              <div
                className={`ml-auto w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                  isReadyToSend
                    ? 'bg-gradient-to-br from-[#4285F4] to-[#9B72CB] text-white scale-105 shadow-[0_0_12px_rgba(66,133,244,0.45)]'
                    : 'bg-[#282A2C] text-[#9AA0A6]'
                }`}
              >
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M8 12V4" />
                  <path d="M4.5 7.5L8 4L11.5 7.5" />
                </svg>
              </div>
            </div>
          </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AiChatRankHero;
