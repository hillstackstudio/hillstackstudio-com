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
      "Launching your new site is just the starting point. To ensure your website never goes out of date again, you'll gain a dedicated team that works to keep your business profiles sync'd and your website discoverable, fully optimized & updated without you ever having to lift a finger.",
    href: '/#contact',
  },
];

/* 1. AEO / SEO Website Audit — Search & AI Discovery Tree Graphic */
const AuditGraphic: React.FC = () => (
  <div className="relative w-full h-full flex items-center justify-center pt-10 pb-3 px-4 select-none">
    <div className="absolute top-3 left-1/2 -translate-x-1/2 inline-flex items-center whitespace-nowrap text-[10px] font-semibold tracking-wide text-slate-300 underline underline-offset-4">
      <span>Architecture Optimized</span>
    </div>

    <svg
      viewBox="0 0 280 192"
      className="w-full max-w-[258px] h-auto overflow-visible"
      fill="none"
      aria-hidden="true"
    >
      {/* Tree edges */}
      <g stroke="#169F94" strokeOpacity="0.45" strokeWidth="1.5">
        <line x1="140" y1="36" x2="78" y2="96" />
        <line x1="140" y1="36" x2="202" y2="96" />
        <line x1="78" y1="96" x2="42" y2="156" />
        <line x1="78" y1="96" x2="114" y2="156" />
        <line x1="202" y1="96" x2="166" y2="156" />
        <line x1="202" y1="96" x2="238" y2="156" />
      </g>

      {/* Root Node Glow */}
      <circle cx="140" cy="36" r="22" fill="#169F94" fillOpacity="0.14" className="animate-pulse-soft" />
      <circle cx="140" cy="36" r="13" fill="#169F94" />
      <circle cx="140" cy="36" r="5" fill="#FFFFFF" />
      <text
        x="140"
        y="12"
        textAnchor="middle"
        fill="#CBD5E1"
        fontSize="9"
        fontWeight="600"
        letterSpacing="0.08em"
      >
        YOUR SITE
      </text>

      {/* Mid Tier Nodes */}
      <g>
        <circle cx="78" cy="96" r="9" fill="#111827" stroke="#169F94" strokeWidth="2" />
        <circle cx="78" cy="96" r="3.5" fill="#169F94" />
        <text x="58" y="99" textAnchor="end" fill="#94A3B8" fontSize="9" fontWeight="600">
          Schema
        </text>

        <circle cx="202" cy="96" r="9" fill="#111827" stroke="#169F94" strokeWidth="2" />
        <circle cx="202" cy="96" r="3.5" fill="#169F94" />
        <text x="222" y="99" textAnchor="start" fill="#94A3B8" fontSize="9" fontWeight="600">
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
          <circle cx={leaf.x} cy="156" r="6.5" fill="#169F94" />
          <circle cx={leaf.x} cy="156" r="2.5" fill="#0B0F19" />
          <text
            x={leaf.x}
            y="179"
            textAnchor="middle"
            fill="#94A3B8"
            fontSize="9"
            fontWeight="600"
          >
            {leaf.label}
          </text>
        </g>
      ))}
    </svg>
  </div>
);

