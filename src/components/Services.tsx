import React, { useCallback, useEffect, useRef, useState } from 'react';

export interface ServiceItem {
  name: string;
  description: string;
  tag?: string;
  slug?: string;
  href?: string;
}

interface ServicesProps {
  services?: ServiceItem[];
}

const defaultServices: Required<Pick<ServiceItem, 'name' | 'description' | 'tag' | 'href'>>[] = [
  {
    tag: 'Audit',
    name: 'AEO / SEO Website Audit',
    description:
      'An in-depth look at why local customers might be missing your business online. We uncover why search engines and AI assistants are skipping over your website.',
    href: '/#contact',
  },
  {
    tag: 'Design',
    name: 'Custom Website Redesign',
    description:
      'Using your old website as a starting point, we design original layouts tailored to your brand. These are Mobile-first designs crafted for clarity and customer conversion.',
    href: '/#contact',
  },
  {
    tag: 'Development',
    name: 'Web Development',
    description:
      'Using information found during our audit, we build your custom website on a modern foundation that makes it easy for search engines and your local customers to find you and book your services.',
    href: '/#contact',
  },
  {
    tag: 'Partnership',
    name: 'Local Partner Program',
    description:
      "Launching your new site is just the starting point. To ensure your website never goes out of date again, you'll gain a dedicated team that works to keep your business profiles synced and your website discoverable, fully optimized & updated without you ever having to lift a finger.",
    href: '/#contact',
  },
];

