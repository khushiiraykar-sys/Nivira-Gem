import { FormEvent, useEffect, useState } from 'react';
import { Check, Clock, Copy, MessageCircle, Trash2 } from 'lucide-react';
import type { EnquiryFocus } from '../data/catalog';

export interface PrefillPayload {
  focus: EnquiryFocus;
  details: string;
  timestamp: number;
}

interface SavedEnquiry {
  refCode: string;
  name: string;
  phone: string;
  focus: EnquiryFocus;
  contactMethod: ContactMethod;
  preferredSlot: string;
  details: string;
  submittedAt: string;
}

type ContactMethod = 'WhatsApp' | 'Phone Call' | 'Email';

const STORAGE_KEY = 'nivira_gems_enquiries_v1';

const ENQUIRY_FOCUS_OPTIONS: EnquiryFocus[] = [
  'Rudraksha Piece Enquiry',
  'Precious Gemstone (Navaratna)',
  'Semi-Precious Gemstone',
  'Complimentary Initial Consultation',
  'Astrology / Numerology Consultation',
];

const CONTACT_METHOD_OPTIONS: ContactMethod[] = ['WhatsApp', 'Phone Call', 'Email'];

const TIME_SLOT_OPTIONS = [
  'Morning (10:00 AM – 1:00 PM IST)',
  'Afternoon (2:00 PM – 5:00 PM IST)',
  'Evening (5:00 PM – 7:30 PM IST)',
  'Flexible — message first',
];

interface EnquirySectionProps {
  prefill: PrefillPayload | null;
}

function generateRefCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `NV-2026-${num}`;
}

