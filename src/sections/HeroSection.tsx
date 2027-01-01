import { ArrowDownRight, Leaf } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[#DAD3C5]/80 bg-[#F7F3EB]"
    >
      {/* Decorative botanical foliage cutout accent (ignored by assistive tech) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        className="pointer-events-none absolute -left-10 bottom-6 h-52 w-52 text-[#1A3124]/[0.045] sm:h-64 sm:w-64"
        fill="currentColor"
      >
        <path d="M22 198 C35 110 92 42 196 20 C175 115 118 175 22 198 Z" />
        <path d="M60 205 C110 155 155 115 210 96 C195 162 140 200 60 205 Z" opacity="0.6" />
      </svg>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
        {/* Left Editorial Column */}
        <div className="relative z-10 lg:col-span-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#DAD3C5] bg-[#FAF8F3] px-3.5 py-1.5 text-xs font-medium text-[#566159]">
            <Leaf className="h-3.5 w-3.5 text-[#A8583B]" aria-hidden="true" />
            <span>{siteConfig.demoNotice}</span>
          </p>

          <h1
            id="hero-heading"
            className="font-display mt-6 text-4xl font-medium leading-[1.08] tracking-tight text-[#1A3124] sm:text-5xl lg:text-[3.5rem]"
          >
            Bring a little more green into your world.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#465249] sm:text-lg">
            A calm, well-organised commercial plant nursery and garden supplies showcase for
            home gardeners, landscapers, and bulk plant buyers. Browse illustrative indoor and
            outdoor plants, flowering varieties, clay planters, and local enquiry options.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#collections"
              className="inline-flex items-center gap-2 rounded-full bg-[#1A3124] px-6 py-3.5 text-sm font-semibold text-[#F7F3EB] shadow-sm transition-colors hover:bg-[#264533]"
            >
              <span>Explore the nursery</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#tour"
              className="inline-flex items-center gap-2 rounded-full border border-[#1A3124]/25 bg-transparent px-6 py-3.5 text-sm font-semibold text-[#1A3124] transition-colors hover:bg-[#EFE9DC]"
            >
              <span>Walk the greenhouse</span>
            </a>
          </div>

          {/* Compact offering strip */}
          <dl className="mt-12 grid max-w-xl grid-cols-2 gap-x-6 gap-y-4 border-t border-[#DAD3C5] pt-6 sm:grid-cols-4">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A8583B]">
                Foliage
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#1A3124]">Indoor &amp; Outdoor</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A8583B]">
                Blooms
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#1A3124]">Flowering Beds</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A8583B]">
                Vessels
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#1A3124]">Clay &amp; Stoneware</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A8583B]">
                Trade
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#1A3124]">Bulk Enquiries</dd>
            </div>
          </dl>
        </div>

        {/* Right Arched Greenhouse Frame */}
        <div className="relative lg:col-span-6">
          <div className="arch-frame mx-auto max-w-xl overflow-hidden border border-[#DAD3C5] bg-[#EFE9DC] p-2.5 shadow-lg">
            <img
              src={siteConfig.heroImage.src}
              alt={siteConfig.heroImage.alt}
              width={1200}
              height={900}
              className="arch-frame aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="mt-3 flex items-center justify-between px-2 text-xs text-[#566159] lg:mx-auto lg:max-w-xl">
            <span>Illustrative nursery greenhouse artwork</span>
            <span className="font-medium text-[#1A3124]">{siteConfig.tamilSubtitle}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
