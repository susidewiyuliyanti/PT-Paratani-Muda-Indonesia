import {Check, Download, Plus} from 'lucide-react';
import {
  COMPANY_INFO,
  Language,
  OFFICIAL_PRICE_LIST,
  UI_COPY,
} from '../data/parataniData';

interface PriceListSectionProps {
  lang: Language;
  selectedProducts: string[];
  onToggleProduct: (productLabel: string) => void;
}

export function PriceListSection({
  lang,
  selectedProducts,
  onToggleProduct,
}: PriceListSectionProps) {
  const copy = UI_COPY[lang].pricelist;
  const termsCopy = UI_COPY[lang].terms;

  return (
    <section id="pricelist" className="py-16 sm:py-20 bg-[#F7F8FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0C2338] [text-wrap:balance]">
              {copy.title}
            </h2>
            <p className="mt-3 text-base text-[#475569] leading-relaxed">
              {copy.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={COMPANY_INFO.documents.pricelistPdf}
              download="PT_Paratani_Muda_Indonesia_Pricelist.pdf"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#144535] hover:bg-[#0F3528] rounded-lg transition-colors duration-150 whitespace-nowrap"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{copy.downloadPricelist}</span>
            </a>
            <a
              href={COMPANY_INFO.documents.comproPdf}
              download="PT_Paratani_Muda_Indonesia_Company_Profile.pdf"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0C2338] bg-white border border-[#DCE2EA] hover:border-[#1368A4] hover:text-[#1368A4] rounded-lg transition-colors duration-150 whitespace-nowrap"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{copy.downloadCompro}</span>
            </a>
          </div>
        </div>

        {/* Official 13-row FOB Price Table */}
        <div className="bg-white border border-[#E2E7EE] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#144535] text-white text-xs sm:text-sm font-semibold">
                  <th className="py-3.5 px-4 w-14 font-mono tabular-nums">{copy.cols.no}</th>
                  <th className="py-3.5 px-4">{copy.cols.product}</th>
                  <th className="py-3.5 px-4">{copy.cols.spec}</th>
                  <th className="py-3.5 px-4">{copy.cols.origin}</th>
                  <th className="py-3.5 px-4">{copy.cols.price}</th>
                  <th className="py-3.5 px-4">{copy.cols.moq}</th>
                  <th className="py-3.5 px-4 text-right">{copy.cols.action}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E7EE] text-sm">
                {OFFICIAL_PRICE_LIST.map((row) => {
                  const rowKey = `${row.productName} (${row.specification})`;
                  const isSelected = selectedProducts.includes(rowKey);

                  return (
                    <tr
                      key={row.no}
                      className="hover:bg-[#F7F8FA] transition-colors duration-100"
                    >
                      <td className="py-3.5 px-4 font-mono text-xs text-[#64748B] tabular-nums">
                        {String(row.no).padStart(2, '0')}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-[#0C2338]">
                        {row.productName}
                      </td>
                      <td className="py-3.5 px-4 text-[#475569]">{row.specification}</td>
                      <td className="py-3.5 px-4 text-[#475569] whitespace-nowrap">
                        {row.origin}
                      </td>
                      <td className="py-3.5 px-4 font-mono font-semibold text-[#144535] tabular-nums whitespace-nowrap">
                        {row.priceFob}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-[#475569] tabular-nums whitespace-nowrap">
                        {row.moq}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => onToggleProduct(rowKey)}
                          className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                            isSelected
                              ? 'bg-[#144535] text-white'
                              : 'bg-[#F1F4F8] text-[#0C2338] hover:bg-[#1368A4] hover:text-white'
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{copy.quoteRow}</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{copy.quoteRow}</span>
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Commercial Terms & Logistics */}
        <div id="terms" className="mt-14 pt-12 border-t border-[#E2E7EE]">
          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0C2338] mb-8">
            {termsCopy.title}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {termsCopy.items.map((item) => (
              <div
                key={item.code}
                className="bg-white border border-[#E2E7EE] rounded-xl p-6"
              >
                <h4 className="font-display text-base font-bold text-[#0C2338]">
                  {item.code}
                </h4>
                <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
