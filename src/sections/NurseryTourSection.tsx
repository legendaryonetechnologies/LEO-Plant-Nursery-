import { useState } from 'react';
import { Expand } from 'lucide-react';
import { LightboxModal } from '../components/LightboxModal';
import { siteConfig } from '../config/siteConfig';
import { tourPhotos } from '../data/catalogue';

export function NurseryTourSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section
      id="tour"
      aria-labelledby="tour-heading"
      className="border-t border-[#DAD3C5]/80 bg-[#EFE9DC] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A8583B]">
              Nursery Tour · {siteConfig.tamilSubtitle}
            </p>
            <h2
              id="tour-heading"
              className="font-display mt-2 text-3xl font-medium tracking-tight text-[#1A3124] sm:text-4xl"
            >
              Inside the growing zones
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#566159]">
            Select any illustrated scene below to inspect the layout closer. Replace these artwork
            assets with verified nursery photography before launching live.
          </p>
        </div>

        {/* Asymmetric editorial gallery */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Featured large zone */}
          <button
            type="button"
            onClick={() => setActiveIndex(0)}
            className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#DAD3C5] bg-[#FAF8F3] text-left transition-shadow hover:shadow-lg lg:col-span-7"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E5DEC9]">
              <img
                src={tourPhotos[0].image}
                alt={tourPhotos[0].imageAlt}
                width={900}
                height={675}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#1A3124]/85 px-3 py-1.5 text-xs font-medium text-[#F7F3EB]">
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                View
              </span>
            </div>
            <div className="p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A8583B]">
                {tourPhotos[0].tag}
              </p>
              <h3 className="font-display mt-1 text-2xl font-medium text-[#1A3124]">
                {tourPhotos[0].title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#566159]">
                {tourPhotos[0].caption}
              </p>
            </div>
          </button>

          {/* Stacked right zones */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {tourPhotos.slice(1).map((photo, offset) => {
              const index = offset + 1;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="group flex flex-1 cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#DAD3C5] bg-[#FAF8F3] text-left transition-shadow hover:shadow-lg sm:flex-row lg:flex-col"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E5DEC9] sm:w-48 sm:shrink-0 lg:w-full lg:aspect-[16/9]">
                    <img
                      src={photo.image}
                      alt={photo.imageAlt}
                      width={900}
                      height={675}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-center p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A8583B]">
                      {photo.tag}
                    </p>
                    <h3 className="font-display mt-1 text-xl font-medium text-[#1A3124]">
                      {photo.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#566159]">
                      {photo.caption}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <LightboxModal
        photos={tourPhotos}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onSelectIndex={(idx) => setActiveIndex(idx)}
      />
    </section>
  );
}
