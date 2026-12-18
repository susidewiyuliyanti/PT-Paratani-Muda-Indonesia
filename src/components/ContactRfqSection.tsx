import {Check, Copy, Mail, MessageCircle, X} from 'lucide-react';
import {FormEvent, useState} from 'react';
import {
  buildWhatsAppSyncUrl,
  COMPANY_INFO,
  Language,
  UI_COPY,
} from '../data/parataniData';

interface ContactRfqSectionProps {
  lang: Language;
  selectedProducts: string[];
  onRemoveProduct: (item: string) => void;
}

export function ContactRfqSection({
  lang,
  selectedProducts,
  onRemoveProduct,
}: ContactRfqSectionProps) {
  const copy = UI_COPY[lang].contact;

  const [buyerName, setBuyerName] = useState('');
  const [companyCountry, setCompanyCountry] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [preparedSummary, setPreparedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const buildSummaryText = () => {
    const commodities =
      selectedProducts.length > 0
        ? selectedProducts.map((p, idx) => `${idx + 1}. ${p}`).join('\n')
        : 'General Export Catalog Inquiry';
    return [
      `EXPORT RFQ — ${COMPANY_INFO.name}`,
      `Buyer Name: ${buyerName.trim()}`,
      `Company & Country: ${companyCountry.trim() || '-'}`,
      `Email: ${email.trim()}`,
      `WhatsApp / Phone: ${phone.trim()}`,
      '',
      'Selected Commodities:',
      commodities,
      '',
      'Volume / Destination / Packaging Notes:',
      notes.trim() || '-',
    ].join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const phoneDigits = phone.replace(/\D/g, '');

    if (!buyerName.trim()) {
      setErrorMsg(
        lang === 'en'
          ? 'Please enter your full name.'
          : 'Mohon isi nama lengkap Anda.'
      );
      return;
    }
    if (!emailValid) {
      setErrorMsg(
        lang === 'en'
          ? 'Please provide a valid business email address.'
          : 'Mohon masukkan alamat email bisnis yang valid.'
      );
      return;
    }
    if (phoneDigits.length < 7) {
      setErrorMsg(
        lang === 'en'
          ? 'Please provide a valid WhatsApp or telephone number.'
          : 'Mohon masukkan nomor WhatsApp atau telepon yang valid.'
      );
      return;
    }

    setPreparedSummary(buildSummaryText());
  };

  const handleCopy = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const liveWhatsappHref = buildWhatsAppSyncUrl(lang, selectedProducts, {
    buyerName,
    companyCountry,
    email,
    phone,
    notes,
  });

  const whatsappHref = preparedSummary
    ? `https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(preparedSummary)}`
    : liveWhatsappHref;

  const mailtoHref = preparedSummary
    ? `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
        `Export RFQ from ${buyerName.trim()} (${companyCountry.trim() || 'International Buyer'})`
      )}&body=${encodeURIComponent(preparedSummary)}`
    : `mailto:${COMPANY_INFO.email}`;

  return (
    <section id="contact" className="py-16 sm:py-20 bg-white border-t border-[#E2E7EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0C2338] [text-wrap:balance]">
            {copy.title}
          </h2>
          <p className="mt-3 text-base text-[#475569] leading-relaxed">
            {copy.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Corporate Legality & Direct Executive Contact */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#F7F8FA] border border-[#E2E7EE] rounded-xl p-6 sm:p-7">
              <h3 className="font-display text-lg font-bold text-[#0C2338] mb-5">
                {copy.legalityTitle}
              </h3>
              <dl className="space-y-4 text-sm">
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 pb-3 border-b border-[#E2E7EE]">
                  <dt className="text-[#64748B]">{copy.legalStatusLabel}</dt>
                  <dd className="font-semibold text-[#0C2338]">
                    {lang === 'en'
                      ? COMPANY_INFO.legality.legalStatusEn
                      : COMPANY_INFO.legality.legalStatusId}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 pb-3 border-b border-[#E2E7EE]">
                  <dt className="text-[#64748B]">{copy.nibLabel}</dt>
                  <dd className="font-mono font-semibold text-[#0C2338] tabular-nums">
                    {COMPANY_INFO.legality.nib}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#64748B]">{copy.taxLabel}</dt>
                  <dd className="font-mono font-semibold text-[#0C2338] tabular-nums">
                    {COMPANY_INFO.legality.taxNumber}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="bg-[#F7F8FA] border border-[#E2E7EE] rounded-xl p-6 sm:p-7">
              <h3 className="font-display text-lg font-bold text-[#0C2338] mb-5">
                {copy.directTitle}
              </h3>
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="text-xs text-[#64748B]">{copy.ownerLabel}</dt>
                  <dd className="mt-0.5 font-semibold text-[#0C2338]">
                    {COMPANY_INFO.owner}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#64748B]">{copy.whatsappLabel}</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`https://wa.me/${COMPANY_INFO.whatsappRaw}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono font-semibold text-[#1368A4] hover:underline tabular-nums"
                    >
                      {COMPANY_INFO.whatsappDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#64748B]">{copy.emailLabel}</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="font-medium text-[#1368A4] hover:underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#64748B]">{copy.websiteLabel}</dt>
                  <dd className="mt-0.5">
                    <a
                      href={COMPANY_INFO.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#0C2338] hover:text-[#1368A4] hover:underline"
                    >
                      {COMPANY_INFO.website}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#64748B]">{copy.officeLabel}</dt>
                  <dd className="mt-0.5 text-[#475569] leading-relaxed">
                    {COMPANY_INFO.address}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right: Interactive Export RFQ Form */}
          <div className="lg:col-span-7 bg-[#F7F8FA] border border-[#E2E7EE] rounded-xl p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-[#0C2338] mb-6">
              {copy.formTitle}
            </h3>

            {/* Selected commodities summary */}
            <div className="mb-6">
              <span className="block text-xs font-semibold text-[#475569] mb-2">
                {copy.selectedLabel} ({selectedProducts.length})
              </span>
              {selectedProducts.length === 0 ? (
                <p className="text-sm text-[#64748B] py-2.5 px-3.5 bg-white border border-dashed border-[#CBD5E1] rounded-lg">
                  {copy.noItemsSelected}
                </p>
              ) : (
                <ul className="divide-y divide-[#E2E7EE] bg-white border border-[#DCE2EA] rounded-lg">
                  {selectedProducts.map((item) => (
                    <li
                      key={item}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm text-[#0C2338]"
                    >
                      <span className="font-medium truncate">{item}</span>
                      <button
                        type="button"
                        onClick={() => onRemoveProduct(item)}
                        aria-label={`Remove ${item}`}
                        className="p-1 text-[#64748B] hover:text-[#DC2626] rounded cursor-pointer shrink-0"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="rfq-name"
                    className="block text-xs font-semibold text-[#334155] mb-1.5"
                  >
                    {copy.nameLabel} *
                  </label>
                  <input
                    id="rfq-name"
                    type="text"
                    required
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    className="w-full h-11 px-3.5 text-sm bg-white border border-[#DCE2EA] rounded-lg text-[#0C2338] focus:outline-none focus:ring-2 focus:ring-[#1368A4]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="rfq-company"
                    className="block text-xs font-semibold text-[#334155] mb-1.5"
                  >
                    {copy.companyLabel}
                  </label>
                  <input
                    id="rfq-company"
                    type="text"
                    value={companyCountry}
                    onChange={(e) => setCompanyCountry(e.target.value)}
                    className="w-full h-11 px-3.5 text-sm bg-white border border-[#DCE2EA] rounded-lg text-[#0C2338] focus:outline-none focus:ring-2 focus:ring-[#1368A4]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="rfq-email"
                    className="block text-xs font-semibold text-[#334155] mb-1.5"
                  >
                    {copy.emailInputLabel} *
                  </label>
                  <input
                    id="rfq-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-11 px-3.5 text-sm bg-white border border-[#DCE2EA] rounded-lg text-[#0C2338] focus:outline-none focus:ring-2 focus:ring-[#1368A4]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="rfq-phone"
                    className="block text-xs font-semibold text-[#334155] mb-1.5"
                  >
                    {copy.phoneLabel} *
                  </label>
                  <input
                    id="rfq-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full h-11 px-3.5 text-sm bg-white border border-[#DCE2EA] rounded-lg text-[#0C2338] focus:outline-none focus:ring-2 focus:ring-[#1368A4]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="rfq-notes"
                  className="block text-xs font-semibold text-[#334155] mb-1.5"
                >
                  {copy.notesLabel}
                </label>
                <textarea
                  id="rfq-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={copy.notesPlaceholder}
                  className="w-full p-3.5 text-sm bg-white border border-[#DCE2EA] rounded-lg text-[#0C2338] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#1368A4]"
                />
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="text-sm font-medium text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] px-3.5 py-2.5 rounded-lg"
                >
                  {errorMsg}
                </p>
              )}

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={liveWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#144535] hover:bg-[#0F3528] rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {lang === 'en'
                      ? 'Sync Directly to WhatsApp'
                      : 'Sinkron Langsung ke WhatsApp'}
                  </span>
                </a>

                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1368A4] hover:bg-[#0E4F7D] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  {lang === 'en' ? 'Prepare Email / Summary' : 'Siapkan Ringkasan Email'}
                </button>
              </div>
            </form>

            {preparedSummary && (
              <div className="mt-6 p-5 bg-white border border-[#144535]/25 rounded-xl space-y-4">
                <div className="flex items-start gap-2.5 text-sm font-medium text-[#144535]">
                  <Check className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <p>{copy.submitSuccess}</p>
                </div>

                <pre className="p-3.5 bg-[#F7F8FA] border border-[#E2E7EE] rounded-lg text-xs font-mono text-[#334155] whitespace-pre-wrap overflow-x-auto">
                  {preparedSummary}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#144535] hover:bg-[#0F3528] rounded-lg transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.sendWhatsapp}</span>
                  </a>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1368A4] hover:bg-[#0E4F7D] rounded-lg transition-colors"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.sendEmail}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0C2338] bg-[#F1F4F8] hover:bg-[#E2E7EE] rounded-lg transition-colors cursor-pointer"
                  >
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {copied
                        ? lang === 'en'
                          ? 'Copied'
                          : 'Tersalin'
                        : lang === 'en'
                          ? 'Copy Summary'
                          : 'Salin Ringkasan'}
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
