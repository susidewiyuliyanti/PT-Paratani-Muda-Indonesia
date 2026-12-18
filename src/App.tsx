import {ArrowRight, Download, MessageCircle} from 'lucide-react';
import {useState} from 'react';
import {BrandMark} from './components/BrandMark';
import {ContactRfqSection} from './components/ContactRfqSection';
import {Header} from './components/Header';
import {PriceListSection} from './components/PriceListSection';
import {ProductCatalogSection} from './components/ProductCatalogSection';
import {
  buildWhatsAppSyncUrl,
  COMPANY_INFO,
  Language,
  UI_COPY,
} from './data/parataniData';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([
    'Vanilla planifolia (Gourmet Beans)',
  ]);
  const [lobbyFailed, setLobbyFailed] = useState(false);

  const copy = UI_COPY[lang];
  const whatsappSyncUrl = buildWhatsAppSyncUrl(lang, selectedProducts);

  const handleToggleProduct = (productName: string) => {
    setSelectedProducts((prev) =>
      prev.includes(productName)
        ? prev.filter((item) => item !== productName)
        : [...prev, productName]
    );
  };

  const handleRemoveProduct = (productName: string) => {
    setSelectedProducts((prev) => prev.filter((item) => item !== productName));
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#0F1E2E]">
      <Header
        lang={lang}
        selectedCount={selectedProducts.length}
        onOpenRfq={scrollToContact}
      />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-8 pb-14 sm:pt-12 sm:pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Hero utility line: Origin marker + Bilingual EN/ID toggle */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E2E7EE]">
              <p className="text-xs sm:text-sm font-medium text-[#475569]">
                {copy.hero.kicker}
              </p>

              <div
                role="group"
                aria-label="Language switcher"
                className="inline-flex items-center p-1 bg-[#EAEFF5] rounded-lg"
              >
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    lang === 'en'
                      ? 'bg-white text-[#0C2338] shadow-xs'
                      : 'text-[#475569] hover:text-[#0C2338]'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang('id')}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    lang === 'id'
                      ? 'bg-white text-[#0C2338] shadow-xs'
                      : 'text-[#475569] hover:text-[#0C2338]'
                  }`}
                >
                  ID
                </button>
              </div>
            </div>

            {/* Hero Split Grid */}
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-center">
                <p className="font-display text-sm sm:text-base font-semibold text-[#1368A4] mb-3">
                  “{lang === 'en' ? COMPANY_INFO.taglineEn : COMPANY_INFO.taglineId}”
                </p>
                <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-tight text-[#0C2338] leading-[1.1] [text-wrap:balance]">
                  {copy.hero.title}
                </h1>
                <p className="mt-5 text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl">
                  {copy.hero.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={scrollToContact}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1368A4] hover:bg-[#0E4F7D] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1368A4]"
                  >
                    <span>{copy.hero.primaryCta}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <a
                    href={whatsappSyncUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#144535] hover:bg-[#0F3528] rounded-lg transition-colors duration-150 whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {lang === 'en' ? 'Sync to WhatsApp' : 'Sinkron ke WhatsApp'}
                    </span>
                  </a>

                  <a
                    href={COMPANY_INFO.documents.pricelistPdf}
                    download="PT_Paratani_Muda_Indonesia_Pricelist.pdf"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0C2338] bg-white border border-[#DCE2EA] hover:border-[#1368A4] hover:text-[#1368A4] rounded-lg transition-colors duration-150 whitespace-nowrap"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.hero.secondaryCta}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative h-full min-h-[280px] sm:min-h-[340px] rounded-xl overflow-hidden border border-[#E2E7EE] bg-[#0C2338]">
                  {lobbyFailed ? (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                      <BrandMark variant="light" className="h-24 w-24 mb-4" />
                      <p className="font-display text-lg font-semibold text-white">
                        {COMPANY_INFO.name}
                      </p>
                    </div>
                  ) : (
                    <img
                      src="/images/office-lobby.jpg"
                      alt="PT Paratani Muda Indonesia Corporate Office and Emblem"
                      referrerPolicy="no-referrer"
                      onError={() => setLobbyFailed(true)}
                      className="w-full h-full object-cover object-center"
                    />
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5">
                    <p className="text-xs sm:text-sm font-medium text-white">
                      {copy.hero.lobbyCaption}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 4-Column Full-Width Credential Strip */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white border border-[#E2E7EE] rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-[#E2E7EE]">
              {copy.metrics.map((metric) => (
                <div key={metric.label} className="p-5 sm:p-6">
                  <p className="text-xs font-medium text-[#64748B]">{metric.label}</p>
                  <p className="mt-1.5 font-mono text-base sm:text-lg font-semibold text-[#0C2338] tabular-nums">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Corporate Profile, Brand Logo Identity, Vision & Mission */}
        <section id="about" className="py-16 sm:py-20 bg-[#F7F8FA] border-t border-[#E2E7EE]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0C2338] mb-10 [text-wrap:balance]">
              {copy.about.sectionTitle}
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left Column: Executive Summary, Vision & Brand Logo Harmony */}
              <div className="lg:col-span-6 space-y-8">
                <div className="bg-white border border-[#E2E7EE] rounded-xl p-6 sm:p-8">
                  <h3 className="font-display text-lg font-bold text-[#0C2338]">
                    {copy.about.summaryTitle}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                    {copy.about.summaryText}
                  </p>

                  <div className="mt-6 pt-6 border-t border-[#E2E7EE]">
                    <h4 className="font-display text-base font-bold text-[#144535]">
                      {copy.about.visionTitle}
                    </h4>
                    <p className="mt-2 text-sm sm:text-base text-[#0C2338] leading-relaxed font-medium">
                      {copy.about.visionText}
                    </p>
                  </div>
                </div>

                {/* Official Logo Identity Showcase */}
                <div className="bg-white border border-[#E2E7EE] rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                  <div className="flex items-center gap-4 shrink-0">
                    <div className="h-20 w-20 rounded-xl bg-[#F7F8FA] border border-[#E2E7EE] flex items-center justify-center p-2.5">
                      <BrandMark variant="color" className="h-full w-full" />
                    </div>
                    <div className="h-20 w-20 rounded-xl bg-[#0C2338] flex items-center justify-center p-2.5">
                      <BrandMark variant="light" className="h-full w-full" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-display text-base font-bold text-[#0C2338]">
                      {copy.about.logoNoteTitle}
                    </h4>
                    <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                      {copy.about.logoNoteText}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Mission Pillars & Core Values */}
              <div className="lg:col-span-6 bg-white border border-[#E2E7EE] rounded-xl p-6 sm:p-8">
                <h3 className="font-display text-lg font-bold text-[#0C2338] mb-6">
                  {copy.about.missionTitle}
                </h3>

                <div className="divide-y divide-[#E2E7EE]">
                  {copy.about.missions.map((mission) => (
                    <div key={mission.code} className="py-4 first:pt-0 last:pb-0">
                      <h4 className="font-display text-base font-bold text-[#1368A4]">
                        {mission.code}
                      </h4>
                      <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                        {mission.text}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-[#E2E7EE]">
                  <p className="text-xs font-semibold text-[#64748B] mb-2">
                    {copy.about.valuesLabel}
                  </p>
                  <p className="font-display text-sm sm:text-base font-semibold text-[#0C2338]">
                    {copy.about.values.map((val, i) => (
                      <span key={val}>
                        {val}
                        {i < copy.about.values.length - 1 && (
                          <span className="mx-2 text-[#B58432]" aria-hidden="true">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Export Product Showcase */}
        <ProductCatalogSection
          lang={lang}
          selectedProducts={selectedProducts}
          onToggleProduct={handleToggleProduct}
        />

        {/* Complete Official FOB Price List & Commercial Terms */}
        <PriceListSection
          lang={lang}
          selectedProducts={selectedProducts}
          onToggleProduct={handleToggleProduct}
        />

        {/* Corporate Legality & Export RFQ Desk */}
        <ContactRfqSection
          lang={lang}
          selectedProducts={selectedProducts}
          onRemoveProduct={handleRemoveProduct}
        />
      </main>

      {/* Quiet Corporate Footer */}
      <footer className="bg-[#0C2338] text-white py-12 border-t border-[#163450]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/10">
            <div className="flex items-center gap-3.5">
              <BrandMark variant="light" className="h-10 w-10 shrink-0" />
              <div>
                <p className="font-display text-base font-bold tracking-tight text-white">
                  {COMPANY_INFO.name}
                </p>
                <p className="text-xs text-slate-300 mt-0.5">{copy.footer.tagline}</p>
              </div>
            </div>

            <nav
              aria-label="Footer Navigation"
              className="flex flex-wrap items-center gap-6 text-sm text-slate-300"
            >
              <a href="#about" className="hover:text-white transition-colors">
                {copy.nav.about}
              </a>
              <a href="#products" className="hover:text-white transition-colors">
                {copy.nav.products}
              </a>
              <a href="#pricelist" className="hover:text-white transition-colors">
                {copy.nav.pricelist}
              </a>
              <a href="#terms" className="hover:text-white transition-colors">
                {copy.nav.terms}
              </a>
              <a href="#contact" className="hover:text-white transition-colors">
                {copy.nav.contact}
              </a>
            </nav>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
            <p>
              © {new Date().getFullYear()} {COMPANY_INFO.name}. {copy.footer.rights}
            </p>
            <p className="font-mono tabular-nums">
              NIB {COMPANY_INFO.legality.nib} · {COMPANY_INFO.email}
            </p>
          </div>
        </div>
      </footer>

      {/* Persistent Direct WhatsApp Sync Action */}
      <a
        href={whatsappSyncUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={
          lang === 'en'
            ? 'Sync selected commodities directly to WhatsApp'
            : 'Sinkronkan komoditas pilihan langsung ke WhatsApp'
        }
        className="fixed bottom-4 right-4 z-40 h-11 px-4 inline-flex items-center gap-2 bg-[#144535] hover:bg-[#0F3528] text-white text-xs sm:text-sm font-semibold rounded-lg shadow-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#144535]"
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>
          {lang === 'en'
            ? selectedProducts.length > 0
              ? `WhatsApp Sync (${selectedProducts.length})`
              : 'WhatsApp Sync'
            : selectedProducts.length > 0
              ? `Sinkron WhatsApp (${selectedProducts.length})`
              : 'Sinkron WhatsApp'}
        </span>
      </a>
    </div>
  );
}
