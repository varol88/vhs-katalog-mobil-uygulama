import {
  Search,
  ChevronRight,
  Sparkles,
  BookOpen,
  Palette,
  FileText,
  Hash,
  Layers,
} from 'lucide-react';
import type { Category, Product } from '../types';
import { CategoryIcon } from './CategoryIcon';

interface HomeViewProps {
  meta: {
    totalPages: number;
    totalProducts: number;
    totalCodes: number;
  };
  categories: Category[];
  featuredProducts: Product[];
  onOpenSearch: (initialQuery?: string, categoryId?: string, tag?: string) => void;
  onSelectProduct: (product: Product) => void;
  onOpenCatalog: () => void;
  onOpenAboutColors: () => void;
}

const QUICK_FILTERS = [
  { label: '15 mm Eksen', query: '', tag: '15 mm Eksen' },
  { label: 'Yüksek Güvenlik', query: '', tag: 'Yüksek Güvenlik' },
  { label: '3-D Menteşe', query: '', tag: '3-D Ayarlı' },
  { label: 'Sürme TSS', query: 'TSS', tag: '' },
  { label: 'Kapı Kolu', query: '', cat: 'kollar' },
  { label: 'Barel', query: 'Barel', tag: '' },
  { label: 'Karşılık', query: '', cat: 'karsiliklar' },
  { label: '160 Kg', query: '', tag: '160 Kg' },
];

