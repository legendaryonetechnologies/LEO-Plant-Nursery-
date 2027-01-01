import { Clock, Info, Mail, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function VisitInfoSection() {
  const { visitPlaceholders } = siteConfig;

  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="border-b border-[#DAD3C5]/80 bg-[#EFE9DC] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A8583B]">
            Customer Visit Information
          </p>
          <h2
            id="visit-heading"
            className="font-display mt-2 text-3xl font-medium tracking-tight text-[#1A3124] sm:text-4xl"
          >
            Editable location &amp; contact placeholders
          </h2>
          <p className="mt-3 text-base text-[#566159]">
            No real business address, phone number, email, or operating hours are published in
            this demo. Direct call, WhatsApp, and email links remain intentionally disabled until
            verified details are configured.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#DAD3C5] bg-[#FAF8F3] p-6">
            <MapPin className="h-5 w-5 text-[#A8583B]" aria-hidden="true" />
            <h3 className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#6B766E]">
              {visitPlaceholders.locationLabel}
            </h3>
            <p className="mt-2 text-sm font-medium leading-relaxed text-[#1A3124]">
              {visitPlaceholders.locationValue}
            </p>
          </div>

          <div className="rounded-2xl border border-[#DAD3C5] bg-[#FAF8F3] p-6">
            <Clock className="h-5 w-5 text-[#A8583B]" aria-hidden="true" />
            <h3 className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#6B766E]">
              {visitPlaceholders.hoursLabel}
            </h3>
            <p className="mt-2 text-sm font-medium leading-relaxed text-[#1A3124]">
              {visitPlaceholders.hoursValue}
            </p>
          </div>

          <div className="rounded-2xl border border-[#DAD3C5] bg-[#FAF8F3] p-6">
            <Phone className="h-5 w-5 text-[#A8583B]" aria-hidden="true" />
            <h3 className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#6B766E]">
              {visitPlaceholders.phoneLabel}
            </h3>
            <p className="mt-2 text-sm font-medium leading-relaxed text-[#1A3124]">
              {visitPlaceholders.phoneValue}
            </p>
            <span className="mt-3 inline-block rounded-full bg-[#EFE9DC] px-2.5 py-1 text-[11px] font-medium text-[#566159]">
              Call / WhatsApp disabled in demo
            </span>
          </div>

          <div className="rounded-2xl border border-[#DAD3C5] bg-[#FAF8F3] p-6">
            <Mail className="h-5 w-5 text-[#A8583B]" aria-hidden="true" />
            <h3 className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#6B766E]">
              {visitPlaceholders.emailLabel}
            </h3>
            <p className="mt-2 text-sm font-medium leading-relaxed text-[#1A3124]">
              {visitPlaceholders.emailValue}
            </p>
            <span className="mt-3 inline-block rounded-full bg-[#EFE9DC] px-2.5 py-1 text-[11px] font-medium text-[#566159]">
              Mailto disabled in demo
            </span>
          </div>
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#DAD3C5] bg-[#F7F3EB] px-4 py-3.5 text-sm text-[#465249]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A8583B]" aria-hidden="true" />
          <p>{visitPlaceholders.directionsNote}</p>
        </div>
      </div>
    </section>
  );
}
