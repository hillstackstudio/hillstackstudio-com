import React from 'react';
import AiMarquee from './AiMarquee';
import AiChatRankHero from './AiChatRankHero';

interface HeroProps {
  companyName?: string;
  tagline?: string;
  aboutText?: string;
  primaryCallToAction?: string;
  regionalKeywords?: string[];
}

const Hero: React.FC<HeroProps> = ({
  companyName: _companyName = "Hill Stack Studio",
  tagline: _tagline = "Locally rooted. AI Optimized.",
  aboutText = "We pair our local search audit with custom website redesign so searches in your service areas can lead customers straight to you.",
  primaryCallToAction = "Audit Your Website",
  regionalKeywords: _regionalKeywords = ["Seattle", "Bellevue", "Tacoma", "King County", "Pierce County", "Pacific Northwest"]
}) => {
  return (
    <section className="relative overflow-hidden -mt-20 pt-28 pb-16 sm:pt-36 md:pt-44 md:pb-20 section-divider-b">
      {/* Hero Interior Gradient (constrained inside page frame rails; outer margins stay white) */}
      <div
        className="page-frame-rails pointer-events-none absolute inset-0 -z-0"
        aria-hidden="true"
      >
        <div
          className="page-frame-rails__inner mx-auto h-full w-full"
          style={{
            background: 'linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 18%, #F2F5F8 45%, #E3E9EF 70%, #E3E9EF 100%)',
          }}
        />
      </div>
      {/* Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        {/* Main Headline */}
        <h1 
          className="hero-landing-headline font-fraunces text-[clamp(2rem,5vw,3.5rem)] font-bold text-[#0B0F19] tracking-[-0.03em] max-w-6xl mx-auto leading-[1.1] mb-6 sm:mb-8"
          style={{ 
            fontFamily: "'Fraunces', Georgia, serif",
            fontWeight: 700
          }}
        >
          Help Local Customers <br />
          Find Your Business{' '}
          <span className="hand-drawn-wrapper">
            <span className="hand-drawn-text">Instantly</span>
            {/* Hand-drawn organic angled underline */}
            <svg 
              className="hand-drawn-underline" 
              viewBox="0 0 280 24" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                {/* SVG Filter creating natural crayon / chalk rough edge and grain texture */}
                <filter id="crayon-roughness" x="-10%" y="-40%" width="120%" height="180%" filterUnits="objectBoundingBox">
                  <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="4" result="noise" />
                  <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.4" xChannelSelector="R" yChannelSelector="G" result="displaced" />
                  <feMerge>
                    <feMergeNode in="displaced" />
                  </feMerge>
                </filter>
              </defs>

              {/* Primary expressive hand-drawn stroke with a natural hand-drawn slight angle */}
              <path 
                className="hand-drawn-path"
                d="M 6,17 C 52,19 118,13 182,10 C 218,8.5 254,9 275,13"
                stroke="#FBF719" 
                strokeWidth="7" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                filter="url(#crayon-roughness)"
                opacity="0.95"
              />

              {/* Secondary overlapping hand pressure accent */}
              <path 
                className="hand-drawn-path"
                d="M 16,16 C 68,17.5 132,13 192,10.5 C 224,9.2 250,9.8 268,12"
                stroke="#FBF719" 
                strokeWidth="4" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                filter="url(#crayon-roughness)"
                opacity="0.85"
              />
            </svg>
          </span>
        </h1>

        {/* Subtitle Paragraph */}
        <p className="text-base sm:text-lg md:text-xl font-normal leading-[1.5] tracking-[-0.01em] text-slate-700 max-w-2xl mx-auto mb-8 sm:mb-10">
          {aboutText}
        </p>

        {/* Action Buttons: Audit on left, Learn More on right */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-10 sm:mb-12 md:mb-14">
          <a
            href="#contact"
            className="inline-flex items-center justify-center whitespace-nowrap font-sans text-base font-semibold leading-[1.25] tracking-[-0.01em] text-white bg-[#111111] hover:bg-[#262626] border-0 px-5 py-3 rounded-full shadow-[0_1px_2px_rgba(0,0,0,0.08)] transition-all duration-200 active:scale-[0.98]"
          >
            <span>{primaryCallToAction}</span>
          </a>
          <a
            href="/about"
            className="inline-flex items-center justify-center whitespace-nowrap font-sans text-base font-semibold leading-[1.25] tracking-[-0.01em] text-[#111111] bg-transparent hover:bg-black/5 border border-[#111111]/25 px-5 py-3 rounded-full shadow-none transition-all duration-200 active:scale-[0.98]"
          >
            Learn More
          </a>
        </div>

        {/* AI Chat Search Ranking Visual (below header & text, above AI marquee) */}
        <div className="mb-12 sm:mb-14 md:mb-16 text-left">
          <AiChatRankHero />
        </div>

        {/* AI Search Brand Infinite Scrolling Marquee */}
        <AiMarquee />
      </div>
    </section>
  );
};

export default Hero;