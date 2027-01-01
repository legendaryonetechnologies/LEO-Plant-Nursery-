import { siteConfig } from '../config/siteConfig';

export function Footer() {
  return (
    <footer className="bg-[#12231A] text-[#D8E2DB]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-[#253E30] pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-[#070908] p-1 ring-1 ring-white/15">
                <img
                  src={siteConfig.creator.logoSrc}
                  alt={siteConfig.creator.logoAlt}
                  width={36}
                  height={36}
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <p className="font-display text-xl font-medium text-[#FAF8F3]">
                  {siteConfig.businessName}
                </p>
                <p className="text-xs text-[#A5B6AB]">{siteConfig.tagline}</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#A5B6AB]">
              {siteConfig.demoNotice} All catalogue entries, rates, availability labels, and visit
              placeholders are illustrative fictional data for demonstration purposes only.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E3A086]">
              Explore Sections
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#CBD6CF] transition-colors hover:text-[#FAF8F3]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#enquiry"
                  className="text-[#CBD6CF] transition-colors hover:text-[#FAF8F3]"
                >
                  Enquiry Preview
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E3A086]">
              Privacy Notice
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#A5B6AB]">
              This static demo stores shortlist selections and enquiry previews strictly in your
              local browser session. No backend database, analytics tracking, or external form
              submission is active.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 text-xs text-[#A5B6AB] sm:flex-row sm:items-center">
          <a
            href={siteConfig.creator.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 text-[#D8E2DB] transition-colors hover:text-[#FAF8F3]"
          >
            <img
              src={siteConfig.creator.logoSrc}
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
              className="h-5 w-5 rounded object-contain bg-[#070908] p-0.5"
            />
            <span>{siteConfig.creator.creditLine}</span>
          </a>
          <p>Static demo build · Website #065</p>
        </div>
      </div>
    </footer>
  );
}