export function HomeView({
  meta,
  categories,
  featuredProducts,
  onOpenSearch,
  onSelectProduct,
  onOpenCatalog,
  onOpenAboutColors,
}: HomeViewProps) {
  return (
    <div className="pb-24 bg-[#F4F6F9] min-h-full">
      {/* Brand Hero Header */}
      <div className="bg-[#14171F] text-white px-4 pt-5 pb-6 rounded-b-[28px] shadow-lg relative overflow-hidden">
        {/* Subtle Yellow Accent Glow */}
        <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[#FFD100]/15 blur-2xl pointer-events-none" />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="px-2.5 py-1.5 rounded-xl bg-[#FFD100] text-[#14171F] font-black text-base tracking-wider leading-none shadow-sm">
              VHS
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-widest uppercase text-[#FFD100]">
                Part of Yale
              </p>
              <p className="text-xs font-medium text-slate-300 leading-tight">
                Pencere & Kapı Donanımları
              </p>
            </div>
          </div>

          <button
            onClick={onOpenCatalog}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-slate-200 transition active:scale-95"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#FFD100]" />
            {meta.totalPages} Sayfa
          </button>
        </div>

        {/* Search Launcher Bar */}
        <button
          onClick={() => onOpenSearch('')}
          className="mt-4 w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl bg-white text-left shadow-md active:scale-[0.99] transition"
        >
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <span className="text-xs text-slate-500 font-medium truncate">
            Ürün kodu, adı veya özellik ara (örn. 710A01NT, VGR, 160 Kg)...
          </span>
        </button>

        {/* Stats Strip */}
        <div className="grid grid-cols-3 gap-2 mt-4">
          <div className="bg-white/8 border border-white/10 rounded-2xl px-3 py-2.5">
            <div className="flex items-center gap-1.5 text-[#FFD100]">
              <Layers className="w-3.5 h-3.5" />
              <span className="font-mono-code text-sm font-extrabold">{categories.length}</span>
            </div>
            <p className="text-[10px] text-slate-400 mt-0.5 font-medium">Ana Kategori</p>
          </div>
          <div className="bg-white/8 border border-white/10 rounded-2xl px-3 py-2.5">
            <div className="flex items-center gap-1.5 text-[#FFD100]">
              <Hash className="w-3.5 h-3.5" />
              <span className="font-mono-code text-sm font-extrabold">{meta.totalCodes}+</span>
            </div>
            <p className="text-[10px] text-slate-400 mt-0.5 font-medium">Ürün Kodu</p>
          </div>
          <div className="bg-white/8 border border-white/10 rounded-2xl px-3 py-2.5">
            <div className="flex items-center gap-1.5 text-[#FFD100]">
              <FileText className="w-3.5 h-3.5" />
              <span className="font-mono-code text-sm font-extrabold">{meta.totalPages}</span>
            </div>
            <p className="text-[10px] text-slate-400 mt-0.5 font-medium">Katalog Sayfası</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 pt-4 space-y-5">
        {/* Quick Filter Chips */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Hızlı Özellik Filtreleri
            </h2>
          </div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {QUICK_FILTERS.map((f) => (
              <button
                key={f.label}
                onClick={() => onOpenSearch(f.query || '', f.cat, f.tag || undefined)}
                className="px-3.5 py-2 rounded-xl bg-white border border-slate-200/90 text-xs font-bold text-slate-800 whitespace-nowrap shadow-xs hover:border-[#14171F] active:scale-95 transition"
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* All 13 Product Categories */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
              Ürün Kategorileri ({categories.length})
            </h2>
            <button
              onClick={() => onOpenSearch('')}
              className="text-xs font-bold text-amber-600 hover:underline flex items-center"
            >
              Tümünü Ara
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onOpenSearch('', cat.id)}
                className="group text-left bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-xs hover:border-[#14171F] hover:shadow-md active:scale-[0.98] transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center shadow-xs"
                      style={{
                        backgroundColor: `${cat.color}20`,
                        color: cat.color === '#FFD100' ? '#B45309' : cat.color,
                      }}
                    >
                      <CategoryIcon name={cat.icon} className="w-5 h-5" />
                    </div>
                    <span className="font-mono-code text-[10px] font-bold text-slate-400">
                      S.{cat.pageStart}-{cat.pageEnd}
                    </span>
                  </div>
                  <h3 className="text-xs font-extrabold text-slate-900 leading-snug line-clamp-2">
                    {cat.nameTr}
                  </h3>
                  <p className="text-[10px] text-slate-500 mt-0.5 line-clamp-1">{cat.nameEn}</p>
                </div>

                <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-100">
                  <span className="text-[10px] font-semibold text-slate-500">
                    {cat.itemCount} ürün • {cat.codeCount} kod
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-900 group-hover:translate-x-0.5 transition" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Highlighted Popular Product Groups */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
              Öne Çıkan Ürün Grupları
            </h2>
          </div>
          <div className="space-y-2.5">
            {featuredProducts.map((p) => (
              <button
                key={p.id}
                onClick={() => onSelectProduct(p)}
                className="w-full text-left bg-white rounded-2xl p-3 border border-slate-200/80 shadow-xs hover:border-[#14171F] active:scale-[0.99] transition flex items-center gap-3"
              >
                <div className="w-16 h-16 rounded-xl bg-slate-50 border border-slate-200/70 overflow-hidden shrink-0">
                  <img
                    src={p.thumb}
                    alt={p.titleTr}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="px-1.5 py-0.5 rounded bg-[#FFD100]/40 text-[#14171F] font-mono-code text-[10px] font-bold">
                      S.{p.page}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-500 truncate">
                      {p.subGroup}
                    </span>
                  </div>
                  <h3 className="text-xs font-extrabold text-slate-900 line-clamp-2 mt-1 leading-snug">
                    {p.titleTr}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-1.5 overflow-hidden">
                    {p.codes.slice(0, 3).map((c) => (
                      <span
                        key={c}
                        className="font-mono-code text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
              </button>
            ))}
          </div>
        </div>

        {/* Helpful Technical Shortcuts */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            onClick={onOpenAboutColors}
            className="text-left bg-[#14171F] text-white rounded-2xl p-3.5 shadow-sm active:scale-[0.98] transition"
          >
            <Palette className="w-5 h-5 text-[#FFD100] mb-2" />
            <h3 className="text-xs font-extrabold">RAL Renk Skalası</h3>
            <p className="text-[10px] text-slate-400 mt-0.5">
              Beyaz, Kahve, Eloksal & RAL kodları (S.106)
            </p>
          </button>
          <button
            onClick={() => onOpenSearch('', 'cift-acilim', undefined)}
            className="text-left bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-xs active:scale-[0.98] transition"
          >
            <BookOpen className="w-5 h-5 text-amber-600 mb-2" />
            <h3 className="text-xs font-extrabold text-slate-900">Montaj & Bakım</h3>
            <p className="text-[10px] text-slate-500 mt-0.5">
              Uygulama diyagramları ve kurulum (S.7-11)
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}
