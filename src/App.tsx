import { useCallback, useEffect, useState } from 'react';
import {
  ArrowRight,
  FileText,
  Flower2,
  Gem,
  Hash,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Header } from './components/Header';
import { EditorialImage } from './components/EditorialImage';
import { DetailModal, type ModalContent } from './components/DetailModal';
import { EnquirySection, type PrefillPayload } from './components/EnquirySection';
import {
  CONSULTATION_SERVICES,
  EDITORIAL_IMAGES,
  HOUSE_POLICIES,
  JOURNAL_ESSAYS,
  PRECIOUS_GEMSTONES,
  RUDRAKSHA_OFFERINGS,
  SEMI_PRECIOUS_GEMSTONES,
  type CatalogCategory,
  type ConsultationService,
  type EnquiryFocus,
} from './data/catalog';

const FILTER_OPTIONS: { id: CatalogCategory; label: string }[] = [
  { id: 'all', label: 'All Offerings' },
  { id: 'rudraksha', label: 'Rudraksha' },
  { id: 'precious', label: 'Precious Gemstones' },
  { id: 'semi-precious', label: 'Semi-Precious' },
];

function ConsultationIcon({ icon }: { icon: ConsultationService['icon'] }) {
  const cls = 'h-6 w-6 text-antique-champagne';
  switch (icon) {
    case 'sparkles':
      return <Sparkles className={cls} strokeWidth={1.5} aria-hidden="true" />;
    case 'hash':
      return <Hash className={cls} strokeWidth={1.5} aria-hidden="true" />;
    case 'gem':
      return <Gem className={cls} strokeWidth={1.5} aria-hidden="true" />;
    case 'flower':
      return <Flower2 className={cls} strokeWidth={1.5} aria-hidden="true" />;
  }
}

