import { useEffect, useState } from 'react';
import { Bookmark, Check, Copy, RotateCcw, ShieldCheck, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { catalogueItems } from '../data/catalogue';
import type { ContactMethod, EnquiryFormState, SubmittedEnquiryPreview } from '../types';

interface EnquirySectionProps {
  shortlistIds: string[];
  onRemoveShortlist: (id: string) => void;
  onClearShortlist: () => void;
  presetInterest: string | null;
  presetSize: string | null;
  onClearPresets: () => void;
}

const CONTACT_METHODS: ContactMethod[] = ['Phone', 'Email', 'WhatsApp', 'In-person visit'];

const INITIAL_FORM: EnquiryFormState = {
  name: '',
  contactMethod: 'Phone',
  contactDetail: '',
  serviceInterest: siteConfig.serviceInterests[0],
  preferredSize: siteConfig.sizeOptions[0],
  notes: '',
};

export function EnquirySection({
  shortlistIds,
  onRemoveShortlist,
  onClearShortlist,
  presetInterest,
  presetSize,
  onClearPresets,
}: EnquirySectionProps) {
  const [form, setForm] = useState<EnquiryFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryFormState, string>>>({});
  const [preview, setPreview] = useState<SubmittedEnquiryPreview | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!presetInterest && !presetSize) return;
    setForm((prev) => ({
      ...prev,
      ...(presetInterest ? { serviceInterest: presetInterest } : {}),
      ...(presetSize ? { preferredSize: presetSize } : {}),
    }));
    onClearPresets();
  }, [presetInterest, presetSize, onClearPresets]);

  const shortlistedItems = catalogueItems.filter((item) => shortlistIds.includes(item.id));

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof EnquiryFormState, string>> = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter a name or alias (at least 2 characters).';
    }
    if (form.contactMethod === 'Email') {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contactDetail.trim());
      if (!emailOk) {
        nextErrors.contactDetail = 'Please enter a valid placeholder email format.';
      }
    } else if (form.contactMethod !== 'In-person visit') {
      if (form.contactDetail.trim().length < 6) {
        nextErrors.contactDetail = 'Please enter a placeholder phone/contact reference.';
      }
    }
    if (form.notes.length > 500) {
      nextErrors.notes = 'Please keep notes under 500 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setPreview({
      ...form,
      name: form.name.trim(),
      contactDetail: form.contactDetail.trim() || 'In-person nursery visit',
      notes: form.notes.trim(),
      shortlistedNames: shortlistedItems.map((i) => `${i.name} (${i.size})`),
      createdAt: new Date().toLocaleString(),
    });
    setCopied(false);
  };

  const buildSummaryText = (p: SubmittedEnquiryPreview): string => {
    const lines = [
      `LEO Plant Nursery — Local Enquiry Preview (Demo only)`,
      `Name/Alias: ${p.name}`,
      `Preferred Contact: ${p.contactMethod} (${p.contactDetail})`,
      `Service Interest: ${p.serviceInterest}`,
      `Preferred Size: ${p.preferredSize}`,
      `Shortlisted Items: ${p.shortlistedNames.length ? p.shortlistedNames.join(', ') : 'None selected'}`,
      `Notes: ${p.notes || 'None'}`,
      `Generated locally: ${p.createdAt} — No enquiry has been sent.`,
    ];
    return lines.join('\n');
  };

  const handleCopy = async () => {
    if (!preview) return;
    try {
      await navigator.clipboard.writeText(buildSummaryText(preview));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setPreview(null);
    setCopied(false);
  };

  return (
    <section
      id="enquiry"
      aria-labelledby="enquiry-heading"
      className="border-t border-[#DAD3C5]/80 bg-[#EFE9DC] py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left context & shortlist panel */}
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A8583B]">
            Local Enquiry Preview
          </p>
          <h2
            id="enquiry-heading"
            className="font-display mt-2 text-3xl font-medium tracking-tight text-[#1A3124] sm:text-4xl"
          >
            Compose a nursery enquiry
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#566159]">
            Test the enquiry flow locally. No network request is made and no personal data leaves
            your browser. Please use fictional or placeholder contact details.
          </p>

          {/* Attached Shortlist */}
          <div className="mt-8 rounded-2xl border border-[#DAD3C5] bg-[#FAF8F3] p-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#1A3124]">
                <Bookmark className="h-4 w-4 text-[#A8583B]" aria-hidden="true" />
                Attached shortlist ({shortlistedItems.length})
              </span>
              {shortlistedItems.length > 0 && (
                <button
                  type="button"
                  onClick={onClearShortlist}
                  className="cursor-pointer text-xs font-medium text-[#8C462D] hover:underline"
                >
                  Clear all
                </button>
              )}
            </div>

            {shortlistedItems.length === 0 ? (
              <p className="mt-3 text-sm text-[#6B766E]">
                No items shortlisted yet. You can still preview a general enquiry, or{' '}
                <a href="#collections" className="font-medium text-[#1A3124] underline">
                  browse collections
                </a>{' '}
                to add plants or pots.
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {shortlistedItems.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between rounded-lg border border-[#DAD3C5]/80 bg-[#F7F3EB] px-3 py-2 text-sm"
                  >
                    <div>
                      <span className="font-medium text-[#1A3124]">{item.name}</span>
                      <span className="ml-2 text-xs text-[#6B766E]">
                        {item.displayLabel} · {item.size}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveShortlist(item.id)}
                      aria-label={`Remove ${item.name} from shortlist`}
                      className="cursor-pointer rounded-full p-1 text-[#6B766E] hover:bg-[#EFE9DC] hover:text-[#1A3124]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-5 flex items-start gap-2.5 text-xs leading-relaxed text-[#566159]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1A3124]" aria-hidden="true" />
            <span>
              Privacy note: This form performs client-side validation only. It does not send
              emails, SMS, or WhatsApp messages, and does not collect financial or identity records.
            </span>
          </div>
        </div>

        {/* Right Form / Local Preview */}
        <div className="lg:col-span-7">
          {preview ? (
            <div
              className="rounded-2xl border border-[#1A3124]/25 bg-[#FAF8F3] p-6 shadow-sm sm:p-8"
              role="status"
              aria-live="polite"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DAD3C5] pb-4">
                <div>
                  <span className="inline-block rounded-full bg-[#F5E8E2] px-3 py-1 text-xs font-semibold text-[#8C462D]">
                    Demo only — no enquiry has been sent.
                  </span>
                  <h3 className="font-display mt-2 text-2xl font-medium text-[#1A3124]">
                    Local Enquiry Preview
                  </h3>
                </div>
                <span className="text-xs text-[#6B766E]">{preview.createdAt}</span>
              </div>

              <dl className="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6B766E]">
                    Name / Alias
                  </dt>
                  <dd className="mt-1 font-medium text-[#1A3124]">{preview.name}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6B766E]">
                    Preferred Contact
                  </dt>
                  <dd className="mt-1 font-medium text-[#1A3124]">
                    {preview.contactMethod} — {preview.contactDetail}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6B766E]">
                    Service Interest
                  </dt>
                  <dd className="mt-1 font-medium text-[#1A3124]">{preview.serviceInterest}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6B766E]">
                    Preferred Size
                  </dt>
                  <dd className="mt-1 font-medium text-[#1A3124]">{preview.preferredSize}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6B766E]">
                    Shortlisted Items
                  </dt>
                  <dd className="mt-1 font-medium text-[#1A3124]">
                    {preview.shortlistedNames.length > 0
                      ? preview.shortlistedNames.join(', ')
                      : 'None attached'}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6B766E]">
                    Notes
                  </dt>
                  <dd className="mt-1 whitespace-pre-wrap text-[#465249]">
                    {preview.notes || 'No extra notes provided.'}
                  </dd>
                </div>
              </dl>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1A3124] px-5 py-2.5 text-sm font-semibold text-[#F7F3EB] hover:bg-[#264533]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Copied summary</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy preview</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setPreview(null)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#1A3124]/25 bg-transparent px-5 py-2.5 text-sm font-semibold text-[#1A3124] hover:bg-[#EFE9DC]"
                >
                  Edit details
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#A8583B]/40 px-5 py-2.5 text-sm font-semibold text-[#8C462D] hover:bg-[#F1E3DC]"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Reset
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#DAD3C5] bg-[#FAF8F3] p-6 shadow-sm sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiry-name"
                    className="block text-sm font-medium text-[#1A3124]"
                  >
                    Name or alias <span className="text-[#A8583B]">*</span>
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g., Priya (Demo Visitor)"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                    className="mt-1.5 w-full rounded-xl border border-[#DAD3C5] bg-[#F7F3EB] px-4 py-2.5 text-sm text-[#1A3124] placeholder:text-[#7A847C]"
                  />
                  {errors.name && (
                    <p id="enquiry-name-error" className="mt-1 text-xs font-medium text-[#A8583B]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-method"
                    className="block text-sm font-medium text-[#1A3124]"
                  >
                    Preferred contact method
                  </label>
                  <select
                    id="enquiry-method"
                    value={form.contactMethod}
                    onChange={(e) =>
                      setForm({ ...form, contactMethod: e.target.value as ContactMethod })
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#DAD3C5] bg-[#F7F3EB] px-4 py-2.5 text-sm text-[#1A3124]"
                  >
                    {CONTACT_METHODS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-contact"
                    className="block text-sm font-medium text-[#1A3124]"
                  >
                    Placeholder contact{' '}
                    {form.contactMethod !== 'In-person visit' && (
                      <span className="text-[#A8583B]">*</span>
                    )}
                  </label>
                  <input
                    id="enquiry-contact"
                    type="text"
                    value={form.contactDetail}
                    onChange={(e) => setForm({ ...form, contactDetail: e.target.value })}
                    disabled={form.contactMethod === 'In-person visit'}
                    placeholder={
                      form.contactMethod === 'Email'
                        ? 'visitor@example.com'
                        : form.contactMethod === 'In-person visit'
                        ? 'Not needed for walk-in'
                        : '+91 00000 00000 (demo)'
                    }
                    aria-invalid={Boolean(errors.contactDetail)}
                    aria-describedby={errors.contactDetail ? 'enquiry-contact-error' : undefined}
                    className="mt-1.5 w-full rounded-xl border border-[#DAD3C5] bg-[#F7F3EB] px-4 py-2.5 text-sm text-[#1A3124] placeholder:text-[#7A847C] disabled:opacity-60"
                  />
                  {errors.contactDetail && (
                    <p
                      id="enquiry-contact-error"
                      className="mt-1 text-xs font-medium text-[#A8583B]"
                    >
                      {errors.contactDetail}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-interest"
                    className="block text-sm font-medium text-[#1A3124]"
                  >
                    Service interest
                  </label>
                  <select
                    id="enquiry-interest"
                    value={form.serviceInterest}
                    onChange={(e) => setForm({ ...form, serviceInterest: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#DAD3C5] bg-[#F7F3EB] px-4 py-2.5 text-sm text-[#1A3124]"
                  >
                    {siteConfig.serviceInterests.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-size"
                    className="block text-sm font-medium text-[#1A3124]"
                  >
                    Preferred size range
                  </label>
                  <select
                    id="enquiry-size"
                    value={form.preferredSize}
                    onChange={(e) => setForm({ ...form, preferredSize: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#DAD3C5] bg-[#F7F3EB] px-4 py-2.5 text-sm text-[#1A3124]"
                  >
                    {siteConfig.sizeOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiry-notes"
                    className="block text-sm font-medium text-[#1A3124]"
                  >
                    Optional notes (quantities, planter style, timeline)
                  </label>
                  <textarea
                    id="enquiry-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="e.g., Asking about 10 medium clay planters and a mixed balcony plant batch."
                    aria-invalid={Boolean(errors.notes)}
                    aria-describedby={errors.notes ? 'enquiry-notes-error' : undefined}
                    className="mt-1.5 w-full rounded-xl border border-[#DAD3C5] bg-[#F7F3EB] px-4 py-2.5 text-sm text-[#1A3124] placeholder:text-[#7A847C]"
                  />
                  {errors.notes && (
                    <p id="enquiry-notes-error" className="mt-1 text-xs font-medium text-[#A8583B]">
                      {errors.notes}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#1A3124] px-6 py-3 text-sm font-semibold text-[#F7F3EB] transition-colors hover:bg-[#264533]"
                >
                  Preview local enquiry
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#DAD3C5] px-5 py-3 text-sm font-medium text-[#465249] hover:bg-[#EFE9DC]"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Reset
                </button>
              </div>
              <p className="mt-3 text-xs text-[#6B766E]">
                Demo only — clicking “Preview local enquiry” displays a browser-side summary and
                does not submit data anywhere.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