export function EnquirySection({ prefill }: EnquirySectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [focus, setFocus] = useState<EnquiryFocus>('Rudraksha Piece Enquiry');
  const [contactMethod, setContactMethod] = useState<ContactMethod>('WhatsApp');
  const [preferredSlot, setPreferredSlot] = useState(TIME_SLOT_OPTIONS[3]);
  const [details, setDetails] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [lastSubmitted, setLastSubmitted] = useState<SavedEnquiry | null>(null);
  const [highlightActive, setHighlightActive] = useState(false);
  const [whatsappCopied, setWhatsappCopied] = useState(false);
  const [showWhatsappDraft, setShowWhatsappDraft] = useState(false);
  const [history, setHistory] = useState<SavedEnquiry[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setHistory(parsed.slice(0, 5));
      }
    } catch {
      // ignore storage read errors
    }
  }, []);

  useEffect(() => {
    if (!prefill) return;
    setFocus(prefill.focus);
    setDetails(prefill.details);
    setLastSubmitted(null);
    setError(null);
    setHighlightActive(true);
    const timer = window.setTimeout(() => setHighlightActive(false), 1800);
    return () => window.clearTimeout(timer);
  }, [prefill]);

  const isConsultation =
    focus === 'Complimentary Initial Consultation' ||
    focus === 'Astrology / Numerology Consultation';

  const buildWhatsappMessage = (entry?: {
    name: string;
    focus: string;
    details: string;
    refCode?: string;
  }) => {
    const activeName = (entry?.name || name || '').trim() || '[Your Name]';
    const activeFocus = entry?.focus || focus;
    const activeDetails = (entry?.details || details || '').trim();
    const refLine = entry?.refCode ? `Reference: ${entry.refCode}\n` : '';
    return `Namaste Nivira Gems Hubli Desk,\n${refLine}Name: ${activeName}\nEnquiry: ${activeFocus}\n${
      isConsultation ? `Preferred Window: ${preferredSlot}\n` : ''
    }${activeDetails ? `Details: ${activeDetails}\n` : ''}\nPlease share piece-specific details or available slots.`;
  };

  const handleCopyWhatsapp = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setWhatsappCopied(true);
    window.setTimeout(() => setWhatsappCopied(false), 2400);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    if (!trimmedName) {
      setError('Please enter your full name so our desk can address you properly.');
      return;
    }
    if (trimmedPhone.length < 7) {
      setError('Please enter a valid mobile or WhatsApp number.');
      return;
    }

    setError(null);
    const entry: SavedEnquiry = {
      refCode: generateRefCode(),
      name: trimmedName,
      phone: trimmedPhone,
      focus,
      contactMethod,
      preferredSlot: isConsultation ? preferredSlot : '',
      details: details.trim(),
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    const updated = [entry, ...history].slice(0, 5);
    setHistory(updated);
    setLastSubmitted(entry);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore quota errors
    }

    setName('');
    setPhone('');
    setDetails('');
  };

  const handleClearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <section id="enquiry" className="bg-light-surface">
      <div className="mx-auto flex max-w-3xl flex-col gap-8 px-6 py-16 sm:py-20">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="font-label text-[12px] font-bold uppercase tracking-[1.4px] text-light-secondary">
            Private Enquiries &amp; Consultations
          </span>
          <h2 className="font-headline text-[30px] md:text-[38px] leading-tight font-medium text-light-on-surface text-balance">
            Begin with a conversation.
          </h2>
          <p className="max-w-prose font-body text-[15px] leading-relaxed text-light-on-surface-variant">
            Share a gemstone variety, Rudraksha Mukhi or natural form, or request a personal consultation. Our Hubli desk will respond with piece-specific details, availability, or appointment slots.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className={`flex flex-col gap-6 rounded-sm border bg-light-surface-container-low p-6 sm:p-8 transition-colors duration-300 ${
            highlightActive
              ? 'border-light-primary ring-2 ring-antique-champagne/60'
              : 'border-antique-champagne'
          }`}
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-bold uppercase tracking-[1px] text-light-on-surface">
                Full name
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[15px] text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-bold uppercase tracking-[1px] text-light-on-surface">
                Mobile / WhatsApp number
              </span>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[15px] text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-bold uppercase tracking-[1px] text-light-on-surface">
                Enquiry or service focus
              </span>
              <select
                value={focus}
                onChange={(e) => setFocus(e.target.value as EnquiryFocus)}
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[15px] text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              >
                {ENQUIRY_FOCUS_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-bold uppercase tracking-[1px] text-light-on-surface">
                Preferred contact method
              </span>
              <select
                value={contactMethod}
                onChange={(e) => setContactMethod(e.target.value as ContactMethod)}
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[15px] text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              >
                {CONTACT_METHOD_OPTIONS.map((method) => (
                  <option key={method} value={method}>
                    {method}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {isConsultation && (
            <label className="flex flex-col gap-1.5 animate-nivira-enter">
              <span className="font-label text-[12px] font-bold uppercase tracking-[1px] text-light-on-surface">
                Preferred appointment window
              </span>
              <select
                value={preferredSlot}
                onChange={(e) => setPreferredSlot(e.target.value)}
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[15px] text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              >
                {TIME_SLOT_OPTIONS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </label>
          )}

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[12px] font-bold uppercase tracking-[1px] text-light-on-surface">
              Details or question
            </span>
            <textarea
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Mention a Mukhi count, gemstone variety, preferred consultation time, or question..."
              className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[15px] text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
            />
          </label>

          {error && (
            <p
              role="alert"
              className="rounded-sm border border-[#9A3412]/30 bg-[#9A3412]/5 px-4 py-2.5 font-body text-[14px] text-[#7C2D12]"
            >
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <button
              type="submit"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-sm border border-antique-champagne bg-light-primary px-6 py-3 font-label text-[12px] font-bold uppercase tracking-[1.2px] text-light-on-primary transition-colors duration-200 hover:bg-obsidian-brown focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-champagne"
            >
              Send Private Enquiry
            </button>

            <button
              type="button"
              onClick={() => setShowWhatsappDraft((prev) => !prev)}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-sm bg-light-secondary px-6 py-3 font-label text-[12px] font-bold uppercase tracking-[1.2px] text-light-on-secondary transition-colors duration-200 hover:bg-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-champagne"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Contact on WhatsApp</span>
            </button>
          </div>

          {showWhatsappDraft && (
            <div className="animate-nivira-enter rounded-sm border border-light-outline-variant bg-light-surface p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-[11px] font-bold uppercase tracking-[1.1px] text-light-secondary">
                  Prepared WhatsApp Message
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyWhatsapp(buildWhatsappMessage())}
                  className="inline-flex items-center gap-1.5 font-label text-[11px] font-bold uppercase tracking-[1px] text-light-primary hover:text-light-secondary"
                >
                  {whatsappCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="whitespace-pre-wrap font-body text-[13px] leading-relaxed text-light-on-surface-variant">
                {buildWhatsappMessage()}
              </pre>
            </div>
          )}

          {lastSubmitted && (
            <div
              role="status"
              className="animate-nivira-enter flex flex-col gap-3 border-t border-antique-champagne pt-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-display text-[22px] font-semibold text-light-primary">
                  Enquiry recorded for our Hubli desk.
                </span>
                <span className="font-mono text-[12px] text-light-secondary tabular-nums">
                  {lastSubmitted.refCode}
                </span>
              </div>
              <p className="font-body text-[15px] leading-relaxed text-light-on-surface-variant">
                Thank you, {lastSubmitted.name}. Your note regarding{' '}
                <strong className="font-bold text-light-on-surface">{lastSubmitted.focus}</strong>{' '}
                has been saved. We will reach out via {lastSubmitted.contactMethod} (
                {lastSubmitted.phone}) with piece-specific details or available appointment slots.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => handleCopyWhatsapp(buildWhatsappMessage(lastSubmitted))}
                  className="inline-flex items-center gap-1.5 font-label text-[11px] font-bold uppercase tracking-[1.1px] text-light-primary underline decoration-antique-champagne underline-offset-4 hover:text-light-secondary"
                >
                  {whatsappCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>WhatsApp Summary Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Summary for WhatsApp</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </form>

        {/* Local history drawer (only shown once at least one enquiry has been saved) */}
        {history.length > 0 && (
          <div className="border-t border-light-outline-variant pt-6">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-light-secondary">
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span className="font-label text-[11px] font-bold uppercase tracking-[1.2px]">
                  Recent Enquiries Saved on This Device
                </span>
              </div>
              <button
                type="button"
                onClick={handleClearHistory}
                className="inline-flex items-center gap-1.5 font-label text-[11px] uppercase tracking-[1px] text-light-on-surface-variant hover:text-light-primary transition-colors"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear</span>
              </button>
            </div>
            <div className="divide-y divide-light-outline-variant/80 border-y border-light-outline-variant/80">
              {history.map((item) => (
                <div
                  key={item.refCode}
                  className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex flex-col">
                    <span className="font-body text-[14px] font-bold text-light-on-surface">
                      {item.focus}
                    </span>
                    <span className="font-body text-[13px] text-light-on-surface-variant">
                      {item.name} · {item.contactMethod} · {item.submittedAt}
                    </span>
                  </div>
                  <span className="font-mono text-[12px] text-light-secondary tabular-nums">
                    {item.refCode}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
