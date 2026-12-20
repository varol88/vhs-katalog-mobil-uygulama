import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Check,
  Copy,
  Maximize2,
  Plus,
  Search,
  Share2,
  Sliders,
  Layers,
  Tag,
  Palette,
  ChevronRight,
  Info,
} from 'lucide-react';
import type { Category, ColorItem, Product, SavedCodeItem } from '../types';
import { foldTurkish } from '../utils/search';
import { ZoomImageModal } from './ZoomImageModal';

interface ProductDetailViewProps {
  product: Product;
  category?: Category;
  relatedProducts: Product[];
  colorScale: ColorItem[];
  totalPages: number;
  isFavorite: boolean;
  savedCodes: SavedCodeItem[];
  onBack: () => void;
  onToggleFavorite: (productId: string) => void;
  onAddCodeToList: (item: Omit<SavedCodeItem, 'quantity'>) => void;
  onSelectProduct: (product: Product) => void;
  onShowToast: (msg: string) => void;
}

export function ProductDetailView({
  product,
  category,
  relatedProducts,
  colorScale,
  totalPages,
  isFavorite,
  savedCodes,
  onBack,
  onToggleFavorite,
  onAddCodeToList,
  onSelectProduct,
  onShowToast,
}: ProductDetailViewProps) {
  const [zoomOpen, setZoomOpen] = useState(false);
  const [variantQuery, setVariantQuery] = useState('');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<'specs' | 'codes' | 'drawing'>('specs');

  const specEntries = Object.entries(product.specs);
  const hasColorCodes = useMemo(
    () =>
      product.codes.some((c) => c.endsWith('XX')) ||
      product.tags.includes('RAL Renkli') ||
      product.categoryId === 'kollar',
    [product]
  );

  const filteredVariants = useMemo(() => {
    const q = foldTurkish(variantQuery);
    if (!q) return product.variants;
    return product.variants.filter((v) =>
      foldTurkish(`${v.code} ${v.altCode} ${v.range} ${v.values} ${v.rals.join(' ')}`).includes(q)
    );
  }, [product.variants, variantQuery]);

  const savedCodeSet = useMemo(() => new Set(savedCodes.map((s) => s.code)), [savedCodes]);

  const handleCopy = async (text: string, label?: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCode(text);
      onShowToast(label || `${text} kopyalandı`);
      setTimeout(() => setCopiedCode(null), 1600);
    } catch {
      onShowToast('Kopyalama desteklenmiyor');
    }
  };

  const handleShareProduct = async () => {
    const lines = [
      `VHS (Part of Yale) — ${product.titleTr}`,
      `Kategori: ${category?.nameTr || product.subGroup} | Katalog Sayfa: ${product.page}`,
      ...specEntries.slice(0, 6).map(([k, v]) => `• ${k}: ${v}`),
      product.codes.length > 0 ? `Kodlar: ${product.codes.slice(0, 10).join(', ')}` : '',
    ].filter(Boolean);
    const shareText = lines.join('\n');

    if (navigator.share) {
      try {
        await navigator.share({ title: product.titleTr, text: shareText });
        return;
      } catch {
        // fallback to clipboard
      }
    }
    handleCopy(shareText, 'Ürün bilgileri panoya kopyalandı');
  };

  return (
    <div className="flex flex-col min-h-full bg-[#F4F6F9]">
      {/* Sticky Top Navigation */}
      <div className="sticky top-0 z-30 bg-[#14171F] text-white px-3 py-3 flex items-center justify-between gap-2 shadow-md">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 transition text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Geri
        </button>

        <div className="flex items-center gap-1.5 min-w-0">
          <span className="px-2 py-0.5 rounded-md bg-[#FFD100] text-[#14171F] font-mono-code text-[11px] font-bold shrink-0">
            S.{product.page}
          </span>
          <span className="text-xs font-semibold truncate text-slate-200">{product.subGroup}</span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => onToggleFavorite(product.id)}
            className={`p-2 rounded-xl transition active:scale-95 ${
              isFavorite ? 'bg-[#FFD100] text-[#14171F]' : 'bg-white/10 text-white hover:bg-white/20'
            }`}
            aria-label="Favorilere Ekle"
          >
            <Bookmark className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
          <button
            onClick={handleShareProduct}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 transition"
            aria-label="Paylaş"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="p-4 space-y-4 pb-24">
        {/* Hero Card with Catalog Page Preview */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="relative bg-slate-100 border-b border-slate-200/70">
            <img
              src={product.image}
              alt={product.titleTr}
              onClick={() => setZoomOpen(true)}
              className="w-full max-h-[300px] object-contain bg-white cursor-zoom-in"
            />
            <button
              onClick={() => setZoomOpen(true)}
              className="absolute bottom-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#14171F]/90 text-white text-xs font-semibold shadow-lg hover:bg-[#14171F] active:scale-95 transition backdrop-blur-sm"
            >
              <Maximize2 className="w-3.5 h-3.5 text-[#FFD100]" />
              Teknik Çizimi Büyüt
            </button>
            <div className="absolute top-3 left-3 flex items-center gap-1.5">
              <span
                className="px-2.5 py-1 rounded-lg text-[11px] font-bold shadow-sm"
                style={{
                  backgroundColor: category?.color || '#FFD100',
                  color: category?.color === '#FFD100' ? '#14171F' : '#FFFFFF',
                }}
              >
                {category?.nameTr || product.subGroup}
              </span>
              {product.type === 'system' && (
                <span className="px-2 py-1 rounded-lg bg-[#14171F] text-[#FFD100] text-[10px] font-bold">
                  SİSTEM ŞEMASI
                </span>
              )}
              {product.type === 'guide' && (
                <span className="px-2 py-1 rounded-lg bg-slate-800 text-white text-[10px] font-bold">
                  TEKNİK KILAVUZ
                </span>
              )}
            </div>
          </div>

          <div className="p-4">
            <h1 className="text-lg font-extrabold text-slate-900 leading-snug">
              {product.titleTr}
            </h1>
            <p className="text-xs font-medium text-slate-500 mt-1">{product.titleEn}</p>
            <p className="text-xs text-slate-600 leading-relaxed mt-2.5 bg-slate-50 rounded-xl p-3 border border-slate-100">
              {product.summaryTr}
            </p>

            {/* Technical Tags */}
            {product.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#14171F]/5 text-slate-800 text-[11px] font-semibold border border-slate-200/80"
                  >
                    <Tag className="w-3 h-3 text-amber-600" />
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Section Switcher Pills */}
        <div className="grid grid-cols-3 gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200/80 shadow-sm">
          <button
            onClick={() => setActiveSection('specs')}
            className={`py-2 px-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
              activeSection === 'specs'
                ? 'bg-[#14171F] text-[#FFD100] shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            Özellikler
          </button>
          <button
            onClick={() => setActiveSection('codes')}
            className={`py-2 px-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
              activeSection === 'codes'
                ? 'bg-[#14171F] text-[#FFD100] shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Kodlar ({product.codes.length})
          </button>
          <button
            onClick={() => setActiveSection('drawing')}
            className={`py-2 px-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
              activeSection === 'drawing'
                ? 'bg-[#14171F] text-[#FFD100] shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Maximize2 className="w-3.5 h-3.5" />
            Tam Sayfa
          </button>
        </div>

        {/* TAB 1: STRUCTURED TECHNICAL SPECIFICATIONS */}
        {activeSection === 'specs' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
              <div className="px-4 py-3 bg-slate-50 border-b border-slate-200/70 flex items-center justify-between">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <Info className="w-4 h-4 text-amber-500" />
                  Teknik Özellikler
                </h2>
                <span className="text-[11px] font-mono-code text-slate-500">
                  Sayfa {product.page}
                </span>
              </div>
              <div className="divide-y divide-slate-100">
                {specEntries.map(([label, value]) => (
                  <div key={label} className="px-4 py-3 flex items-start justify-between gap-4">
                    <span className="text-xs font-semibold text-slate-500 shrink-0">{label}</span>
                    <span className="text-xs font-bold text-slate-900 text-right">{value}</span>
                  </div>
                ))}
                <div className="px-4 py-3 flex items-start justify-between gap-4">
                  <span className="text-xs font-semibold text-slate-500 shrink-0">Bölüm</span>
                  <span className="text-xs font-bold text-slate-900 text-right">
                    {product.subGroup}
                  </span>
                </div>
                <div className="px-4 py-3 flex items-start justify-between gap-4">
                  <span className="text-xs font-semibold text-slate-500 shrink-0">Üretici</span>
                  <span className="text-xs font-bold text-slate-900 text-right">
                    VHS Plastik Metal (Part of Yale)
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Code Chips Preview */}
            {product.codes.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                    Katalog Ürün Kodları ({product.codes.length})
                  </h3>
                  <button
                    onClick={() => setActiveSection('codes')}
                    className="text-xs font-bold text-amber-600 hover:underline flex items-center gap-0.5"
                  >
                    Tabloyu Aç
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {product.codes.slice(0, 18).map((code) => (
                    <button
                      key={code}
                      onClick={() => handleCopy(code)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-[#FFD100]/30 border border-slate-200 text-slate-900 font-mono-code text-[11px] font-bold active:scale-95 transition"
                      title="Kodu kopyalamak için dokunun"
                    >
                      {code}
                      {copiedCode === code ? (
                        <Check className="w-3 h-3 text-emerald-600" />
                      ) : (
                        <Copy className="w-3 h-3 text-slate-400" />
                      )}
                    </button>
                  ))}
                  {product.codes.length > 18 && (
                    <button
                      onClick={() => setActiveSection('codes')}
                      className="px-3 py-1.5 rounded-xl bg-[#14171F] text-[#FFD100] text-[11px] font-bold"
                    >
                      +{product.codes.length - 18} kod daha
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* RAL Color Scale Helper when relevant */}
            {hasColorCodes && (
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-1.5 mb-2.5">
                  <Palette className="w-4 h-4 text-amber-500" />
                  RAL / Renk Kod Karşılıkları (XX)
                </h3>
                <p className="text-[11px] text-slate-500 mb-3">
                  Sonu <span className="font-mono-code font-bold text-slate-800">XX</span> ile biten
                  ürün kodlarında renk seçimi için aşağıdaki kodları kullanın:
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {colorScale.map((c) => (
                    <div
                      key={c.code}
                      className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-200/70"
                    >
                      <span
                        className="w-6 h-6 rounded-lg border border-slate-300 shrink-0 shadow-inner"
                        style={{ backgroundColor: c.hex }}
                      />
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-slate-900 truncate">
                          ({c.code}) {c.nameTr}
                        </p>
                        <p className="text-[10px] font-mono-code text-slate-500">{c.ral}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: VARIANT / PRODUCT CODES TABLE */}
        {activeSection === 'codes' && (
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
            <div className="p-3 border-b border-slate-200/70 bg-slate-50 space-y-2">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                  Ürün Varyantları & Ölçü Tablosu
                </h2>
                <span className="text-[11px] font-semibold text-slate-500">
                  {filteredVariants.length} satır
                </span>
              </div>
              {product.variants.length > 4 && (
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={variantQuery}
                    onChange={(e) => setVariantQuery(e.target.value)}
                    placeholder="Kod, ölçü veya özellik filtrele (örn. 1200, VGR, 9016)..."
                    className="w-full pl-8 pr-3 py-2 text-xs rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-[#14171F]"
                  />
                </div>
              )}
            </div>

            {filteredVariants.length > 0 ? (
              <div className="divide-y divide-slate-100">
                {filteredVariants.map((v, idx) => {
                  const inList = savedCodeSet.has(v.code);
                  return (
                    <div key={`${v.code}-${idx}`} className="p-3.5 hover:bg-slate-50/80 transition">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-mono-code text-xs font-extrabold text-slate-900 bg-[#FFD100]/35 px-2 py-0.5 rounded-md">
                              {v.code}
                            </span>
                            {v.altCode && (
                              <span className="font-mono-code text-[11px] font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200">
                                {v.altCode}
                              </span>
                            )}
                            {v.range && (
                              <span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md">
                                {v.range} mm
                              </span>
                            )}
                            {v.boxQty && (
                              <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                                Kutu: {v.boxQty} ad.
                              </span>
                            )}
                          </div>
                          {v.values && (
                            <p className="text-[11px] text-slate-600 font-mono-code mt-1.5 leading-relaxed break-words">
                              {v.values}
                            </p>
                          )}
                          {v.rals.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-1.5">
                              {v.rals.map((r) => (
                                <span
                                  key={r}
                                  className="text-[10px] font-mono-code px-1.5 py-0.5 rounded bg-slate-100 text-slate-600"
                                >
                                  {r}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            onClick={() => handleCopy(v.code)}
                            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 active:scale-95 transition"
                            title="Kodu Kopyala"
                          >
                            {copiedCode === v.code ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <button
                            onClick={() =>
                              onAddCodeToList({
                                code: v.code,
                                altCode: v.altCode,
                                productId: product.id,
                                productTitle: product.titleTr,
                                page: product.page,
                                details: v.range || v.values.slice(0, 60),
                              })
                            }
                            className={`p-2 rounded-xl active:scale-95 transition ${
                              inList
                                ? 'bg-emerald-600 text-white'
                                : 'bg-[#14171F] text-[#FFD100] hover:bg-slate-800'
                            }`}
                            title="Teklif / Malzeme Listesine Ekle"
                          >
                            {inList ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-6 text-center space-y-2">
                <p className="text-xs font-semibold text-slate-500">
                  {product.codes.length > 0
                    ? 'Filtreye uygun satır bulunamadı.'
                    : 'Bu sayfa görsel teknik şema / diyagram içermektedir.'}
                </p>
                <button
                  onClick={() => setZoomOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#14171F] text-[#FFD100] text-xs font-bold"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  Katalog Sayfasını Büyüt
                </button>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: FULL CATALOG PAGE */}
        {activeSection === 'drawing' && (
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-3 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-slate-700">
                Orijinal Katalog Sayfası (Sayfa {product.page})
              </p>
              <button
                onClick={() => setZoomOpen(true)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#FFD100] text-[#14171F] text-xs font-bold"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                Tam Ekran Yakınlaştır
              </button>
            </div>
            <img
              src={product.image}
              alt={product.titleTr}
              onClick={() => setZoomOpen(true)}
              className="w-full h-auto rounded-xl border border-slate-200 cursor-zoom-in"
            />
          </div>
        )}

        {/* Related Products in Same Category */}
        {relatedProducts.length > 0 && (
          <div className="space-y-2.5 pt-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-600 px-1">
              Aynı Kategorideki Diğer Ürünler
            </h3>
            <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
              {relatedProducts.slice(0, 8).map((rel) => (
                <button
                  key={rel.id}
                  onClick={() => onSelectProduct(rel)}
                  className="w-44 shrink-0 text-left bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden hover:border-[#14171F] active:scale-[0.98] transition"
                >
                  <div className="h-24 bg-white border-b border-slate-100 relative overflow-hidden">
                    <img
                      src={rel.thumb}
                      alt={rel.titleTr}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                    <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-[#14171F]/85 text-[#FFD100] font-mono-code text-[10px] font-bold">
                      S.{rel.page}
                    </span>
                  </div>
                  <div className="p-2.5">
                    <p className="text-[11px] font-bold text-slate-900 line-clamp-2 leading-snug">
                      {rel.titleTr}
                    </p>
                    <p className="text-[10px] text-slate-500 mt-1">
                      {rel.codes.length > 0 ? `${rel.codes.length} ürün kodu` : rel.subGroup}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {zoomOpen && (
        <ZoomImageModal
          image={product.image}
          title={product.titleTr}
          page={product.page}
          totalPages={totalPages}
          onClose={() => setZoomOpen(false)}
        />
      )}
    </div>
  );
}
