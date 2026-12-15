import React, { useRef, useState } from 'react';

export interface WorkImage {
  src: string;
  alt: string;
  variant: 'desktop' | 'mobile';
}

export interface WorkItem {
  id: string;
  company: string;
  domain: string;
  description: string;
  expectations: string[];
  images: WorkImage[];
}

interface RecentWorkProps {
  works?: WorkItem[];
}

const defaultWorks: WorkItem[] = [
  {
    id: 'liverightchiro',
    company: 'Live Right Chiropractic',
    domain: 'liverightchiro.com',
    description:
      'We partnered with Live Right Chiropractic to audit and rebuild their website from the ground up. Pairing a modern, mobile-first patient experience with AEO and local SEO architecture that makes scheduling an initial consultation effortless while improving their business visibility across AI and search engines.',
    expectations: [
      'Improved visibility across Google Search, Google Maps, and AI assistants like ChatGPT, Gemini & Siri',
      'Streamlined mobile-first booking flow driving more patient consultation inquiries',
      'Optimized custom site with 98/100 performance, 100/100 SEO, and 3/3 Agentic Browsing scores on Lighthouse',
    ],
    images: [
      {
        src: '/images/recent-work/live-right-chiro-desktop.webp',
        alt: 'Live Right Chiropractic desktop landing page hero section',
        variant: 'desktop',
      },
      {
        src: '/images/recent-work/live-right-chiro-about.webp',
        alt: 'Live Right Chiropractic About Dr. Calvin Smolich and ICPA certifications section',
        variant: 'desktop',
      },
      {
        src: '/images/recent-work/live-right-chiro-services.webp',
        alt: 'Live Right Chiropractic Conditions We Treat interactive services section',
        variant: 'desktop',
      },
      {
        src: '/images/recent-work/live-right-chiro-faq.webp',
        alt: 'Live Right Chiropractic Frequently Asked Questions section',
        variant: 'desktop',
      },
      {
        src: '/images/recent-work/live-right-chiro-location.webp',
        alt: 'Live Right Chiropractic Hours, Location, and interactive map section',
        variant: 'desktop',
      },
    ],
  },
];

interface WorkItemRowProps {
  work: WorkItem;
  reversed?: boolean;
}

