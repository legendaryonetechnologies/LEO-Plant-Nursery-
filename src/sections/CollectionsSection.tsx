import { useMemo, useState } from 'react';
import { Bookmark, Check, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { catalogueItems } from '../data/catalogue';
import type { AvailabilityLabel, DisplayLabel, PlantSize } from '../types';

interface CollectionsSectionProps {
  shortlistIds: string[];
  onToggleShortlist: (id: string) => void;
  onJumpToEnquiry: () => void;
}

const DISPLAY_FILTERS: Array<'All' | DisplayLabel> = [
  'All',
  'Indoor',
  'Outdoor',
  'Flowering',
  'Pots & Planters',
];
const SIZE_FILTERS: Array<'All' | PlantSize> = ['All', 'Compact', 'Medium', 'Tall'];
const AVAILABILITY_FILTERS: Array<'All' | AvailabilityLabel> = [
  'All',
  'In Nursery',
  'Seasonal Batch',
  'On Request',
];

function availabilityBadgeClass(status: AvailabilityLabel): string {
  switch (status) {
    case 'In Nursery':
      return 'bg-[#E3ECE5] text-[#1A3124] border-[#C5D8C9]';
    case 'Seasonal Batch':
      return 'bg-[#F5E8E2] text-[#8C462D] border-[#E6C9BC]';
    case 'On Request':
      return 'bg-[#EFE9DC] text-[#4E5650] border-[#D4CCB9]';
  }
}

export function CollectionsSection({
  shortlistIds,
  onToggleShortlist,
  onJumpToEnquiry,
}: CollectionsSectionProps) {
  const [selectedDisplay, setSelectedDisplay] = useState<'All' | DisplayLabel>('All');
  const [selectedSize, setSelectedSize] = useState<'All' | PlantSize>('All');
  const [selectedAvailability, setSelectedAvailability] = useState<'All' | AvailabilityLabel>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return catalogueItems.filter((item) => {
      if (selectedDisplay !== 'All' && item.displayLabel !== selectedDisplay) return false;
      if (selectedSize !== 'All' && item.size !== selectedSize) return false;
      if (selectedAvailability !== 'All' && item.availability !== selectedAvailability) return false;
      if (q) {
        const haystack = `${item.name} ${item.botanicalNote} ${item.description} ${item.potSuggestion}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [selectedDisplay, selectedSize, selectedAvailability, searchQuery]);

  const hasActiveFilters =
    selectedDisplay !== 'All' ||
    selectedSize !== 'All' ||
    selectedAvailability !== 'All' ||
    searchQuery.trim().length > 0;

  const resetFilters = () => {
    setSelectedDisplay('All');
    setSelectedSize('All');
    setSelectedAvailability('All');
    setSearchQuery('');
  };

  return (
    <section
      id="collections"
      aria-labelledby="collections-heading"
      className="bg-[#FAF8F3] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#DAD3C5] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A8583B]">
              Illustrative Catalogue
            </p>
            <h2
              id="collections-heading"
              className="font-display mt-2 text-3xl font-medium tracking-tight text-[#1A3124] sm:text-4xl"
            >
              Browse nursery collections
            </h2>
            <p className="mt-3 text-base text-[#566159]">
              Filter by indoor or outdoor display label, plant size, and sample availability.
              Shortlist items to carry into a local enquiry preview—no cart or online checkout.
            </p>
          </div>

          {/* Shortlist status callout */}
          <div className="flex items-center gap-3 self-start rounded-full border border-[#DAD3C5] bg-[#F7F3EB] px-4 py-2 lg:self-auto">
            <Bookmark className="h-4 w-4 text-[#A8583B]" aria-hidden="true" />
            <span className="text-sm font-medium text-[#1A3124]">
              {shortlistIds.length} shortlisted
            </span>
            {shortlistIds.length > 0 && (
              <button
                type="button"
                onClick={onJumpToEnquiry}
                className="cursor-pointer rounded-full bg-[#1A3124] px-3 py-1 text-xs font-semibold text-[#F7F3EB] transition-colors hover:bg-[#264533]"
              >
                Use in enquiry
              </button>
            )}
          </div>
        </div>

        {/* Filter Controls */}
        <div
          className="mt-8 rounded-2xl border border-[#DAD3C5] bg-[#F7F3EB] p-4 sm:p-5"
          aria-label="Filter nursery catalogue"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Display label pills */}
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by display label">
              <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#566159]">
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                Display:
              </span>
              {DISPLAY_FILTERS.map((label) => {
                const active = selectedDisplay === label;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setSelectedDisplay(label)}
                    aria-pressed={active}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                      active
                        ? 'bg-[#1A3124] text-[#F7F3EB]'
                        : 'border border-[#DAD3C5] bg-[#FAF8F3] text-[#2F3A32] hover:bg-[#EFE9DC]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Search input */}
            <div className="relative w-full lg:w-64">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B766E]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search plants or pots..."
                aria-label="Search nursery catalogue"
                className="w-full rounded-full border border-[#DAD3C5] bg-[#FAF8F3] py-2 pl-9 pr-4 text-sm text-[#222D26] placeholder:text-[#6E7870] focus:border-[#1A3124]"
              />
            </div>
          </div>

          {/* Secondary row: Size, Availability & Reset */}
          <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[#DAD3C5]/70 pt-4">
            <label className="flex items-center gap-2 text-xs font-medium text-[#566159]">
              <span>Size</span>
              <select
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value as 'All' | PlantSize)}
                className="rounded-lg border border-[#DAD3C5] bg-[#FAF8F3] px-3 py-1.5 text-sm font-medium text-[#1A3124]"
              >
                {SIZE_FILTERS.map((s) => (
                  <option key={s} value={s}>
                    {s === 'All' ? 'All sizes' : s}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-center gap-2 text-xs font-medium text-[#566159]">
              <span>Availability</span>
              <select
                value={selectedAvailability}
                onChange={(e) =>
                  setSelectedAvailability(e.target.value as 'All' | AvailabilityLabel)
                }
                className="rounded-lg border border-[#DAD3C5] bg-[#FAF8F3] px-3 py-1.5 text-sm font-medium text-[#1A3124]"
              >
                {AVAILABILITY_FILTERS.map((a) => (
                  <option key={a} value={a}>
                    {a === 'All' ? 'All labels' : a}
                  </option>
                ))}
              </select>
            </label>

            <span className="ml-auto text-xs font-medium text-[#566159]">
              Showing {filteredItems.length} of {catalogueItems.length} demo entries
            </span>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#A8583B]/40 px-3 py-1 text-xs font-semibold text-[#8C462D] hover:bg-[#F1E3DC]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Catalogue Grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-[#DAD3C5] bg-[#F7F3EB] px-6 py-16 text-center">
            <p className="font-display text-2xl font-medium text-[#1A3124]">
              No matching entries in this view
            </p>
            <p className="mt-2 text-sm text-[#566159]">
              Try clearing a filter or broadening your search term to explore the full demo catalogue.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1A3124] px-5 py-2.5 text-sm font-semibold text-[#F7F3EB] hover:bg-[#264533]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Show all items
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => {
              const isShortlisted = shortlistIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#DAD3C5] bg-[#F7F3EB] transition-shadow hover:shadow-md"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFE9DC]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      width={640}
                      height={800}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span
                      className={`absolute left-3.5 top-3.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${availabilityBadgeClass(
                        item.availability
                      )}`}
                    >
                      {item.availability}
                    </span>
                    <span className="absolute right-3.5 top-3.5 rounded-full bg-[#FAF8F3]/92 px-2.5 py-1 text-[11px] font-semibold text-[#1A3124]">
                      {item.displayLabel}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-xl font-medium text-[#1A3124]">
                          {item.name}
                        </h3>
                        <p className="text-xs text-[#6B766E]">{item.botanicalNote}</p>
                      </div>
                      <span className="shrink-0 text-sm font-semibold text-[#8C462D]">
                        {item.illustrativeRate}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#465249]">
                      {item.description}
                    </p>

                    <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-[#DAD3C5]/80 pt-3.5 text-xs">
                      <div>
                        <dt className="text-[#6B766E]">Size label</dt>
                        <dd className="mt-0.5 font-semibold text-[#1A3124]">
                          {item.size} ({item.heightRange})
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#6B766E]">Suggested pot</dt>
                        <dd className="mt-0.5 font-semibold text-[#1A3124]">
                          {item.potSuggestion}
                        </dd>
                      </div>
                    </dl>

                    <button
                      type="button"
                      onClick={() => onToggleShortlist(item.id)}
                      aria-pressed={isShortlisted}
                      className={`mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
                        isShortlisted
                          ? 'bg-[#A8583B] text-[#FAF8F3] hover:bg-[#8C462D]'
                          : 'border border-[#1A3124]/25 bg-[#FAF8F3] text-[#1A3124] hover:bg-[#1A3124] hover:text-[#F7F3EB]'
                      }`}
                    >
                      {isShortlisted ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>Shortlisted for enquiry</span>
                        </>
                      ) : (
                        <>
                          <Bookmark className="h-4 w-4" aria-hidden="true" />
                          <span>Add to shortlist</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <p className="mt-6 text-xs text-[#6B766E]">
          Note: All prices, sizes, and availability labels shown above are illustrative fictional
          demo data. No plant care guarantees or live inventory claims are made.
        </p>
      </div>
    </section>
  );
}
