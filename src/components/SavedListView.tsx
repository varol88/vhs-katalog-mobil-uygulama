import { useState } from 'react';
import {
  Bookmark,
  ClipboardList,
  Copy,
  Minus,
  Plus,
  Trash2,
  ChevronRight,
  Share2,
} from 'lucide-react';
import type { Product, SavedCodeItem } from '../types';

interface SavedListViewProps {
  favoriteProducts: Product[];
  savedCodes: SavedCodeItem[];
  onSelectProduct: (product: Product) => void;
  onRemoveFavorite: (productId: string) => void;
  onUpdateCodeQty: (code: string, delta: number) => void;
  onRemoveCode: (code: string) => void;
  onClearCodes: () => void;
  onShowToast: (msg: string) => void;
}

export function SavedListView({
  favoriteProducts,
  savedCodes,
  onSelectProduct,
  onRemoveFavorite,
  onUpdateCodeQty,
  onRemoveCode,
  onClearCodes,
  onShowToast,
}: SavedListViewProps) {
  const [subTab, setSubTab] = useState<'codes' | 'favorites'>('codes');

  const exportText = () => {
    const lines = [
      'VHS (Part of Yale) — Malzeme / Teklif Listesi',
      '-------------------------------------------',
      ...savedCodes.map(
        (item, idx) =>
          `${idx + 1}. ${item.code}${item.altCode ? ` (${item.altCode})` : ''} — ${item.quantity} Adet | ${item.productTitle} [S.${item.page}]`
      ),
    ];
    return lines.join('\n');
  };

  const handleCopyList = async () => {
    if (savedCodes.length === 0) return;
    try {
      await navigator.clipboard.writeText(exportText());
      onShowToast('Malzeme listesi panoya kopyalandı!');
    } catch {
      onShowToast('Kopyalama desteklenmiyor');
    }
  };

  const handleShareList = async () => {
    if (savedCodes.length === 0) return;
    const text = exportText();
    if (navigator.share) {
      try {
        await navigator.share({ title: 'VHS Malzeme Listesi', text });
        return;
      } catch {
        // fallback
      }
    }
    handleCopyList();
  };

  return (
    <div className="min-h-full bg-[#F4F6F9] pb-24">
      <div className="sticky top-0 z-20 bg-[#14171F] text-white px-4 pt-4 pb-3 shadow-md space-y-3">
        <h1 className="text-base font-extrabold flex items-center gap-2">
          <ClipboardList className="w-4 h-4 text-[#FFD100]" />
          Listem & Favoriler
        </h1>

        <div className="grid grid-cols-2 gap-1.5 bg-white/10 p-1 rounded-xl">
          <button
            onClick={() => setSubTab('codes')}
            className={`py-2 rounded-lg text-xs font-bold transition ${
              subTab === 'codes' ? 'bg-[#FFD100] text-[#14171F]' : 'text-slate-300'
            }`}
          >
            Teklif Listesi ({savedCodes.length})
          </button>
          <button
            onClick={() => setSubTab('favorites')}
            className={`py-2 rounded-lg text-xs font-bold transition ${
              subTab === 'favorites' ? 'bg-[#FFD100] text-[#14171F]' : 'text-slate-300'
            }`}
          >
            Favoriler ({favoriteProducts.length})
          </button>
        </div>
      </div>

      <div className="p-4 space-y-3">
        {subTab === 'codes' ? (
          savedCodes.length > 0 ? (
            <>
              {/* Export Action Bar */}
              <div className="flex gap-2">
                <button
                  onClick={handleCopyList}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#14171F] text-[#FFD100] text-xs font-extrabold shadow-sm active:scale-95 transition"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Listeyi Kopyala
                </button>
                <button
                  onClick={handleShareList}
                  className="flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-white border border-slate-200 text-slate-800 text-xs font-extrabold active:scale-95 transition"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  Paylaş
                </button>
                <button
                  onClick={onClearCodes}
                  className="p-2.5 rounded-xl bg-red-50 text-red-600 border border-red-200 active:scale-95 transition"
                  title="Listeyi Temizle"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Saved Code Items */}
              <div className="space-y-2.5">
                {savedCodes.map((item) => (
                  <div
                    key={item.code}
                    className="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-xs space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-mono-code text-xs font-extrabold bg-[#FFD100]/40 text-[#14171F] px-2 py-0.5 rounded-md">
                            {item.code}
                          </span>
                          {item.altCode && (
                            <span className="font-mono-code text-[11px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md">
                              {item.altCode}
                            </span>
                          )}
                          <span className="text-[10px] font-mono-code text-slate-400">
                            S.{item.page}
                          </span>
                        </div>
                        <p className="text-xs font-bold text-slate-900 mt-1 line-clamp-1">
                          {item.productTitle}
                        </p>
                        {item.details && (
                          <p className="text-[11px] font-mono-code text-slate-500 line-clamp-1 mt-0.5">
                            {item.details}
                          </p>
                        )}
                      </div>

                      <button
                        onClick={() => onRemoveCode(item.code)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <span className="text-[11px] font-semibold text-slate-500">Adet / Kutu</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onUpdateCodeQty(item.code, -1)}
                          className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-mono-code text-xs font-extrabold w-8 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateCodeQty(item.code, 1)}
                          className="w-7 h-7 rounded-lg bg-[#14171F] text-[#FFD100] flex items-center justify-center"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="bg-white rounded-2xl p-8 text-center border border-slate-200/80 space-y-2">
              <ClipboardList className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-sm font-extrabold text-slate-900">Teklif Listesi Boş</p>
              <p className="text-xs text-slate-500">
                Herhangi bir ürünün "Kodlar" sekmesinden <span className="font-bold">+</span>{' '}
                butonuna basarak sipariş veya teklif listesi oluşturabilirsiniz.
              </p>
            </div>
          )
        ) : favoriteProducts.length > 0 ? (
          <div className="space-y-2.5">
            {favoriteProducts.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-2xl p-3 border border-slate-200/80 shadow-xs flex items-center gap-3"
              >
                <button
                  onClick={() => onSelectProduct(p)}
                  className="flex items-center gap-3 flex-1 min-w-0 text-left"
                >
                  <img
                    src={p.thumb}
                    alt={p.titleTr}
                    className="w-14 h-16 rounded-xl object-cover object-top border border-slate-200 shrink-0"
                  />
                  <div className="min-w-0">
                    <span className="font-mono-code text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#FFD100]/40 text-[#14171F]">
                      S.{p.page}
                    </span>
                    <p className="text-xs font-extrabold text-slate-900 line-clamp-2 mt-1">
                      {p.titleTr}
                    </p>
                    <p className="text-[10px] text-slate-500 mt-0.5">{p.subGroup}</p>
                  </div>
                </button>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onRemoveFavorite(p.id)}
                    className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onSelectProduct(p)}
                    className="p-2 rounded-xl text-slate-500 hover:bg-slate-100"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-8 text-center border border-slate-200/80 space-y-2">
            <Bookmark className="w-10 h-10 text-slate-300 mx-auto" />
            <p className="text-sm font-extrabold text-slate-900">Favori Ürün Yok</p>
            <p className="text-xs text-slate-500">
              Sık kullandığınız ürünleri ürün detay ekranındaki yer imi simgesiyle kaydedebilirsiniz.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