export default function App() {
  const [filter, setFilter] = useState<CatalogCategory>('all');
  const [activeSection, setActiveSection] = useState<string>('top');
  const [modalContent, setModalContent] = useState<ModalContent>(null);
  const [prefill, setPrefill] = useState<PrefillPayload | null>(null);

  const scrollToSection = useCallback((id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleNavigate = useCallback(
    (sectionId: string) => {
      if (sectionId === 'precious' && filter !== 'all' && filter !== 'precious') {
        setFilter('all');
        window.setTimeout(() => scrollToSection(sectionId), 60);
        return;
      }
      if (sectionId === 'rudraksha' && filter !== 'all' && filter !== 'rudraksha') {
        setFilter('all');
        window.setTimeout(() => scrollToSection(sectionId), 60);
        return;
      }
      scrollToSection(sectionId);
    },
    [filter, scrollToSection]
  );

  const handleEnquire = useCallback(
    (focus: EnquiryFocus, details: string) => {
      setPrefill({ focus, details, timestamp: Date.now() });
      scrollToSection('enquiry');
    },
    [scrollToSection]
  );

  useEffect(() => {
    const sectionIds = ['rudraksha', 'precious', 'journal', 'consultations', 'authenticity'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current = 'top';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showRudraksha = filter === 'all' || filter === 'rudraksha';
  const showPrecious = filter === 'all' || filter === 'precious';
  const showSemiPrecious = filter === 'all' || filter === 'semi-precious';

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header activeSection={activeSection} onNavigate={handleNavigate} />

      <main id="top" className="flex-1">
        {/* Section 1: Hero */}
        <section className="border-b border-antique-champagne">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-14 sm:py-20 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col gap-6 lg:col-span-6">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-7 border-t border-antique-champagne" aria-hidden="true" />
                  <span className="font-label text-[12px] font-bold uppercase tracking-[1.6px] text-light-secondary">
                    Nivira Gems · Hubli, Karnataka
                  </span>
                </div>
                <h1 className="font-display text-[38px] leading-[1.1] font-medium tracking-[-0.01em] text-light-on-surface text-balance sm:text-[52px] lg:text-[56px] lg:leading-[1.08]">
                  Beyond the Ordinary. Rooted in the Sacred.
                </h1>
              </div>

              <p className="max-w-prose font-body text-[17px] leading-[1.7] text-light-on-surface-variant text-pretty">
                A considered collection of authentic Rudraksha, precious gemstones and semi-precious gemstones—selected with care, described with clarity and supported by personal astrological guidance.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#offerings"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('offerings');
                  }}
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-sm border border-antique-champagne bg-light-primary px-6 py-3 font-label text-[12px] font-bold uppercase tracking-[1.3px] text-light-on-primary transition-colors duration-200 hover:bg-obsidian-brown focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-champagne"
                >
                  Explore Offerings
                </a>
                <a
                  href="#consultations"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('consultations');
                  }}
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-sm border border-antique-champagne bg-transparent px-6 py-3 font-label text-[12px] font-bold uppercase tracking-[1.3px] text-light-primary transition-colors duration-200 hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-champagne"
                >
                  Personal Guidance
                </a>
              </div>

              <p className="border-t border-light-outline-variant pt-4 font-label text-[12px] tracking-[0.5px] text-light-on-surface-variant">
                Editorial catalogue &amp; consultation house · No public prices or cart · Serving across India
              </p>
            </div>

            <div className="lg:col-span-6">
              <figure className="rounded-sm border border-antique-champagne bg-light-surface-container-low p-2.5">
                <EditorialImage
                  src={EDITORIAL_IMAGES.hero}
                  alt="Editorial still-life of natural Rudraksha beads and an uncut blue sapphire resting on dark raw linen beside an antique brass tray"
                  className="aspect-video w-full object-cover"
                  fallbackLabel="Rudraksha & Raw Sapphire"
                />
                <figcaption className="flex flex-wrap items-center justify-between gap-2 pt-3 pb-1 px-1 font-label text-[12px] tracking-[0.4px] text-light-on-surface-variant">
                  <span>Illustrative still-life · Every piece is described individually on enquiry.</span>
                  <span className="font-bold uppercase tracking-[1px] text-light-secondary">
                    The Art of Authenticity
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Section 2: Brand Philosophy */}
        <section className="border-b border-light-outline-variant bg-light-surface-container-low">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 py-16 text-center sm:py-20">
            <span className="font-label text-[12px] font-bold uppercase tracking-[1.6px] text-light-secondary">
              The Nivira Story
            </span>
            <h2 className="font-headline text-[30px] md:text-[38px] leading-tight font-medium text-light-on-surface text-balance">
              A more considered way to choose.
            </h2>
            <p className="max-w-prose font-body text-[17px] leading-[1.75] text-light-on-surface-variant text-pretty">
              Some things are valued for their beauty. Others are valued for the meaning they carry. A gemstone is more than a colour or a cut; a Rudraksha is more than a bead. Every piece has its own character—and because value depends on individual quality, documentation, and availability, we share details through personal conversation rather than fixed price tags.
            </p>
            <div className="flex items-center gap-4 pt-1" aria-hidden="true">
              <span className="w-12 border-t border-antique-champagne" />
              <Sparkles className="h-5 w-5 text-light-secondary" strokeWidth={1.35} />
              <span className="w-12 border-t border-antique-champagne" />
            </div>
          </div>
        </section>

        {/* Section 3: Complete Offerings & Catalogue Filter */}
        <section id="offerings" className="border-b border-light-outline-variant bg-light-surface">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-5 px-6 py-8 sm:flex-row sm:items-center">
            <div className="flex flex-col gap-1">
              <span className="font-label text-[12px] font-bold uppercase tracking-[1.4px] text-light-secondary">
                What We Offer
              </span>
              <h2 className="font-headline text-[26px] font-semibold leading-tight text-light-on-surface">
                Browse by Collection
              </h2>
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter offerings by category"
            >
              {FILTER_OPTIONS.map((opt) => {
                const active = filter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(opt.id)}
                    className={`inline-flex items-center whitespace-nowrap rounded-sm border px-4 py-2 font-label text-[12px] font-bold tracking-[0.5px] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-champagne ${
                      active
                        ? 'border-antique-champagne bg-light-primary text-light-on-primary'
                        : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:border-antique-champagne hover:bg-light-surface-container'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 3A: Rudraksha Catalogue */}
        {showRudraksha && (
          <section
            id="rudraksha"
            className="animate-nivira-enter border-b border-antique-champagne bg-light-surface"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16 sm:py-20">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="flex flex-col gap-3 lg:col-span-7">
                  <span className="font-label text-[12px] font-bold uppercase tracking-[1.4px] text-light-secondary">
                    Sacred Beads · Rudraksha
                  </span>
                  <h2 className="font-headline text-[30px] md:text-[38px] leading-tight font-medium text-light-on-surface text-balance">
                    Mukhi Classifications, Special Natural Forms &amp; Malas
                  </h2>
                  <p className="font-body text-[15px] leading-[1.7] text-light-on-surface-variant text-pretty">
                    Mukhi refers to the natural longitudinal lines visible on a Rudraksha bead. Each piece is individually inspected—never judged from a distant photograph alone—and traditional associations are shared strictly as cultural and spiritual symbolism.
                  </p>
                </div>
                <div className="lg:col-span-5">
                  <figure className="rounded-sm border border-antique-champagne bg-light-surface-container-low p-1.5">
                    <EditorialImage
                      src={EDITORIAL_IMAGES.rudraksha}
                      alt="Close-up macro photograph of a natural five-mukhi Rudraksha bead on aged dark teak wood"
                      className="aspect-[4/3] w-full object-cover"
                      fallbackLabel="Natural Five-Mukhi Rudraksha"
                    />
                  </figure>
                </div>
              </div>

              <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
                {RUDRAKSHA_OFFERINGS.map((item) => (
                  <article
                    key={item.id}
                    className="group flex h-full flex-col justify-between gap-6 rounded-sm border border-light-outline-variant bg-light-surface-container-low p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-antique-champagne"
                  >
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2 font-label text-[12px] tracking-[0.5px]">
                        <span className="font-bold uppercase text-light-secondary">{item.range}</span>
                        <span className="text-light-on-surface-variant">{item.availability}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setModalContent({ type: 'rudraksha', item })}
                        className="text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-champagne"
                      >
                        <h3 className="font-title text-[23px] font-semibold leading-snug text-light-on-surface transition-colors group-hover:text-light-primary">
                          {item.title}
                        </h3>
                      </button>
                      <p className="font-body text-[15px] leading-[1.6] text-light-on-surface-variant">
                        {item.summary}
                      </p>
                    </div>

                    <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-light-outline-variant pt-4">
                      <button
                        type="button"
                        onClick={() =>
                          handleEnquire(
                            item.enquiryFocus,
                            `Enquiring about ${item.title} (${item.range} · Ref ${item.accessionCode}). Please share currently available pieces, photographs, and documentation.`
                          )
                        }
                        className="inline-flex items-center gap-2 font-label text-[12px] font-bold uppercase tracking-[1.1px] text-light-primary transition-colors hover:text-light-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-champagne"
                      >
                        <span>{item.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setModalContent({ type: 'rudraksha', item })}
                        className="font-label text-[11px] uppercase tracking-[0.8px] text-light-on-surface-variant underline decoration-light-outline-variant underline-offset-4 hover:text-light-primary hover:decoration-antique-champagne"
                      >
                        Notes
                      </button>
                    </footer>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Section 3B: Precious Gemstones (Midnight Navy + Champagne Gold) */}
        {showPrecious && (
          <section
            id="precious"
            className="animate-nivira-enter dark-band border-b border-antique-champagne bg-dark-surface text-dark-on-surface"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16 sm:py-20">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="flex flex-col gap-3 lg:col-span-7">
                  <span className="font-label text-[12px] font-bold uppercase tracking-[1.4px] text-antique-champagne">
                    Precious Gemstones · Navaratna
                  </span>
                  <h2 className="font-headline text-[30px] md:text-[38px] leading-tight font-medium text-dark-on-surface text-balance">
                    Classic Navaratna &amp; Mineral Offerings
                  </h2>
                  <p className="font-body text-[15px] leading-[1.7] text-dark-on-surface-variant text-pretty">
                    We distinguish crystalline mineral gemstones from organic gem materials such as Pearl and Red Coral. On enquiry, we share variety, natural or treated status, cut, carat weight, dimensions, established origin, and any laboratory report for that exact stone.
                  </p>
                </div>
                <div className="lg:col-span-5">
                  <figure className="rounded-sm border border-antique-champagne bg-dark-surface-container p-1.5">
                    <EditorialImage
                      src={EDITORIAL_IMAGES.precious}
                      alt="Natural faceted ruby, emerald, and blue sapphire resting on dark midnight navy slate stone"
                      className="aspect-[4/3] w-full object-cover"
                      variant="dark"
                      fallbackLabel="Navaratna Mineral Specimens"
                    />
                  </figure>
                </div>
              </div>

              <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {PRECIOUS_GEMSTONES.map((gem) => (
                  <article
                    key={gem.id}
                    className="group flex h-full flex-col justify-between gap-5 rounded-sm border border-antique-champagne/80 bg-dark-surface-container p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-dark-primary"
                  >
                    <div className="flex flex-col gap-1.5">
                      <span className="font-label text-[11px] font-bold uppercase tracking-[1px] text-antique-champagne">
                        {gem.classification} · {gem.planet}
                      </span>
                      <button
                        type="button"
                        onClick={() => setModalContent({ type: 'precious', item: gem })}
                        className="text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-champagne"
                      >
                        <h3 className="font-title text-[22px] font-semibold leading-snug text-dark-on-surface transition-colors group-hover:text-dark-primary">
                          {gem.name} ({gem.sanskritName})
                        </h3>
                      </button>
                      <p className="font-body text-[15px] leading-[1.6] text-dark-on-surface-variant">
                        {gem.summary}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-dark-outline/30">
                      <button
                        type="button"
                        onClick={() =>
                          handleEnquire(
                            'Precious Gemstone (Navaratna)',
                            `Enquiring about ${gem.name} (${gem.sanskritName} · ${gem.classification}). Please share available stones, carat weights, treatment disclosures, and lab reports.`
                          )
                        }
                        className="inline-flex items-center gap-1.5 font-label text-[12px] font-bold uppercase tracking-[1.1px] text-dark-primary transition-colors hover:text-warm-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-champagne"
                      >
                        <span>Request Details</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setModalContent({ type: 'precious', item: gem })}
                        className="font-label text-[11px] uppercase tracking-[0.8px] text-dark-on-surface-variant hover:text-antique-champagne underline decoration-dark-outline/50 underline-offset-4"
                      >
                        Specs
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Section 3C: Semi-Precious Gemstones */}
        {showSemiPrecious && (
          <section
            id="semi-precious"
            className="animate-nivira-enter border-b border-light-outline-variant bg-light-surface-container-low"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16 sm:py-20">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-5">
                  <figure className="rounded-sm border border-antique-champagne bg-light-surface p-1.5">
                    <EditorialImage
                      src={EDITORIAL_IMAGES.semiPrecious}
                      alt="Flat-lay of natural amethyst, aquamarine, moonstone, and citrine specimens arranged on warm ivory archival paper"
                      className="aspect-[4/3] w-full object-cover"
                      fallbackLabel="Sixteen Semi-Precious Varieties"
                    />
                  </figure>
                </div>
                <div className="flex flex-col gap-3 lg:col-span-7">
                  <span className="font-label text-[12px] font-bold uppercase tracking-[1.4px] text-light-secondary">
                    Semi-Precious Gemstones
                  </span>
                  <h2 className="font-headline text-[30px] md:text-[38px] leading-tight font-medium text-light-on-surface text-balance">
                    Mineral Character Across Sixteen Varieties
                  </h2>
                  <p className="font-body text-[15px] leading-[1.7] text-light-on-surface-variant text-pretty">
                    “Semi-precious” is a familiar commercial category, not a scientific ranking of rarity, beauty or value. Explore our curated varieties below—select any variety to view mineral notes or enquire directly.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {SEMI_PRECIOUS_GEMSTONES.map((stone) => (
                  <button
                    key={stone.id}
                    type="button"
                    onClick={() => setModalContent({ type: 'semi-precious', item: stone })}
                    className="group flex flex-col gap-1.5 rounded-sm border border-light-outline-variant bg-light-surface p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-antique-champagne hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-champagne"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-title text-[21px] font-semibold leading-snug text-light-on-surface transition-colors group-hover:text-light-primary">
                        {stone.name}
                      </h3>
                      <ArrowRight
                        className="h-3.5 w-3.5 text-light-secondary opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="font-body text-[14px] leading-relaxed text-light-on-surface-variant">
                      {stone.summary}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Section 4: The Nivira Journal */}
        <section id="journal" className="border-b border-light-outline-variant bg-light-surface">
          <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16 sm:py-20">
            <div className="flex flex-col justify-between gap-4 border-b border-antique-champagne pb-6 md:flex-row md:items-end">
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-bold uppercase tracking-[1.4px] text-light-secondary">
                  The Nivira Journal
                </span>
                <h2 className="font-headline text-[30px] md:text-[38px] leading-tight font-medium text-light-on-surface text-balance">
                  Essays on Craft, Tradition &amp; Clarity
                </h2>
              </div>
              <p className="max-w-md font-body text-[15px] leading-relaxed text-light-on-surface-variant">
                Contemplative reading notes on Mukhi classifications, gemstone disclosures, and why we work through private conversation.
              </p>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
              {JOURNAL_ESSAYS.map((essay) => (
                <article
                  key={essay.id}
                  className="group flex h-full flex-col justify-between gap-6 rounded-sm border border-light-outline-variant bg-light-surface-container-low p-6 sm:p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-antique-champagne"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2 font-label text-[12px] tracking-[0.6px]">
                      <span className="font-bold uppercase text-light-secondary">
                        {essay.category}
                      </span>
                      <span className="text-light-on-surface-variant">{essay.readTime}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setModalContent({ type: 'essay', item: essay })}
                      className="text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-champagne"
                    >
                      <h3 className="font-title text-[24px] font-semibold leading-snug text-light-on-surface transition-colors group-hover:text-light-primary">
                        {essay.title}
                      </h3>
                    </button>
                    <p className="font-body text-[15px] leading-[1.65] text-light-on-surface-variant text-pretty">
                      {essay.excerpt}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-light-outline-variant pt-4">
                    <button
                      type="button"
                      onClick={() => setModalContent({ type: 'essay', item: essay })}
                      className="inline-flex items-center gap-2 font-label text-[12px] font-bold uppercase tracking-[1.1px] text-light-primary transition-colors hover:text-light-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-champagne"
                    >
                      <span>Read Essay</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (essay.ctaTarget === 'authenticity') {
                          scrollToSection('authenticity');
                        } else {
                          handleEnquire(
                            essay.enquiryFocus ?? 'Complimentary Initial Consultation',
                            `Following up on “${essay.title}”. I would appreciate personal guidance.`
                          );
                        }
                      }}
                      className="font-label text-[11px] uppercase tracking-[0.8px] text-light-on-surface-variant underline decoration-light-outline-variant underline-offset-4 hover:text-light-primary hover:decoration-antique-champagne"
                    >
                      {essay.ctaLabel}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: Astrological Consultation Services */}
        <section
          id="consultations"
          className="dark-band border-b border-antique-champagne bg-dark-surface text-dark-on-surface"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16 sm:py-20">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col gap-4 lg:col-span-6">
                <span className="font-label text-[12px] font-bold uppercase tracking-[1.4px] text-antique-champagne">
                  Personal Guidance &amp; Consultations
                </span>
                <h2 className="font-headline text-[30px] md:text-[38px] leading-tight font-medium text-dark-on-surface text-balance">
                  Guidance begins with understanding.
                </h2>
                <p className="font-body text-[17px] leading-[1.7] text-dark-on-surface-variant text-pretty">
                  If you are exploring a gemstone or Rudraksha through traditional astrological, numerological or spiritual frameworks, our personal consultation service offers a calm space to ask questions—with no pressure to purchase. Begin with a complimentary initial conversation, or request an extended telephone consultation by appointment.
                </p>
              </div>
              <div className="lg:col-span-6">
                <figure className="rounded-sm border border-antique-champagne bg-dark-surface-container p-1.5">
                  <EditorialImage
                    src={EDITORIAL_IMAGES.consultation}
                    alt="Quiet private consultation desk with handmade paper notes, antique brass armillary astrolabe, velvet gemstone tray, and a Rudraksha bead"
                    className="aspect-video w-full object-cover"
                    variant="dark"
                    fallbackLabel="Private Consultation Desk"
                  />
                </figure>
              </div>
            </div>

            {/* 4 Consultation Services */}
            <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CONSULTATION_SERVICES.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() =>
                    handleEnquire(
                      service.enquiryFocus,
                      `Requesting ${service.title}. Helpful details to note: ${service.suggestedPrep}`
                    )
                  }
                  className="group flex h-full flex-col justify-between gap-4 rounded-sm border border-antique-champagne/80 bg-dark-surface-container p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-champagne"
                >
                  <div className="flex flex-col gap-3">
                    <ConsultationIcon icon={service.icon} />
                    <h3 className="font-title text-[22px] font-semibold leading-snug text-dark-on-surface transition-colors group-hover:text-dark-primary">
                      {service.title}
                    </h3>
                    <p className="font-body text-[15px] leading-[1.6] text-dark-on-surface-variant">
                      {service.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-label text-[11px] font-bold uppercase tracking-[1.1px] text-dark-primary">
                    <span>Request Session</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>

            {/* 3-Step Process */}
            <div className="grid grid-cols-1 gap-8 border-t border-dark-outline/50 pt-8 md:grid-cols-3">
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-[11px] font-bold uppercase tracking-[1.2px] text-antique-champagne">
                  Step One
                </span>
                <h3 className="font-title text-[22px] font-semibold text-dark-on-surface">
                  Initial Enquiry
                </h3>
                <p className="font-body text-[15px] leading-relaxed text-dark-on-surface-variant">
                  Share your question through our private desk or WhatsApp.
                </p>
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-[11px] font-bold uppercase tracking-[1.2px] text-antique-champagne">
                  Step Two
                </span>
                <h3 className="font-title text-[22px] font-semibold text-dark-on-surface">
                  Complimentary First Call
                </h3>
                <p className="font-body text-[15px] leading-relaxed text-dark-on-surface-variant">
                  A brief complimentary initial conversation to clarify your focus.
                </p>
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-[11px] font-bold uppercase tracking-[1.2px] text-antique-champagne">
                  Step Three
                </span>
                <h3 className="font-title text-[22px] font-semibold text-dark-on-surface">
                  Extended Session
                </h3>
                <p className="font-body text-[15px] leading-relaxed text-dark-on-surface-variant">
                  Exact scope, duration, and appointment slot confirmed before booking.
                </p>
              </div>
            </div>

            <p className="border-t border-dark-outline/50 pt-5 font-label text-[12px] leading-relaxed tracking-[0.3px] text-dark-on-surface-variant">
              Consultations are based on traditional astrological, numerological or spiritual frameworks for informational and personal guidance. They are not medical, legal or financial advice and do not guarantee specific outcomes.
            </p>
          </div>
        </section>

        {/* Section 6: Authenticity & Disclosure Standards */}
        <section
          id="authenticity"
          className="border-b border-light-outline-variant bg-light-surface-container-low"
        >
          <div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-8 px-6 py-16 sm:py-20 md:grid-cols-12 md:gap-12">
            <div className="flex flex-col gap-2 md:col-span-5">
              <span className="font-label text-[12px] font-bold uppercase tracking-[1.4px] text-light-secondary">
                Authenticity &amp; Sourcing
              </span>
              <h2 className="font-headline text-[30px] md:text-[38px] leading-tight font-medium text-light-on-surface text-balance">
                Clarity is part of quality.
              </h2>
            </div>

            <div className="flex flex-col gap-6 md:col-span-7">
              <p className="font-body text-[17px] leading-[1.7] text-light-on-surface-variant text-pretty">
                At Nivira Gems, authenticity begins with accurate information. Where available, we share piece-specific measurements, carat weight, visible characteristics, known treatments and supporting reports. If a detail has not been independently established, we will never present it as a certainty.
              </p>
              <ul className="grid grid-cols-1 gap-5 pt-2 sm:grid-cols-2">
                <li className="flex items-start gap-3">
                  <ShieldCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-light-secondary"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="font-body text-[15px] leading-relaxed text-light-on-surface">
                    Natural, treated, synthetic or imitation status stated plainly per piece.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <FileText
                    className="mt-0.5 h-5 w-5 shrink-0 text-light-secondary"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="font-body text-[15px] leading-relaxed text-light-on-surface">
                    Laboratory reports shared where they exist for that exact item.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 7: Unified Private Enquiry Desk */}
        <EnquirySection prefill={prefill} />
      </main>

      {/* Footer */}
      <footer className="dark-band border-t border-antique-champagne bg-dark-surface text-dark-on-surface">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-10 md:flex-row md:items-center">
          <div className="flex flex-col gap-1">
            <span className="font-display text-[22px] font-semibold tracking-[0.06em] text-antique-champagne">
              NIVIRA GEMS
            </span>
            <span className="font-label text-[12px] tracking-[0.4px] text-dark-on-surface-variant">
              Hubli, Karnataka, India · The Art of Authenticity
            </span>
          </div>

          <nav aria-label="Footer links" className="flex flex-wrap gap-x-6 gap-y-2">
            <a
              href="#enquiry"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('enquiry');
              }}
              className="font-body text-[14px] text-dark-on-surface-variant transition-colors hover:text-antique-champagne"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={() => setModalContent({ type: 'policy', item: HOUSE_POLICIES.shipping })}
              className="font-body text-[14px] text-dark-on-surface-variant transition-colors hover:text-antique-champagne"
            >
              Shipping &amp; Delivery
            </button>
            <button
              type="button"
              onClick={() => setModalContent({ type: 'policy', item: HOUSE_POLICIES.returns })}
              className="font-body text-[14px] text-dark-on-surface-variant transition-colors hover:text-antique-champagne"
            >
              Returns &amp; Cancellations
            </button>
            <button
              type="button"
              onClick={() => setModalContent({ type: 'policy', item: HOUSE_POLICIES.privacy })}
              className="font-body text-[14px] text-dark-on-surface-variant transition-colors hover:text-antique-champagne"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setModalContent({ type: 'policy', item: HOUSE_POLICIES.terms })}
              className="font-body text-[14px] text-dark-on-surface-variant transition-colors hover:text-antique-champagne"
            >
              Consultation Terms
            </button>
          </nav>
        </div>
      </footer>

      <DetailModal
        content={modalContent}
        onClose={() => setModalContent(null)}
        onEnquire={handleEnquire}
        onGoToAuthenticity={() => scrollToSection('authenticity')}
      />
    </div>
  );
}
