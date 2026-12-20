import { useMemo, useRef } from 'react';
import {
  Search,
  X,
  SlidersHorizontal,
  ChevronRight,
  Clock,
  Tag,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import type { Category, Product } from '../types';
import { searchProducts } from '../utils/search';

interface SearchViewProps {
  products: Product[];
  categories: Category[];
  query: string;
  selectedCategory: string;
  selectedType: 'all' | 'product' | 'system' | 'guide';
  selectedTag: string;
  recentSearches: string[];
  onQueryChange: (q: string) => void;
  onCategoryChange: (catId: string) => void;
  onTypeChange: (t: 'all' | 'product' | 'system' | 'guide') => void;
  onTagChange: (tag: string) => void;
  onSelectProduct: (p: Product) => void;
  onCommitSearch: (q: string) => void;
  onClearRecent: () => void;
}

const POPULAR_QUERIES = [
  '710A01NT',
  'VGR',
  'VMK-1',
  'VTA25',
  '15 mm Eksen',
  '160 Kg',
  'TSS-130',
  'Damla',
  'Barel',
  'Cam Takozu',
];

const FEATURE_TAGS = [
  '15 mm Eksen',
  '30 mm Eksen',
  '40 mm Eksen',
  '25 mm Eksen',
  'Yüksek Güvenlik',
  'Standart Pin',
  '9 mm Kanal',
  '13 mm Kanal',
  'Zamak',
  'Alüminyum',
  '3-D Ayarlı',
  '130 Kg',
  '160 Kg',
  'RAL Renkli',
  'TBT',
  'Yarı Otomatik',
];

export function SearchView({
  products,
  categories,
  query,
  selectedCategory,
  selectedType,
  selectedTag,
  recentSearches,
  onQueryChange,
  onCategoryChange,
  onTypeChange,
  onTagChange,
  onSelectProduct,
  onCommitSearch,
  onClearRecent,
}: SearchViewProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const categoryMap = useMemo(
    () => new Map(categories.map((c) => [c.id, c])),
    [categories]
  );

  const results = useMemo(
    () =>
      searchProducts(products, query, {
        categoryId: selectedCategory,
        type: selectedType,
        tag: selectedTag || undefined,
      }),
    [products, query, selectedCategory, selectedType, selectedTag]
  );

  const hasActiveFilter =
    query.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedType !== 'all' ||
    selectedTag !== '';

  const handleResetFilters = () => {
    onQueryChange('');
    onCategoryChange('all');
    onTypeChange('all');
    onTagChange('');
  };

  return (
    <div className="flex flex-col min-h-full bg-[#F4F6F9] pb-24">
      {/* Sticky Search Header */}
      <div className="sticky top-0 z-20 bg-[#14171F] text-white px-4 pt-4 pb-3 shadow-md space-y-3">
        <div className="flex items-center justify-between">
          <h1 className="text-base font-extrabold tracking-tight flex items-center gap-2">
            <Search className="w-4 h-4 text-[#FFD100]" />
            Ürün & Kod Arama
          </h1>
          {hasActiveFilter && (
            <button
              onClick={handleResetFilters}
              className="flex items-center gap-1 text-[11px] font-bold text-[#FFD100] hover:underline"
            >
              <RotateCcw className="w-3 h-3" />
              Temizle
            </button>
          )}
        </div>

        {/* Search Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (query.trim()) onCommitSearch(query.trim());
            inputRef.current?.blur();
          }}
          className="relative"
        >
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            ref={inputRef}
            type="text"
            inputMode="search"
            enterKeyHint="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Kod (710A01NT, VGR), ürün adı, özellik veya sayfa..."
            className="w-full pl-10 pr-10 py-3 rounded-2xl bg-white text-slate-900 placeholder:text-slate-400 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#FFD100]"
          />
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full bg-slate-200 text-slate-600 hover:bg-slate-300"
              aria-label="Aramayı temizle"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </form>

        {/* Category Filter Pills */}
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          <button
            onClick={() => onCategoryChange('all')}
            className={`px-3 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap transition ${
              selectedCategory === 'all'
                ? 'bg-[#FFD100] text-[#14171F]'
                : 'bg-white/10 text-slate-300 hover:bg-white/20'
            }`}
          >
            Tüm Kategoriler
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap transition ${
                selectedCategory === cat.id
                  ? 'bg-[#FFD100] text-[#14171F]'
                  : 'bg-white/10 text-slate-300 hover:bg-white/20'
              }`}
            >
              {cat.nameTr}
            </button>
          ))}
        </div>
      </div>

      {/* Technical Feature Filter Strip */}
      <div className="px-4 pt-3 space-y-2.5">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase text-slate-500 shrink-0 mr-1">
            <SlidersHorizontal className="w-3 h-3" />
            Özellik:
          </span>
          {FEATURE_TAGS.map((tg) => {
            const active = selectedTag === tg;
            return (
              <button
                key={tg}
                onClick={() => onTagChange(active ? '' : tg)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap border transition ${
                  active
                    ? 'bg-[#14171F] text-[#FFD100] border-[#14171F]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                }`}
              >
                {tg}
              </button>
            );
          })}
        </div>

        {/* Type Filter Segmented Bar */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex gap-1 bg-white p-1 rounded-xl border border-slate-200/80">
            {(
              [
                ['all', 'Tümü'],
                ['product', 'Ürünler'],
                ['system', 'Sistemler'],
                ['guide', 'Kılavuz'],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                onClick={() => onTypeChange(k)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                  selectedType === k
                    ? 'bg-[#14171F] text-[#FFD100]'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          <span className="text-[11px] font-bold text-slate-500 shrink-0">
            {results.length} sonuç
          </span>
        </div>

        {/* Recent & Popular Suggestions when no active search */}
        {!hasActiveFilter && (
          <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80 space-y-3">
            {recentSearches.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-extrabold text-slate-600 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    Son Aramalar
                  </span>
                  <button
                    onClick={onClearRecent}
                    className="text-[10px] font-bold text-slate-400 hover:text-slate-700"
                  >
                    Temizle
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {recentSearches.map((r) => (
                    <button
                      key={r}
                      onClick={() => onQueryChange(r)}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700"
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <span className="text-[11px] font-extrabold text-slate-600 flex items-center gap-1 mb-1.5">
                <Sparkles className="w-3 h-3 text-amber-500" />
                Popüler Kod & Ürün Aramaları
              </span>
              <div className="flex flex-wrap gap-1.5">
                {POPULAR_QUERIES.map((pq) => (
                  <button
                    key={pq}
                    onClick={() => {
                      onQueryChange(pq);
                      onCommitSearch(pq);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-[#FFD100]/20 hover:bg-[#FFD100]/40 text-slate-900 font-mono-code text-[11px] font-bold transition"
                  >
                    {pq}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Results List */}
        {results.length > 0 ? (
          <div className="space-y-2.5 pt-1">
            {results.map(({ product, matchedCodes }) => {
              const cat = categoryMap.get(product.categoryId);
              const specPreview = Object.entries(product.specs).slice(0, 2);
              return (
                <button
                  key={product.id}
                  onClick={() => {
                    if (query.trim()) onCommitSearch(query.trim());
                    onSelectProduct(product);
                  }}
                  className="w-full text-left bg-white rounded-2xl p-3 border border-slate-200/80 shadow-xs hover:border-[#14171F] hover:shadow-md active:scale-[0.99] transition flex gap-3"
                >
                  <div className="w-20 h-24 rounded-xl bg-white border border-slate-200/80 overflow-hidden shrink-0 relative">
                    <img
                      src={product.thumb}
                      alt={product.titleTr}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                    <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-[#14171F]/90 text-[#FFD100] font-mono-code text-[9px] font-bold">
                      S.{product.page}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span
                          className="px-2 py-0.5 rounded-md text-[10px] font-bold"
                          style={{
                            backgroundColor: `${cat?.color || '#FFD100'}25`,
                            color: cat?.color === '#FFD100' ? '#92400E' : cat?.color || '#14171F',
                          }}
                        >
                          {cat?.nameTr || product.subGroup}
                        </span>
                        {product.type === 'system' && (
                          <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-slate-800 text-[#FFD100]">
                            SİSTEM
                          </span>
                        )}
                      </div>

                      <h3 className="text-xs font-extrabold text-slate-900 line-clamp-2 mt-1 leading-snug">
                        {product.titleTr}
                      </h3>

                      {/* Quick Spec Line */}
                      {specPreview.length > 0 && (
                        <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">
                          {specPreview.map(([k, v]) => `${k}: ${v}`).join(' • ')}
                        </p>
                      )}
                    </div>

                    {/* Matched or Sample Codes */}
                    <div className="flex items-center justify-between gap-2 mt-2">
                      <div className="flex flex-wrap gap-1 overflow-hidden">
                        {(matchedCodes.length > 0 ? matchedCodes : product.codes.slice(0, 3)).map(
                          (code) => (
                            <span
                              key={code}
                              className={`font-mono-code text-[10px] font-bold px-1.5 py-0.5 rounded ${
                                matchedCodes.includes(code)
                                  ? 'bg-[#FFD100] text-[#14171F]'
                                  : 'bg-slate-100 text-slate-700'
                              }`}
                            >
                              {code}
                            </span>
                          )
                        )}
                        {product.codes.length > 3 && matchedCodes.length === 0 && (
                          <span className="text-[10px] font-semibold text-slate-400 self-center">
                            +{product.codes.length - 3}
                          </span>
                        )}
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-8 text-center border border-slate-200/80 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto">
              <Tag className="w-6 h-6 text-slate-400" />
            </div>
            <div>
              <p className="text-sm font-extrabold text-slate-900">Sonuç Bulunamadı</p>
              <p className="text-xs text-slate-500 mt-1">
                "{query}" için eşleşen ürün veya kod bulunamadı. Farklı bir ürün kodu, kısa kod
                (VGR, VMK, VTA...) veya kategori seçmeyi deneyin.
              </p>
            </div>
            <button
              onClick={handleResetFilters}
              className="px-4 py-2 rounded-xl bg-[#14171F] text-[#FFD100] text-xs font-bold"
            >
              Filtreleri Sıfırla
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
