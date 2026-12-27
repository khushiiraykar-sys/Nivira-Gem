import { useEffect, useRef } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import type {
  EnquiryFocus,
  HousePolicy,
  JournalEssay,
  PreciousGemstone,
  RudrakshaOffering,
  SemiPreciousGemstone,
} from '../data/catalog';

export type ModalContent =
  | { type: 'rudraksha'; item: RudrakshaOffering }
  | { type: 'precious'; item: PreciousGemstone }
  | { type: 'semi-precious'; item: SemiPreciousGemstone }
  | { type: 'essay'; item: JournalEssay }
  | { type: 'policy'; item: HousePolicy }
  | null;

interface DetailModalProps {
  content: ModalContent;
  onClose: () => void;
  onEnquire: (focus: EnquiryFocus, note: string) => void;
  onGoToAuthenticity: () => void;
}

export function DetailModal({
  content,
  onClose,
  onEnquire,
  onGoToAuthenticity,
}: DetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!content) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [content, onClose]);

  if (!content) return null;

  const isDarkTheme = content.type === 'precious';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-midnight-navy/70 p-4 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`animate-nivira-modal relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-sm border border-antique-champagne shadow-2xl ${
          isDarkTheme
            ? 'bg-dark-surface text-dark-on-surface dark-band'
            : 'bg-light-surface-container-low text-light-on-surface'
        }`}
      >
        {/* Top gold hairline */}
        <div className="h-1 w-full bg-antique-champagne shrink-0" aria-hidden="true" />

        {/* Header */}
        <div
          className={`flex items-start justify-between gap-4 border-b px-6 py-5 sm:px-8 shrink-0 ${
            isDarkTheme ? 'border-dark-outline/40' : 'border-light-outline-variant'
          }`}
        >
          <div className="flex flex-col gap-1">
            {content.type === 'rudraksha' && (
              <>
                <span className="font-mono text-[11px] tracking-[0.08em] text-light-secondary tabular-nums">
                  {content.item.accessionCode} · {content.item.range} · {content.item.availability}
                </span>
                <h2 className="font-display text-[28px] sm:text-[32px] leading-tight font-medium text-light-on-surface">
                  {content.item.title}
                </h2>
              </>
            )}

            {content.type === 'precious' && (
              <>
                <span className="font-label text-[12px] uppercase tracking-[1.2px] text-antique-champagne">
                  {content.item.classification} · {content.item.planet} · {content.item.materialType}
                </span>
                <h2 className="font-display text-[30px] sm:text-[34px] leading-tight font-medium text-dark-on-surface">
                  {content.item.name} <span className="italic text-antique-champagne/90">({content.item.sanskritName})</span>
                </h2>
              </>
            )}

            {content.type === 'semi-precious' && (
              <>
                <span className="font-label text-[12px] uppercase tracking-[1.2px] text-light-secondary">
                  Semi-Precious · {content.item.mineralFamily}
                </span>
                <h2 className="font-display text-[30px] sm:text-[34px] leading-tight font-medium text-light-on-surface">
                  {content.item.name}
                </h2>
              </>
            )}

            {content.type === 'essay' && (
              <>
                <span className="font-label text-[12px] uppercase tracking-[1.2px] text-light-secondary">
                  {content.item.category} · {content.item.readTime}
                </span>
                <h2 className="font-display text-[28px] sm:text-[34px] leading-tight font-medium text-light-on-surface text-balance">
                  {content.item.title}
                </h2>
              </>
            )}

            {content.type === 'policy' && (
              <>
                <span className="font-label text-[12px] uppercase tracking-[1.2px] text-light-secondary">
                  Nivira Gems · House Standards
                </span>
                <h2 className="font-display text-[28px] sm:text-[32px] leading-tight font-medium text-light-on-surface">
                  {content.item.title}
                </h2>
              </>
            )}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close detail view"
            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-antique-champagne ${
              isDarkTheme
                ? 'border-dark-outline/60 text-dark-on-surface hover:border-antique-champagne hover:text-antique-champagne'
                : 'border-light-outline-variant text-light-on-surface hover:border-antique-champagne hover:bg-light-surface-container'
            }`}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto px-6 py-6 sm:px-8">
          {content.type === 'rudraksha' && (
            <div className="flex flex-col gap-6">
              <p className="font-body text-[16px] leading-relaxed text-light-on-surface-variant">
                {content.item.summary}
              </p>

              <div className="border-t border-light-outline-variant pt-5">
                <h3 className="font-label text-[12px] font-bold uppercase tracking-[1.2px] text-light-secondary mb-2">
                  Traditional Context
                </h3>
                <p className="font-body text-[15px] leading-relaxed text-light-on-surface">
                  {content.item.traditionalContext}
                </p>
              </div>

              <div className="border-t border-light-outline-variant pt-5">
                <h3 className="font-label text-[12px] font-bold uppercase tracking-[1.2px] text-light-secondary mb-3">
                  How We Inspect Every Piece
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {content.item.inspectionPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 font-body text-[15px] text-light-on-surface">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-light-secondary" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="border-t border-light-outline-variant pt-4 font-body text-[13px] text-light-on-surface-variant italic">
                {content.item.originNote}
              </p>
            </div>
          )}

          {content.type === 'precious' && (
            <div className="flex flex-col gap-6">
              <p className="font-body text-[16px] leading-relaxed text-dark-on-surface-variant">
                {content.item.summary}
              </p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 border-t border-dark-outline/40">
                <div className="border-b border-dark-outline/40 py-3.5 sm:pr-4">
                  <dt className="font-label text-[11px] uppercase tracking-[1.2px] text-antique-champagne">
                    Material Group
                  </dt>
                  <dd className="mt-1 font-body text-[15px] text-dark-on-surface">
                    {content.item.mineralGroup}
                  </dd>
                </div>
                <div className="border-b border-dark-outline/40 py-3.5 sm:pl-4">
                  <dt className="font-label text-[11px] uppercase tracking-[1.2px] text-antique-champagne">
                    Mohs Hardness
                  </dt>
                  <dd className="mt-1 font-mono text-[14px] text-dark-on-surface tabular-nums">
                    {content.item.hardnessMohs}
                  </dd>
                </div>
                <div className="border-b border-dark-outline/40 py-3.5 sm:col-span-2">
                  <dt className="font-label text-[11px] uppercase tracking-[1.2px] text-antique-champagne">
                    Colour Spectrum
                  </dt>
                  <dd className="mt-1 font-body text-[15px] text-dark-on-surface">
                    {content.item.colorRange}
                  </dd>
                </div>
                <div className="py-3.5 sm:col-span-2">
                  <dt className="font-label text-[11px] uppercase tracking-[1.2px] text-antique-champagne">
                    Disclosure Standard
                  </dt>
                  <dd className="mt-1 font-body text-[15px] leading-relaxed text-dark-on-surface-variant">
                    {content.item.disclosureNote}
                  </dd>
                </div>
              </dl>

              <p className="border-t border-dark-outline/40 pt-4 font-body text-[13px] text-dark-on-surface-variant">
                Every stone is presented individually with exact carat weight, dimensions, treatment status, and supporting laboratory report where issued.
              </p>
            </div>
          )}

          {content.type === 'semi-precious' && (
            <div className="flex flex-col gap-6">
              <p className="font-body text-[16px] leading-relaxed text-light-on-surface-variant">
                {content.item.summary}
              </p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 border-t border-light-outline-variant">
                <div className="border-b border-light-outline-variant py-3.5 sm:pr-4">
                  <dt className="font-label text-[11px] font-bold uppercase tracking-[1.2px] text-light-secondary">
                    Mineral Family
                  </dt>
                  <dd className="mt-1 font-body text-[15px] text-light-on-surface">
                    {content.item.mineralFamily}
                  </dd>
                </div>
                <div className="border-b border-light-outline-variant py-3.5 sm:pl-4">
                  <dt className="font-label text-[11px] font-bold uppercase tracking-[1.2px] text-light-secondary">
                    Mohs Hardness
                  </dt>
                  <dd className="mt-1 font-mono text-[14px] text-light-on-surface tabular-nums">
                    {content.item.hardnessMohs}
                  </dd>
                </div>
                <div className="border-b border-light-outline-variant py-3.5 sm:col-span-2">
                  <dt className="font-label text-[11px] font-bold uppercase tracking-[1.2px] text-light-secondary">
                    Visual Character
                  </dt>
                  <dd className="mt-1 font-body text-[15px] text-light-on-surface">
                    {content.item.colorNotes}
                  </dd>
                </div>
                <div className="py-3.5 sm:col-span-2">
                  <dt className="font-label text-[11px] font-bold uppercase tracking-[1.2px] text-light-secondary">
                    Sourcing & Disclosure Note
                  </dt>
                  <dd className="mt-1 font-body text-[15px] leading-relaxed text-light-on-surface-variant">
                    {content.item.typicalOriginNote}
                  </dd>
                </div>
              </dl>
            </div>
          )}

          {content.type === 'essay' && (
            <article className="flex flex-col gap-5 max-w-prose">
              <div className="flex flex-wrap items-center gap-2 text-[13px] text-light-on-surface-variant border-b border-light-outline-variant pb-4">
                <span>{content.item.byline}</span>
                <span aria-hidden="true">·</span>
                <span>{content.item.publishedNote}</span>
              </div>

              {content.item.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={`font-body text-[16px] leading-[1.78] text-light-on-surface ${
                    idx === 0 ? 'drop-cap' : ''
                  }`}
                >
                  {paragraph}
                </p>
              ))}

              <blockquote className="my-2 border-y border-antique-champagne py-5 text-center font-display text-[23px] italic leading-snug text-light-primary">
                “{content.item.pullQuote}”
              </blockquote>
            </article>
          )}

          {content.type === 'policy' && (
            <div className="flex flex-col gap-6">
              <p className="font-body text-[15px] italic text-light-on-surface-variant">
                {content.item.subtitle}
              </p>
              {content.item.sections.map((section) => (
                <div key={section.heading} className="border-t border-light-outline-variant pt-4">
                  <h3 className="font-display text-[22px] font-semibold text-light-on-surface mb-1.5">
                    {section.heading}
                  </h3>
                  <p className="font-body text-[15px] leading-relaxed text-light-on-surface-variant">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div
          className={`flex flex-wrap items-center justify-between gap-3 border-t px-6 py-4 sm:px-8 shrink-0 ${
            isDarkTheme
              ? 'border-dark-outline/40 bg-dark-surface-container/60'
              : 'border-light-outline-variant bg-light-surface'
          }`}
        >
          <button
            type="button"
            onClick={onClose}
            className={`font-label text-[12px] uppercase tracking-[1.2px] transition-colors ${
              isDarkTheme
                ? 'text-dark-on-surface-variant hover:text-dark-on-surface'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            Close
          </button>

          {content.type === 'rudraksha' && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onEnquire(
                  content.item.enquiryFocus,
                  `Enquiring about ${content.item.title} (${content.item.range} · Ref ${content.item.accessionCode}). Please share currently available pieces, photographs, and documentation.`
                );
              }}
              className="inline-flex items-center gap-2 rounded-sm border border-antique-champagne bg-light-primary px-5 py-2.5 font-label text-[12px] font-bold uppercase tracking-[1.2px] text-light-on-primary transition-colors duration-200 hover:bg-obsidian-brown"
            >
              <span>{content.item.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}

          {content.type === 'precious' && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onEnquire(
                  'Precious Gemstone (Navaratna)',
                  `Enquiring about ${content.item.name} (${content.item.sanskritName} · ${content.item.classification}). Please share available stones, carat weights, treatment disclosures, and lab reports.`
                );
              }}
              className="inline-flex items-center gap-2 rounded-sm border border-antique-champagne bg-antique-champagne px-5 py-2.5 font-label text-[12px] font-bold uppercase tracking-[1.2px] text-midnight-navy transition-colors duration-200 hover:bg-dark-primary"
            >
              <span>Request Piece Details</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}

          {content.type === 'semi-precious' && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onEnquire(
                  'Semi-Precious Gemstone',
                  `Enquiring about natural ${content.item.name} (${content.item.mineralFamily}). Please share current availability, cut options, and exact specimen photos.`
                );
              }}
              className="inline-flex items-center gap-2 rounded-sm border border-antique-champagne bg-light-primary px-5 py-2.5 font-label text-[12px] font-bold uppercase tracking-[1.2px] text-light-on-primary transition-colors duration-200 hover:bg-obsidian-brown"
            >
              <span>Enquire About {content.item.name}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}

          {content.type === 'essay' && (
            <button
              type="button"
              onClick={() => {
                onClose();
                if (content.item.ctaTarget === 'authenticity') {
                  onGoToAuthenticity();
                } else {
                  onEnquire(
                    content.item.enquiryFocus ?? 'Complimentary Initial Consultation',
                    `Following up after reading “${content.item.title}”. I would appreciate personal guidance from the Hubli desk.`
                  );
                }
              }}
              className="inline-flex items-center gap-2 rounded-sm border border-antique-champagne bg-light-primary px-5 py-2.5 font-label text-[12px] font-bold uppercase tracking-[1.2px] text-light-on-primary transition-colors duration-200 hover:bg-obsidian-brown"
            >
              <span>{content.item.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}

          {content.type === 'policy' && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onEnquire(
                  'Complimentary Initial Consultation',
                  `Question regarding ${content.item.title} from our Hubli desk.`
                );
              }}
              className="inline-flex items-center gap-2 rounded-sm border border-antique-champagne bg-light-primary px-5 py-2.5 font-label text-[12px] font-bold uppercase tracking-[1.2px] text-light-on-primary transition-colors duration-200 hover:bg-obsidian-brown"
            >
              <span>Ask Our Desk</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