/* 2. Custom Website Design — Browser Wireframe Graphic */
const DesignGraphic: React.FC = () => (
  <div className="relative w-full h-full flex items-center justify-center p-5 select-none">
    <div className="w-full h-full max-w-[290px] rounded-xl bg-[#111827]/95 border border-white/10 shadow-2xl overflow-hidden flex flex-col">
      {/* Browser Chrome */}
      <div className="flex items-center gap-2 px-3 py-2.5 border-b border-white/[0.08] bg-white/[0.02]">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <div className="flex-1 mx-2 h-5 rounded-md bg-white/[0.06] border border-white/[0.06] flex items-center justify-center gap-1.5 px-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#169F94]" />
          <span className="text-[9px] font-mono text-slate-400 tracking-tight truncate">
            yourbusiness.com
          </span>
        </div>
      </div>

      {/* Wireframe Canvas */}
      <div className="flex-1 p-3.5 flex flex-col gap-2.5">
        {/* Mini Navbar */}
        <div className="flex items-center justify-between px-2.5 py-1.5 rounded-md border border-white/[0.08] bg-white/[0.02]">
          <div className="w-10 h-1.5 rounded-full bg-[#169F94]/80" />
          <div className="flex items-center gap-1.5">
            <span className="w-4 h-1 rounded-full bg-slate-600" />
            <span className="w-4 h-1 rounded-full bg-slate-600" />
            <span className="w-5 h-1.5 rounded-full bg-[#169F94]/60" />
          </div>
        </div>

        {/* Hero Wireframe Block */}
        <div className="rounded-lg border border-[#169F94]/30 bg-[#169F94]/[0.06] p-3 flex flex-col items-center justify-center gap-2">
          <div className="w-3/4 h-2 rounded-full bg-white/80" />
          <div className="w-1/2 h-1.5 rounded-full bg-slate-500/70" />
          <div className="mt-1 px-4 py-1.5 rounded-full bg-[#169F94] shadow-[0_0_16px_rgba(22,159,148,0.35)]">
            <div className="w-10 h-1 rounded-full bg-white/95" />
          </div>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-2 gap-2 flex-1">
          <div className="rounded-lg border border-white/[0.08] bg-white/[0.025] p-2.5 flex flex-col justify-between">
            <div className="w-5 h-5 rounded-md bg-[#169F94]/20 border border-[#169F94]/40 flex items-center justify-center">
              <div className="w-2 h-2 rounded-sm bg-[#169F94]" />
            </div>
            <div className="space-y-1.5 mt-2">
              <div className="w-4/5 h-1.5 rounded-full bg-slate-400/60" />
              <div className="w-3/5 h-1 rounded-full bg-slate-600/80" />
            </div>
          </div>
          <div className="rounded-lg border border-white/[0.08] bg-white/[0.025] p-2.5 flex flex-col justify-between">
            <div className="w-5 h-5 rounded-md bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-emerald-400" />
            </div>
            <div className="space-y-1.5 mt-2">
              <div className="w-4/5 h-1.5 rounded-full bg-slate-400/60" />
              <div className="w-2/3 h-1 rounded-full bg-slate-600/80" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

/* 3. Web Development — Terminal Build & Lighthouse Graphic */
const DevelopmentGraphic: React.FC = () => (
  <div className="relative w-full h-full flex items-center justify-center p-5 select-none">
    <div className="w-full h-full max-w-[290px] rounded-xl bg-[#090D16] border border-white/10 shadow-2xl overflow-hidden flex flex-col">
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
    { label: 'Cloud Hosting & SSL', status: 'Active', fill: 'w-[86%]', accent: 'bg-[#169F94]' },
    { label: 'Google Business Profile', status: 'Synced', fill: 'w-[94%]', accent: 'bg-emerald-400' },
    { label: 'OpenAI Business Hub', status: 'Synced', fill: 'w-[90%]', accent: 'bg-[#169F94]' },
    { label: '24/7 Monitoring', status: '99.9%', fill: 'w-[98%]', accent: 'bg-emerald-400' },
  ];

  return (
    <div className="relative w-full h-full flex flex-col justify-between px-4 py-3.5 select-none">
      {/* Top Protection Header */}
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-[#169F94]/20 border border-[#169F94]/50 flex items-center justify-center text-[#169F94]">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
          </div>
          <div>
            <div className="text-[11px] font-bold text-white leading-tight">Partner Shield</div>
            <div className="text-[9px] font-medium text-slate-400 leading-tight">All systems synced</div>
          </div>
        </div>
        <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[9px] font-bold text-emerald-300">
          Protected
        </span>
      </div>

      {/* Status Rows */}
      <div className="space-y-1.5 my-auto">
        {rows.map((row) => (
          <div
            key={row.label}
            className="rounded-lg bg-white/[0.04] border border-white/[0.07] px-2.5 py-1.5 flex flex-col gap-1"
          >
            <div className="flex items-center justify-between text-[10px] leading-tight">
              <span className="font-medium text-slate-200 truncate">{row.label}</span>
              <span className="font-mono font-semibold text-[#2DD4BF] shrink-0 ml-2">{row.status}</span>
            </div>
            <div className="h-1 w-full rounded-full bg-white/[0.07] overflow-hidden">
              <div className={`h-full rounded-full ${row.accent} ${row.fill}`} />
            </div>
          </div>
        ))}
      </div>

      {/* Heartbeat Baseline */}
      <svg
        viewBox="0 0 260 16"
        className="w-full h-3.5 mt-1.5 overflow-visible shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M0 10 H76 L84 3 L92 15 L100 6 L107 10 H178 L185 2 L193 14 L201 7 L208 10 H260"
          stroke="#169F94"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.9"
        />
      </svg>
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            const isPartnerCard = index === 3;
            return (
              <a
                key={service.name}
                data-carousel-card
                href={service.href}
                className="group flex-none w-[82vw] max-w-[312px] sm:max-w-none sm:w-[324px] lg:w-[344px] snap-start flex flex-col overflow-hidden rounded-[22px] bg-white border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.05)] hover:border-slate-300 hover:shadow-[0_20px_40px_-10px_rgba(11,15,25,0.14)] hover:-translate-y-1.5 transition-all duration-300 ease-out motion-reduce:transition-none motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#169F94] focus-visible:ring-offset-2"
              >
                {/* Top Dark Brand Visual Stage */}
                <div
                  aria-hidden="true"
                  className="relative h-[248px] sm:h-[264px] w-full bg-[#0B0F19] overflow-hidden border-b border-slate-200/80"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 82% 16%, rgba(22, 159, 148, 0.22) 0%, rgba(22, 159, 148, 0.04) 48%, transparent 72%)',
                  }}
                >
                  <div
                    className="absolute inset-0 opacity-[0.16] pointer-events-none"
                    style={{
                      backgroundImage: 'radial-gradient(rgba(148, 163, 184, 0.45) 1px, transparent 1px)',
                      backgroundSize: '18px 18px',
                    }}
                    aria-hidden="true"
                  />
                  <div className="relative z-10 w-full h-full">
                    {renderCardGraphic(index)}
                  </div>
                </div>

                {/* Bottom Card Info */}
                <div
                  className="relative flex-1 flex flex-col justify-between p-6 overflow-hidden"
                  style={{
                    background:
                      'radial-gradient(circle at top right, rgba(22, 159, 148, 0.12) 0%, rgba(22, 159, 148, 0.03) 45%, transparent 72%), #FFFFFF',
                  }}
                >
                  {/* Background Shadow Number */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute bottom-2 right-4 z-0 font-heading text-[7.5rem] sm:text-[9rem] font-extrabold leading-[0.85] tracking-tighter text-[#0B0F19]/[0.09]"
                  >
                    {index + 1}
                  </span>

                  <div className="relative z-10">
                    {/* Eyebrow Tag */}
                    <div className="flex items-center gap-2 mb-2.5">
                      {isPartnerCard && (
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#169F94]/15 text-[#0F766E]" aria-hidden="true">
                          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                            />
                          </svg>
                        </span>
                      )}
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
            className="absolute top-0 bottom-0 rounded-full bg-[#169F94] transition-[left,width] duration-150 ease-out"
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
