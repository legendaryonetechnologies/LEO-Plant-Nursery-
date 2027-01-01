import { ArrowRight, Boxes, ClipboardList, Truck } from 'lucide-react';

interface BulkEnquirySectionProps {
  onStartBulkEnquiry: () => void;
}

const STEPS = [
  {
    icon: ClipboardList,
    step: '01',
    title: 'Share your plant & pot list',
    description:
      'Use the shortlist or describe the approximate categories, display labels, and size bands you need.',
  },
  {
    icon: Boxes,
    step: '02',
    title: 'Confirm illustrative batch fit',
    description:
      'On a live site, the nursery team reviews batch readiness across indoor greens, flowering rows, and planters.',
  },
  {
    icon: Truck,
    step: '03',
    title: 'Coordinate pickup or dispatch',
    description:
      'Once verified business details are added, pickup windows or local transport options can be arranged directly.',
  },
];

export function BulkEnquirySection({ onStartBulkEnquiry }: BulkEnquirySectionProps) {
  return (
    <section
      id="bulk"
      aria-labelledby="bulk-heading"
      className="bg-[#1A3124] py-16 text-[#F7F3EB] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E3A086]">
              Trade &amp; Bulk Enquiry
            </p>
            <h2
              id="bulk-heading"
              className="font-display mt-3 text-3xl font-medium leading-tight tracking-tight text-[#FAF8F3] sm:text-4xl"
            >
              Supply enquiries for landscapers &amp; bulk buyers
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#D8E2DB]">
              Built for apartment associations, landscape architects, hospitality spaces, and
              homeowners planning larger terrace or garden refreshes. This demo simulates the
              first enquiry step locally—no quote or order is transmitted.
            </p>
            <button
              type="button"
              onClick={onStartBulkEnquiry}
              className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#A8583B] px-6 py-3.5 text-sm font-semibold text-[#FAF8F3] transition-colors hover:bg-[#BE6647]"
            >
              <span>Start bulk enquiry preview</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:col-span-7">
            {STEPS.map(({ icon: Icon, step, title, description }) => (
              <div
                key={step}
                className="flex flex-col rounded-2xl border border-[#325140] bg-[#213B2C] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#2D4F3B] text-[#E8B19A]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-lg text-[#8FA897]">{step}</span>
                </div>
                <h3 className="font-display mt-5 text-xl font-medium text-[#FAF8F3]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C9D6CD]">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