const WorkItemRow: React.FC<WorkItemRowProps> = ({ work, reversed = false }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const totalSlides = work.images.length;
  const canPrev = activeSlide > 0;
  const canNext = activeSlide < totalSlides - 1;

  const goPrev = () => {
    if (canPrev) setActiveSlide((prev) => prev - 1);
  };

  const goNext = () => {
    if (canNext) setActiveSlide((prev) => prev + 1);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    touchStartX.current = null;
    if (delta > 40) {
      goNext();
    } else if (delta < -40) {
      goPrev();
    }
  };

  return (
    <div
      className={`flex flex-col ${
        reversed ? 'lg:flex-row-reverse' : 'lg:flex-row'
      } gap-8 md:gap-12 lg:gap-16 items-center`}
    >
      {/* Image Showcase Column (with image-only carousel controls) */}
      <div className="w-full lg:w-[58%]">
        <div
          className="relative w-full aspect-[16/11] rounded-2xl overflow-hidden bg-[#0B0F19] border border-slate-200/90 shadow-[0_18px_45px_-12px_rgba(11,15,25,0.18)]"
          role="region"
          aria-roledescription="carousel"
          aria-label={`${work.company} screenshots`}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex w-full h-full transition-transform duration-500 ease-out motion-reduce:transition-none"
            style={{ transform: `translateX(-${activeSlide * 100}%)` }}
          >
            {work.images.map((img, idx) => (
              <div
                key={img.src}
                aria-hidden={idx !== activeSlide}
                className="w-full h-full shrink-0 flex items-center justify-center relative overflow-hidden"
                style={
                  img.variant === 'mobile'
                    ? {
                        background:
                          'radial-gradient(circle at 50% 35%, rgba(22, 159, 148, 0.22) 0%, rgba(22, 159, 148, 0.05) 45%, #0B0F19 78%)',
                      }
                    : undefined
                }
              >
                {img.variant === 'desktop' ? (
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover object-top"
                    loading={idx === 0 ? 'eager' : 'lazy'}
                  />
                ) : (
                  <div className="h-full py-3.5 sm:py-5 px-4 flex items-center justify-center">
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="h-full w-auto max-w-full object-contain rounded-[24px] sm:rounded-[30px] border-[5px] sm:border-[6px] border-[#1A202C] ring-1 ring-white/15 shadow-[0_20px_40px_rgba(0,0,0,0.55)]"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Image Carousel Controls (Progress Bar + Prev / Next Arrows) */}
        {totalSlides > 1 && (
          <div className="mt-4 flex items-center justify-between gap-5">
            <p className="sr-only" aria-live="polite">
              {`Showing image ${activeSlide + 1} of ${totalSlides} for ${work.company}`}
            </p>
            <div
              className="flex-1 h-1 rounded-full bg-slate-200/90 relative overflow-hidden"
              aria-hidden="true"
            >
              <div
                className="absolute top-0 bottom-0 rounded-full bg-slate-500 transition-[left] duration-300 ease-out"
                style={{
                  width: `${100 / totalSlides}%`,
                  left: `${(activeSlide / totalSlides) * 100}%`,
                }}
              />
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={goPrev}
                disabled={!canPrev}
                aria-label={`Previous ${work.company} image`}
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#169F94] focus-visible:ring-offset-2 ${
                  canPrev
                    ? 'border-slate-300/90 bg-white/90 text-[#0B0F19] shadow-sm hover:border-[#169F94] hover:bg-[#169F94] hover:text-white hover:scale-105 active:scale-95 cursor-pointer'
                    : 'border-slate-200 bg-white/60 text-slate-400 opacity-50 cursor-not-allowed'
                }`}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={!canNext}
                aria-label={`Next ${work.company} image`}
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#169F94] focus-visible:ring-offset-2 ${
                  canNext
                    ? 'border-slate-300/90 bg-white/90 text-[#0B0F19] shadow-sm hover:border-[#169F94] hover:bg-[#169F94] hover:text-white hover:scale-105 active:scale-95 cursor-pointer'
                    : 'border-slate-200 bg-white/60 text-slate-400 opacity-50 cursor-not-allowed'
                }`}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Text Content Column (No eyebrow pills, no category tags) */}
      <div className="w-full lg:w-[42%] flex flex-col justify-center">
        <h3 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold text-[#0B0F19] tracking-tight leading-[1.1] mb-4 sm:mb-5">
          {work.company}
        </h3>

        <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-7">
          {work.description}
        </p>

        {/* Key Expectations */}
        <div className="mb-8">
          <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500 border-b border-slate-200/90 pb-2.5 mb-4">
            Key Expectations
          </h4>
          <ul className="space-y-3.5">
            {work.expectations.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-slate-700 text-sm sm:text-base leading-relaxed"
              >
                <svg
                  className="w-5 h-5 text-[#169F94] shrink-0 mt-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* View Live Site CTA */}
        <a
          href={`https://${work.domain}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 w-fit self-center lg:self-start px-7 py-3.5 rounded-full bg-black hover:bg-slate-900 text-white font-bold text-xs uppercase tracking-[0.14em] shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#169F94] focus-visible:ring-offset-2"
        >
          <span>View Live Site</span>
          <svg
            className="w-4 h-4 text-white/80 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2.2"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7V16" />
          </svg>
        </a>
      </div>
    </div>
  );
};

const RecentWork: React.FC<RecentWorkProps> = ({ works = defaultWorks }) => {
  return (
    <section
      id="recent-work"
      className="scroll-mt-20 sm:scroll-mt-24 py-20 md:py-28 section-divider-b relative overflow-hidden"
    >
      {/* Forward Interior Gradient (constrained inside page frame rails; outer margins stay white) */}
      <div
        className="page-frame-rails pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
      >
        <div
          className="page-frame-rails__inner mx-auto h-full w-full"
          style={{
            background: 'linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 18%, #F2F5F8 45%, #E3E9EF 70%, #E3E9EF 100%)',
          }}
        />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header matching site design system */}
        <div className="text-center mb-14 sm:mb-20 max-w-3xl mx-auto">
          <h2
            className="text-[2rem] xs:text-[2.25rem] sm:text-4xl md:text-5xl font-black text-[#0B0F19] tracking-[-0.03em] leading-[1.12] sm:leading-[1.08]"
            style={{
              fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
              fontWeight: 800,
              letterSpacing: '-0.03em',
            }}
          >
            <span className="block">Built for discovery,</span>
            <span className="block sm:whitespace-nowrap">Designed for conversion</span>
          </h2>
        </div>

        {/* Work Items List */}
        <div className="flex flex-col gap-16 md:gap-28">
          {works.map((work, index) => (
            <WorkItemRow key={work.id} work={work} reversed={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentWork;
