import {Check, Plus, Search, Sprout} from 'lucide-react';
import {useMemo, useState} from 'react';
import {
  Language,
  PRODUCT_SHOWCASE,
  ProductCategory,
  ProductShowcaseItem,
  UI_COPY,
} from '../data/parataniData';

interface ProductCatalogSectionProps {
  lang: Language;
  selectedProducts: string[];
  onToggleProduct: (productName: string) => void;
}

function ProductImage({
  item,
  displayName,
}: {
  item: ProductShowcaseItem;
  displayName: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full bg-[#EEF1F5] flex flex-col items-center justify-center p-6 text-center">
        <Sprout className="h-8 w-8 text-[#1368A4] mb-2" />
        <span className="text-xs font-medium text-[#475569]">{displayName}</span>
      </div>
    );
  }

  return (
    <img
      src={item.image}
      alt={displayName}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover scale-[1.07] ${
        item.imagePosition || 'object-center'
      } transition-transform duration-300 group-hover:scale-[1.11]`}
    />
  );
}

export function ProductCatalogSection({
  lang,
  selectedProducts,
  onToggleProduct,
}: ProductCatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [query, setQuery] = useState('');
  const copy = UI_COPY[lang].catalog;

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCT_SHOWCASE.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.nameId.toLowerCase().includes(q) ||
        item.origin.toLowerCase().includes(q) ||
        item.specifications.toLowerCase().includes(q) ||
        item.specificationsId.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, query]);

  return (
    <section id="products" className="py-16 sm:py-20 bg-white border-y border-[#E2E7EE]">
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

          <div className="relative w-full lg:w-80 shrink-0">
            <Search
              className="h-4 w-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
              aria-label={copy.searchPlaceholder}
              className="w-full h-11 pl-10 pr-4 text-sm bg-[#F7F8FA] border border-[#DCE2EA] rounded-lg text-[#0C2338] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#1368A4] focus:border-transparent"
            />
          </div>
        </div>

        {/* Interactive filter bar (buttons, no static pill clutter) */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F1F4F8] rounded-lg w-fit max-w-full mb-10">
          {copy.filters.map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-[#0C2338] shadow-xs'
                    : 'text-[#475569] hover:text-[#0C2338]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="py-14 px-6 text-center bg-[#F7F8FA] border border-[#E2E7EE] rounded-xl">
            <p className="text-sm text-[#475569] mb-4">{copy.emptyResult}</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setQuery('');
              }}
              className="px-4 py-2 text-sm font-semibold text-white bg-[#1368A4] hover:bg-[#0E4F7D] rounded-lg transition-colors cursor-pointer"
            >
              {copy.resetFilter}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((item) => {
              const displayName = lang === 'en' ? item.name : item.nameId;
              const displaySpecs =
                lang === 'en' ? item.specifications : item.specificationsId;
              const displayPrice =
                lang === 'id' && item.fobPriceId ? item.fobPriceId : item.fobPrice;
              const isSelected = selectedProducts.includes(item.name);

              return (
                <article
                  key={item.id}
                  className="group flex flex-col bg-[#F7F8FA] border border-[#E2E7EE] rounded-xl overflow-hidden transition-colors duration-150 hover:border-[#C7D3E0]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#E9EEF4]">
                    <ProductImage item={item} displayName={displayName} />
                  </div>

                  <div className="flex-1 p-6 flex flex-col justify-between gap-5">
                    <div>
                      <p className="text-xs font-medium text-[#64748B]">
                        {item.origin}
                        <span aria-hidden="true"> · </span>
                        <span>{copy.moqLabel}: {item.moq}</span>
                      </p>
                      <h3 className="mt-1.5 font-display text-lg font-bold text-[#0C2338] leading-snug">
                        {displayName}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                        {displaySpecs}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E2E7EE] flex items-center justify-between gap-4">
                      <div>
                        <span className="block text-xs text-[#64748B]">
                          {copy.fobLabel}
                        </span>
                        <span className="font-mono text-sm font-semibold text-[#144535] tabular-nums">
                          {displayPrice}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleProduct(item.name)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? 'bg-[#144535] text-white hover:bg-[#0F3528]'
                            : 'bg-white text-[#0C2338] border border-[#D4DCE6] hover:border-[#1368A4] hover:text-[#1368A4]'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{copy.addedQuote}</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{copy.addQuote}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
