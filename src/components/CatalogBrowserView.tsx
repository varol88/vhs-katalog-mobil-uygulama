import { useMemo, useState } from 'react';
import { BookOpen, Maximize2, ArrowUpRight, Hash } from 'lucide-react';
import type { CatalogPage, Category, Product } from '../types';
import { ZoomImageModal } from './ZoomImageModal';

interface CatalogBrowserViewProps {
  pages: CatalogPage[];
  categories: Category[];
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export function CatalogBrowserView({
  pages,
  categories,
  products,
  onSelectProduct,
}: CatalogBrowserViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [pageJump, setPageJump] = useState('');
  const [activeZoomPage, setActiveZoomPage] = useState<number | null>(null);

  const productByPage = useMemo(
    () => new Map(products.map((p) => [p.page, p])),
    [products]
  );

  const filteredPages = useMemo(() => {
    if (selectedCategory === 'all') return pages;
    return pages.filter((p) => p.categoryId === selectedCategory);
  }, [pages, selectedCategory]);

  const activeZoomObj = activeZoomPage ? pages[activeZoomPage - 1] : null;

  const handlePageJump = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(pageJump, 10);
    if (!isNaN(num) && num >= 1 && num <= pages.length) {
      setActiveZoomPage(num);
      setPageJump('');
    }
  };

  return (
    <div className="min-h-full bg-[#F4F6F9] pb-24">
      {/* Sticky Header */}
      <div className="sticky top-0 z-20 bg-[#14171F] text-white px-4 pt-4 pb-3 shadow-md space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h1 className="text-base font-extrabold flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#FFD100]" />
            Görsel Katalog ({pages.length} Sayfa)
          </h1>

          {/* Direct Page Jump */}
          <form onSubmit={handlePageJump} className="flex items-center gap-1">
            <div className="relative">
              <Hash className="w-3 h-3 text-slate-400 absolute left-2 top-1/2 -translate-y-1/2" />
              <input
                type="number"
                min={1}
                max={pages.length}
                value={pageJump}
                onChange={(e) => setPageJump(e.target.value)}
                placeholder="Sayfa"
                className="w-20 pl-6 pr-2 py-1.5 rounded-lg bg-white/10 text-white placeholder:text-slate-400 text-xs font-mono-code font-bold focus:outline-none focus:ring-1 focus:ring-[#FFD100]"
              />
            </div>
            <button
              type="submit"
              className="px-2.5 py-1.5 rounded-lg bg-[#FFD100] text-[#14171F] text-xs font-extrabold"
            >
              Git
            </button>
          </form>
        </div>

        {/* Chapter Filter Pills */}
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap transition ${
              selectedCategory === 'all'
                ? 'bg-[#FFD100] text-[#14171F]'
                : 'bg-white/10 text-slate-300 hover:bg-white/20'
            }`}
          >
            Tümü (1-{pages.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap transition ${
                selectedCategory === cat.id
                  ? 'bg-[#FFD100] text-[#14171F]'
                  : 'bg-white/10 text-slate-300 hover:bg-white/20'
              }`}
            >
              {cat.nameTr} ({cat.pageStart}-{cat.pageEnd})
            </button>
          ))}
        </div>
      </div>

      {/* Pages Grid */}
      <div className="p-4 grid grid-cols-2 gap-3">
        {filteredPages.map((pg) => {
          const prod = productByPage.get(pg.page);
          return (
            <div
              key={pg.page}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden flex flex-col"
            >
              <button
                onClick={() => setActiveZoomPage(pg.page)}
                className="relative aspect-[3/4] bg-slate-50 overflow-hidden group"
              >
                <img
                  src={pg.thumb}
                  alt={pg.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition"
                />
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-lg bg-[#14171F]/90 text-[#FFD100] font-mono-code text-[10px] font-extrabold shadow-sm">
                  S.{pg.page}
                </span>
                <span className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-[#14171F]/80 text-white opacity-90">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </button>

              <div className="p-2.5 flex-1 flex flex-col justify-between gap-2">
                <p className="text-[11px] font-bold text-slate-900 line-clamp-2 leading-snug">
                  {pg.title}
                </p>
                {prod ? (
                  <button
                    onClick={() => onSelectProduct(prod)}
                    className="w-full flex items-center justify-center gap-1 py-1.5 px-2 rounded-xl bg-slate-100 hover:bg-[#FFD100] text-slate-800 hover:text-[#14171F] text-[10px] font-extrabold transition"
                  >
                    Özellikleri Gör
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                ) : (
                  <span className="text-[10px] font-semibold text-slate-400">
                    {pg.isDivider ? 'Bölüm Kapağı' : 'Bilgilendirme'}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {activeZoomObj && (
        <ZoomImageModal
          image={activeZoomObj.image}
          title={activeZoomObj.title}
          page={activeZoomObj.page}
          totalPages={pages.length}
          onClose={() => setActiveZoomPage(null)}
          onChangePage={(p) => setActiveZoomPage(p)}
        />
      )}
    </div>
  );
}