/* 1. AEO / SEO Website Audit — Pen & Paper Wireframe Discovery Tree Graphic */
const AuditGraphic: React.FC = () => (
  <div className="relative w-full h-full flex items-center justify-center p-4 sm:p-5 select-none">
    <div
      className="relative w-full h-full max-w-[292px] rounded-xl bg-[#FAFAFA] border border-neutral-300/90 shadow-[0_6px_20px_rgba(17,17,17,0.08)] overflow-hidden flex flex-col items-center justify-center pt-7 pb-2 px-3"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(17, 17, 17, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(17, 17, 17, 0.055) 1px, transparent 1px)',
        backgroundSize: '14px 14px',
      }}
    >
      <div className="absolute top-2.5 left-1/2 -translate-x-1/2 inline-flex items-center whitespace-nowrap text-[10px] font-semibold tracking-wide text-[#111111] underline decoration-[#9CA3AF] underline-offset-4">
        <span>Architecture Optimized</span>
      </div>

      <svg
        viewBox="0 0 280 184"
        className="w-full max-w-[258px] h-auto overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        {/* Wireframe Tree Edges */}
        <g stroke="#6B7280" strokeWidth="1.35" strokeDasharray="4 2.5" strokeLinecap="round">
          <line x1="140" y1="36" x2="78" y2="94" />
          <line x1="140" y1="36" x2="202" y2="94" />
          <line x1="78" y1="94" x2="42" y2="150" />
          <line x1="78" y1="94" x2="114" y2="150" />
          <line x1="202" y1="94" x2="166" y2="150" />
          <line x1="202" y1="94" x2="238" y2="150" />
        </g>

        {/* Root Node (YOUR SITE) */}
        <circle
          cx="140"
          cy="36"
          r="20"
          fill="#E5E7EB"
          fillOpacity="0.45"
          stroke="#9CA3AF"
          strokeWidth="1.1"
          strokeDasharray="3 2.5"
          className="animate-pulse-soft"
        />
        <circle cx="140" cy="36" r="12" fill="#111111" />
        <circle cx="140" cy="36" r="4.5" fill="#FFFFFF" />
        <text
          x="140"
          y="11"
          textAnchor="middle"
          fill="#111111"
          fontSize="9"
          fontWeight="700"
          letterSpacing="0.08em"
        >
          YOUR SITE
        </text>

        {/* Mid Tier Nodes */}
        <g>
          <circle cx="78" cy="94" r="9" fill="#FFFFFF" stroke="#111111" strokeWidth="1.6" />
          <circle cx="78" cy="94" r="3.5" fill="#4B5563" />
          <text x="59" y="97" textAnchor="end" fill="#4B5563" fontSize="9.5" fontWeight="600">
            Schema
          </text>

          <circle cx="202" cy="94" r="9" fill="#FFFFFF" stroke="#111111" strokeWidth="1.6" />
          <circle cx="202" cy="94" r="3.5" fill="#4B5563" />
          <text x="221" y="97" textAnchor="start" fill="#4B5563" fontSize="9.5" fontWeight="600">
            llms.txt
          </text>
        </g>

        {/* Leaf Nodes */}
        {[
          { x: 42, label: 'Google' },
          { x: 114, label: 'Maps' },
          { x: 166, label: 'ChatGPT' },
          { x: 238, label: 'Gemini' },
        ].map((leaf) => (
          <g key={leaf.label}>
            <circle cx={leaf.x} cy="150" r="6.5" fill="#F3F4F6" stroke="#111111" strokeWidth="1.4" />
            <circle cx={leaf.x} cy="150" r="2.4" fill="#111111" />
            <text
              x={leaf.x}
              y="173"
              textAnchor="middle"
              fill="#4B5563"
              fontSize="9.5"
              fontWeight="600"
            >
              {leaf.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  </div>
);

/* 2. Custom Website Design — Pen & Paper Wireframe Sketch Graphic */
const DesignGraphic: React.FC = () => (
  <div className="relative w-full h-full flex items-center justify-center p-4 sm:p-5 select-none">
    {/* Paper Wireframe Sheet */}
    <div
      className="relative w-full h-full max-w-[292px] rounded-xl bg-[#FAFAFA] border border-neutral-300/90 shadow-[0_6px_20px_rgba(17,17,17,0.08)] overflow-hidden flex flex-col"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(17, 17, 17, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(17, 17, 17, 0.055) 1px, transparent 1px)',
        backgroundSize: '14px 14px',
      }}
    >
      <svg
        viewBox="0 0 280 212"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Top Browser Frame Line */}
        <path
          d="M 0 26 Q 140 25.2 280 26.2"
          stroke="#111111"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        {/* Hollow Ink Window Dots */}
        <circle cx="14" cy="13.5" r="3.1" stroke="#111111" strokeWidth="1.25" fill="#FFFFFF" />
        <circle cx="25" cy="13.5" r="3.1" stroke="#6B7280" strokeWidth="1.25" fill="#FFFFFF" />
        <circle cx="36" cy="13.5" r="3.1" stroke="#9CA3AF" strokeWidth="1.25" fill="#FFFFFF" />

        {/* Sketched Address Bar */}
        <rect
          x="52"
          y="7.5"
          width="176"
          height="12"
          rx="4"
          fill="#F3F4F6"
          stroke="#9CA3AF"
          strokeWidth="1.1"
        />
        <path
          d="M 108 13.5 Q 140 13 172 13.7"
          stroke="#6B7280"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Mini Navbar Wireframe */}
        <rect
          x="14"
          y="36"
          width="252"
          height="18"
          rx="3"
          fill="#FFFFFF"
          stroke="#D1D5DB"
          strokeWidth="1.1"
        />
        <rect x="20" y="41.5" width="24" height="7" rx="1.5" fill="#111111" />
        <path d="M 164 45 H 182" stroke="#6B7280" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M 190 45 H 208" stroke="#6B7280" strokeWidth="1.6" strokeLinecap="round" />
        <rect
          x="218"
          y="40.5"
          width="40"
          height="9"
          rx="4.5"
          fill="#E5E7EB"
          stroke="#111111"
          strokeWidth="1.1"
        />

        {/* Hero Section Wireframe (2-Column Pen & Paper Sketch) */}
        <rect
          x="14"
          y="62"
          width="252"
          height="68"
          rx="4"
          fill="#FFFFFF"
          fillOpacity="0.85"
          stroke="#111111"
          strokeWidth="1.25"
          strokeDasharray="4 2.5"
        />

        {/* Hero Left Column: Sketched Headline, Copy Lines & CTA */}
        <path
          d="M 24 76 Q 68 75.2 116 76.2"
          stroke="#111111"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M 24 85 Q 58 84.5 96 85.4"
          stroke="#111111"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M 24 96 Q 66 95.6 108 96.3"
          stroke="#9CA3AF"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M 24 103 Q 56 102.7 88 103.2"
          stroke="#9CA3AF"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Sketched Primary & Secondary CTA Buttons */}
        <rect x="24" y="111" width="46" height="12" rx="3" fill="#111111" />
        <path d="M 34 117 H 60" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        <rect
          x="76"
          y="111"
          width="36"
          height="12"
          rx="3"
          fill="#F3F4F6"
          stroke="#4B5563"
          strokeWidth="1.1"
        />
        <path d="M 84 117 H 104" stroke="#4B5563" strokeWidth="1.4" strokeLinecap="round" />

        {/* Hero Right Column: Classic Crossed-X Image Placeholder */}
        <rect
          x="146"
          y="70"
          width="110"
          height="52"
          rx="3"
          fill="#F3F4F6"
          stroke="#111111"
          strokeWidth="1.3"
        />
        <line x1="147" y1="71" x2="255" y2="121" stroke="#9CA3AF" strokeWidth="1.1" />
        <line x1="255" y1="71" x2="147" y2="121" stroke="#9CA3AF" strokeWidth="1.1" />
        <circle cx="201" cy="96" r="7" fill="#FFFFFF" stroke="#6B7280" strokeWidth="1.1" />
        <path d="M 198 98.5 L 200.5 95 L 202.5 97 L 204.5 94.5" stroke="#4B5563" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />

        {/* 3-Column Wireframe Feature Cards */}
        {[0, 1, 2].map((col) => {
          const x = 14 + col * 86;
          return (
            <g key={col}>
              <rect
                x={x}
                y="140"
                width="80"
                height="58"
                rx="3.5"
                fill="#FFFFFF"
                stroke="#4B5563"
                strokeWidth="1.2"
              />
              {/* Mini Crossed-X Media Box */}
              <rect
                x={x + 6}
                y="146"
                width="68"
                height="24"
                rx="2"
                fill="#E5E7EB"
                stroke="#9CA3AF"
                strokeWidth="1"
              />
              <line x1={x + 7} y1="147" x2={x + 73} y2="169" stroke="#9CA3AF" strokeWidth="0.9" />
              <line x1={x + 73} y1="147" x2={x + 7} y2="169" stroke="#9CA3AF" strokeWidth="0.9" />
              {/* Sketched Card Text Lines */}
              <path
                d={`M ${x + 7} 179 H ${x + 56}`}
                stroke="#111111"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <path
                d={`M ${x + 7} 186 H ${x + 64}`}
                stroke="#9CA3AF"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d={`M ${x + 7} 192 H ${x + 44}`}
                stroke="#D1D5DB"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </g>
          );
        })}
      </svg>
    </div>
  </div>
);

