import { ArrowRight, Ruler } from 'lucide-react';
import { sizingGuideRows } from '../data/catalogue';

interface SizingSectionProps {
  onSelectSizingEnquiry: (sizeLabel: string) => void;
}

export function SizingSection({ onSelectSizingEnquiry }: SizingSectionProps) {
  return (
    <section
      id="sizing"
      aria-labelledby="sizing-heading"
      className="border-t border-[#DAD3C5]/80 bg-[#FAF8F3] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A8583B]">
            Plant Size &amp; Pot Choices
          </p>
          <h2
            id="sizing-heading"
            className="font-display mt-2 text-3xl font-medium tracking-tight text-[#1A3124] sm:text-4xl"
          >
            Pairing heights with the right planter
          </h2>
          <p className="mt-3 text-base text-[#566159]">
            A practical illustrative reference connecting nursery size labels to common pot
            diameters and vessel materials.
          </p>
        </div>

        {/* Comparative sizing cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {sizingGuideRows.map((row, idx) => (
            <div
              key={row.id}
              className="flex flex-col rounded-2xl border border-[#DAD3C5] bg-[#F7F3EB] p-6"
            >
              {/* Proportional visual silhouette */}
              <div className="flex h-28 items-end justify-center rounded-xl bg-[#EFE9DC] p-4">
                <div className="flex flex-col items-center">
                  <div
                    className={`rounded-t-full bg-[#2B523B] ${
                      idx === 0
                        ? 'h-9 w-11'
                        : idx === 1
                        ? 'h-14 w-14'
                        : 'h-20 w-16'
                    }`}
                  />
                  <div
                    className={`mt-0.5 rounded-b-md bg-[#A8583B] ${
                      idx === 0
                        ? 'h-4 w-7'
                        : idx === 1
                        ? 'h-5 w-9'
                        : 'h-6 w-11'
                    }`}
                  />
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <h3 className="font-display text-2xl font-medium text-[#1A3124]">
                  {row.sizeLabel}
                </h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E3ECE5] px-2.5 py-1 text-xs font-semibold text-[#1A3124]">
                  <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                  {row.plantHeight}
                </span>
              </div>

              <dl className="mt-4 space-y-3 border-t border-[#DAD3C5]/80 pt-4 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6B766E]">
                    Illustrative Pot Diameter
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#1A3124]">{row.potDiameter}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6B766E]">
                    Typical Placement
                  </dt>
                  <dd className="mt-0.5 text-[#465249]">{row.typicalUse}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6B766E]">
                    Planter Pairings
                  </dt>
                  <dd className="mt-1.5 flex flex-wrap gap-1.5">
                    {row.planterPairings.map((pairing) => (
                      <span
                        key={pairing}
                        className="rounded-md border border-[#DAD3C5] bg-[#FAF8F3] px-2 py-0.5 text-xs text-[#37453B]"
                      >
                        {pairing}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => onSelectSizingEnquiry(row.sizeLabel)}
                className="mt-6 inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#8C462D] hover:text-[#1A3124]"
              >
                <span>Ask about {row.sizeLabel.toLowerCase()} stock</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