/* 3. Web Development — Terminal Build & Lighthouse Graphic */
const DevelopmentGraphic: React.FC = () => (
  <div className="relative w-full h-full flex items-center justify-center p-5 select-none">
    <div className="w-full h-full max-w-[290px] rounded-xl bg-[#090D16] border border-slate-800/80 shadow-[0_12px_30px_rgba(11,15,25,0.16)] overflow-hidden flex flex-col">
      {/* Terminal Top Bar */}
      <div className="flex items-center justify-between px-3 py-2.5 border-b border-white/[0.08] bg-white/[0.02]">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <span className="text-[10px] font-mono text-slate-500">terminal</span>
        <span className="w-10" aria-hidden="true" />
      </div>

      {/* Terminal Body */}
      <div className="flex-1 p-4 font-mono text-[11px] leading-[1.65] flex flex-col justify-center space-y-1.5">
        <div>
          <span className="text-[#169F94] font-semibold">$</span>{' '}
          <span className="text-slate-200">astro build --custom-site</span>
        </div>
        <div className="text-slate-500">Compiling custom bundle...</div>
        <div>
          <span className="text-[#169F94] font-semibold">$</span>{' '}
          <span className="text-slate-200">audit --aeo, seo, performance</span>
        </div>
        <div className="text-emerald-400">Performance: 98/100 • SEO: 100</div>
        <div>
          <span className="text-[#169F94] font-semibold">$</span>{' '}
          <span className="text-slate-200">deploy --production</span>
        </div>
        <div className="flex items-center text-emerald-400">
          <span>Site live at: yourbusiness.com</span>
          <span
            className="inline-block w-2 h-3.5 ml-1 bg-[#169F94] animate-cursor-blink"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  </div>
);

/* 4. Local Partner Program — Hosting, GBP & OpenAI Hub Sync Graphic */
const PartnerGraphic: React.FC = () => {
  const rows = [
    { label: 'Cloud Hosting & SSL', status: 'Active' },
    { label: 'Business Data Schema', status: 'Synced' },
    { label: 'Google Business Profile', status: 'Synced' },
    { label: 'OpenAI Business Hub', status: 'Synced' },
    { label: '24/7 Monitoring', status: '99.9%' },
  ];

  return (
    <div className="relative w-full h-full flex flex-col justify-between px-4 py-2.5 sm:py-3 select-none bg-white">
      {/* Top Protection Header */}
      <div className="flex items-center justify-between mb-1.5 shrink-0">
        <div>
          <div className="text-[11px] font-bold text-[#0B0F19] leading-tight">Local Partner</div>
          <div className="text-[9px] font-medium text-slate-500 leading-tight">All systems synced</div>
        </div>
        <div className="w-7 h-7 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            />
          </svg>
        </div>
      </div>

      {/* Status Rows */}
      <div className="space-y-1.5 my-auto">
        {rows.map((row) => (
          <div
            key={row.label}
            className="rounded-lg bg-slate-50/90 border border-slate-200/80 px-2.5 py-1 sm:py-1.5 flex flex-col gap-1"
          >
            <div className="flex items-center justify-between text-[10px] leading-tight">
              <span className="font-medium text-slate-700 truncate">{row.label}</span>
              <span className="font-mono font-semibold text-[#0F766E] shrink-0 ml-2">{row.status}</span>
            </div>
            <div className="h-1 w-full rounded-full bg-slate-200/80 overflow-hidden">
              <div className="h-full w-full rounded-full bg-gradient-to-r from-[#FACC15] via-[#4ADE80] to-[#16A34A]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const renderCardGraphic = (index: number) => {
  switch (index) {
    case 0:
      return <AuditGraphic />;
    case 1:
      return <DesignGraphic />;
    case 2:
      return <DevelopmentGraphic />;
    default:
      return <PartnerGraphic />;
  }
};

const Services: React.FC<ServicesProps> = ({ services }) => {
  const displayServices = defaultServices.map((defaultItem, index) => {
    const override = services ? services[index] : null;
    return {
      tag: override?.tag || defaultItem.tag,
      name: override?.name || defaultItem.name,
      description: override?.description || defaultItem.description,
      href: override?.href || defaultItem.href,
    };
  });

  const trackRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [progress, setProgress] = useState({ widthPct: 35, leftPct: 0 });

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const { scrollLeft, scrollWidth, clientWidth } = track;
    const maxScroll = Math.max(0, scrollWidth - clientWidth);

    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(scrollLeft < maxScroll - 4);

    if (maxScroll <= 0) {
      setProgress({ widthPct: 100, leftPct: 0 });
      return;
    }

    const visibleRatio = Math.min(1, Math.max(0.22, clientWidth / scrollWidth));
    const widthPct = visibleRatio * 100;
    const scrollFraction = Math.min(1, Math.max(0, scrollLeft / maxScroll));
    const leftPct = scrollFraction * (100 - widthPct);

    setProgress({ widthPct, leftPct });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    updateScrollState();

    const handleScroll = () => updateScrollState();
    track.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', updateScrollState);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(updateScrollState);
      resizeObserver.observe(track);
    }

    return () => {
      track.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateScrollState);
      resizeObserver?.disconnect();
    };
  }, [updateScrollState]);

  const scrollByCard = (direction: 'prev' | 'next') => {
    const track = trackRef.current;
    if (!track) return;

    const firstCard = track.querySelector<HTMLElement>('[data-carousel-card]');
    const cardStep = firstCard ? firstCard.offsetWidth + 24 : 368;

    track.scrollBy({
      left: direction === 'next' ? cardStep : -cardStep,
      behavior: 'smooth',
    });
  };

  return (
    <section id="services" className="scroll-mt-20 sm:scroll-mt-24 py-20 md:py-28 section-divider-b relative">
      {/* Reverse Interior Gradient (constrained inside page frame rails; outer margins stay white) */}
      <div
        className="page-frame-rails pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
      >
        <div
          className="page-frame-rails__inner mx-auto h-full w-full"
          style={{
            background: 'linear-gradient(180deg, #E3E9EF 0%, #E3E9EF 30%, #F2F5F8 55%, #FFFFFF 82%, #FFFFFF 100%)',
          }}
        />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-[2.5rem] sm:text-4xl md:text-5xl font-extrabold text-[#0B0F19] tracking-tight leading-[1.08] mb-6">
            Our solutions
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-normal">
            Our process ensures the best businesses are seen as trusted and recommended by local online searches.
          </p>
        </div>

        {/* Prev / Next Arrow Buttons */}
        <div className="flex items-center justify-center md:justify-end gap-3 mb-4">
          <button
            type="button"
            onClick={() => scrollByCard('prev')}
            disabled={!canScrollLeft}
            aria-label="Previous solution"
            className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#169F94] focus-visible:ring-offset-2 ${
              canScrollLeft
                ? 'border-slate-300/90 bg-white/90 text-[#0B0F19] shadow-sm hover:border-[#169F94] hover:bg-[#169F94] hover:text-white hover:scale-105 active:scale-95 cursor-pointer'
                : 'border-slate-200 bg-white/60 text-slate-400 opacity-50 cursor-not-allowed'
            }`}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scrollByCard('next')}
            disabled={!canScrollRight}
            aria-label="Next solution"
            className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#169F94] focus-visible:ring-offset-2 ${
              canScrollRight
                ? 'border-slate-300/90 bg-white/90 text-[#0B0F19] shadow-sm hover:border-[#169F94] hover:bg-[#169F94] hover:text-white hover:scale-105 active:scale-95 cursor-pointer'
                : 'border-slate-200 bg-white/60 text-slate-400 opacity-50 cursor-not-allowed'
            }`}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Horizontal Card Carousel */}
        <div
          ref={trackRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Our solutions"
          className="flex gap-6 overflow-x-auto no-scrollbar pt-3 pb-6 -mt-3 -mb-2 px-1 -mx-1 scroll-smooth snap-x snap-mandatory md:snap-none"
        >
          {displayServices.map((service, index) => {
            return (
              <a
                key={service.name}
                data-carousel-card
                href={service.href}
                className="group flex-none w-[82vw] max-w-[312px] sm:max-w-none sm:w-[324px] lg:w-[344px] snap-start flex flex-col overflow-hidden rounded-[22px] bg-white border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.05)] hover:border-slate-300 hover:shadow-[0_20px_40px_-10px_rgba(11,15,25,0.14)] hover:-translate-y-1.5 transition-all duration-300 ease-out motion-reduce:transition-none motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#169F94] focus-visible:ring-offset-2"
              >
                {/* Top White Visual Stage */}
                <div
                  aria-hidden="true"
                  className="relative h-[248px] sm:h-[264px] w-full bg-white overflow-hidden border-b border-slate-200/80"
                >
                  <div className="relative z-10 w-full h-full">
                    {renderCardGraphic(index)}
                  </div>
                </div>

                {/* Bottom Card Info */}
                <div
                  className="relative flex-1 flex flex-col justify-between p-6 overflow-hidden"
                  style={{
                    background:
                      'linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 18%, #F2F5F8 55%, #E3E9EF 100%)',
                  }}
                >
                  {/* Background Shadow Number */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute bottom-2 right-4 z-0 font-heading text-[7.5rem] sm:text-[9rem] font-extrabold leading-[0.85] tracking-tighter text-[#169F94]/[0.14]"
                  >
                    {index + 1}
                  </span>

                  <div className="relative z-10">
                    {/* Eyebrow Tag */}
                    <div className="flex items-center gap-2 mb-2.5">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0F766E]">
                        {service.tag}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-extrabold text-[#0B0F19] tracking-tight leading-snug mb-2.5 group-hover:text-black transition-colors">
                      {service.name}
                    </h3>

                    {/* Description */}
                    <p className="text-slate-600 leading-relaxed text-sm sm:text-[0.9375rem]">
                      {service.description}
                    </p>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {/* Scroll Progress Bar */}
        <div
          className="mt-5 h-1 w-full rounded-full bg-slate-200/90 relative overflow-hidden"
          aria-hidden="true"
        >
          <div
            className="absolute top-0 bottom-0 rounded-full bg-slate-500 transition-[left,width] duration-150 ease-out"
            style={{
              width: `${progress.widthPct}%`,
              left: `${progress.leftPct}%`,
            }}
          />
        </div>

        {/* Section Bottom Action */}
        <div className="mt-12 text-center flex items-center justify-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-black hover:bg-slate-900 text-white font-bold py-3.5 px-8 rounded-full shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 text-base"
          >
            <span>Request a Consultation</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
