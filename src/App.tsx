import { useEffect, useMemo, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import {
  Home,
  Search,
  BookOpen,
  ClipboardList,
  Building2,
  Smartphone,
  Monitor,
  CheckCircle2,
} from 'lucide-react';
import rawCatalog from './data/catalog.json';
import type { CatalogData, Product, SavedCodeItem, TabKey } from './types';
import { HomeView } from './components/HomeView';
import { SearchView } from './components/SearchView';
import { CatalogBrowserView } from './components/CatalogBrowserView';
import { SavedListView } from './components/SavedListView';
import { AboutView } from './components/AboutView';
import { ProductDetailView } from './components/ProductDetailView';

const rawCatalogTyped = rawCatalog as unknown as CatalogData;
const catalog: CatalogData = {
  ...rawCatalogTyped,
  products: rawCatalogTyped.products.map((p) => ({
    ...p,
    image: p.image.replace(/^\//, './'),
    thumb: p.thumb.replace(/^\//, './'),
  })),
  pages: rawCatalogTyped.pages.map((pg) => ({
    ...pg,
    image: pg.image.replace(/^\//, './'),
    thumb: pg.thumb.replace(/^\//, './'),
  })),
};

const FEATURED_PAGES = [16, 47, 64, 72, 85, 109, 117];

function loadLS<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [desktopMobileFrame, setDesktopMobileFrame] = useState(true);

  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchCategory, setSearchCategory] = useState('all');
  const [searchType, setSearchType] = useState<'all' | 'product' | 'system' | 'guide'>('all');
  const [searchTag, setSearchTag] = useState('');

  // Persisted user lists
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    loadLS<string[]>('vhs_favorites', [])
  );
  const [savedCodes, setSavedCodes] = useState<SavedCodeItem[]>(() =>
    loadLS<SavedCodeItem[]>('vhs_saved_codes', [])
  );
  const [recentSearches, setRecentSearches] = useState<string[]>(() =>
    loadLS<string[]>('vhs_recent_searches', [])
  );

  const [toast, setToast] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isNative = Capacitor.isNativePlatform();

  // Configure native Android/iOS status bar & hardware back button
  useEffect(() => {
    if (!isNative) return;
    StatusBar.setStyle({ style: Style.Dark }).catch(() => {});
    StatusBar.setBackgroundColor({ color: '#14171F' }).catch(() => {});
  }, [isNative]);

  useEffect(() => {
    if (!isNative) return;
    const listenerPromise = CapApp.addListener('backButton', () => {
      if (selectedProduct) {
        setSelectedProduct(null);
      } else if (activeTab !== 'home') {
        setActiveTab('home');
      } else {
        CapApp.exitApp();
      }
    });
    return () => {
      listenerPromise.then((h) => h.remove()).catch(() => {});
    };
  }, [isNative, selectedProduct, activeTab]);

  useEffect(() => {
    try {
      localStorage.setItem('vhs_favorites', JSON.stringify(favoriteIds));
    } catch {
      // ignore storage errors
    }
  }, [favoriteIds]);

  useEffect(() => {
    try {
      localStorage.setItem('vhs_saved_codes', JSON.stringify(savedCodes));
    } catch {
      // ignore
    }
  }, [savedCodes]);

  useEffect(() => {
    try {
      localStorage.setItem('vhs_recent_searches', JSON.stringify(recentSearches));
    } catch {
      // ignore
    }
  }, [recentSearches]);

  useEffect(() => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [activeTab, selectedProduct?.id]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((cur) => (cur === msg ? null : cur));
    }, 2200);
  };

  const featuredProducts = useMemo(
    () =>
      FEATURED_PAGES.map((pg) => catalog.products.find((p) => p.page === pg)).filter(
        (p): p is Product => Boolean(p)
      ),
    []
  );

  const favoriteProducts = useMemo(
    () => catalog.products.filter((p) => favoriteIds.includes(p.id)),
    [favoriteIds]
  );

  const selectedCategoryObj = useMemo(
    () =>
      selectedProduct
        ? catalog.categories.find((c) => c.id === selectedProduct.categoryId)
        : undefined,
    [selectedProduct]
  );

  const relatedProducts = useMemo(
    () =>
      selectedProduct
        ? catalog.products.filter(
            (p) => p.categoryId === selectedProduct.categoryId && p.id !== selectedProduct.id
          )
        : [],
    [selectedProduct]
  );

  const handleOpenSearch = (initialQuery = '', categoryId?: string, tag?: string) => {
    setSelectedProduct(null);
    setSearchQuery(initialQuery);
    setSearchCategory(categoryId || 'all');
    setSearchTag(tag || '');
    setSearchType('all');
    setActiveTab('search');
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleToggleFavorite = (productId: string) => {
    setFavoriteIds((prev) => {
      if (prev.includes(productId)) {
        showToast('Favorilerden çıkarıldı');
        return prev.filter((id) => id !== productId);
      }
      showToast('Favorilere kaydedildi');
      return [productId, ...prev];
    });
  };

  const handleAddCodeToList = (item: Omit<SavedCodeItem, 'quantity'>) => {
    setSavedCodes((prev) => {
      const existing = prev.find((x) => x.code === item.code);
      if (existing) {
        showToast(`${item.code} adedi artırıldı (${existing.quantity + 1})`);
        return prev.map((x) => (x.code === item.code ? { ...x, quantity: x.quantity + 1 } : x));
      }
      showToast(`${item.code} teklif listesine eklendi`);
      return [{ ...item, quantity: 1 }, ...prev];
    });
  };

  const handleUpdateCodeQty = (code: string, delta: number) => {
    setSavedCodes((prev) =>
      prev
        .map((x) => (x.code === code ? { ...x, quantity: x.quantity + delta } : x))
        .filter((x) => x.quantity > 0)
    );
  };

  const handleRemoveCode = (code: string) => {
    setSavedCodes((prev) => prev.filter((x) => x.code !== code));
    showToast(`${code} listeden silindi`);
  };

  const handleClearCodes = () => {
    setSavedCodes([]);
    showToast('Teklif listesi temizlendi');
  };

  const handleCommitSearch = (q: string) => {
    const clean = q.trim();
    if (!clean) return;
    setRecentSearches((prev) => [clean, ...prev.filter((x) => x !== clean)].slice(0, 8));
  };

  const totalSavedBadge = savedCodes.length + favoriteIds.length;

  const navItems: { key: TabKey; label: string; icon: typeof Home; badge?: number }[] = [
    { key: 'home', label: 'Ana Sayfa', icon: Home },
    { key: 'search', label: 'Ürün Ara', icon: Search },
    { key: 'catalog', label: 'Katalog', icon: BookOpen },
    { key: 'saved', label: 'Listem', icon: ClipboardList, badge: totalSavedBadge },
    { key: 'about', label: 'VHS', icon: Building2 },
  ];

  return (
    <div
      className={
        isNative
          ? 'h-dvh w-full bg-[#14171F] flex flex-col overflow-hidden'
          : 'min-h-dvh w-full bg-[#0F1218] flex flex-col items-center justify-center md:py-5 md:px-4'
      }
      style={isNative ? { paddingTop: 'env(safe-area-inset-top)' } : undefined}
    >
      {/* Desktop-only top bar for toggling Mobile Frame vs Full Width */}
      {!isNative && (
        <div className="hidden md:flex items-center justify-between w-full max-w-[440px] mb-3 px-1 text-slate-300">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-[#FFD100] text-[#14171F] font-black text-xs">
              VHS
            </span>
            <span className="text-xs font-semibold text-slate-300">
              Mobil Katalog Uygulaması
            </span>
          </div>
          <button
            onClick={() => setDesktopMobileFrame((v) => !v)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-bold text-white transition"
          >
            {desktopMobileFrame ? (
              <>
                <Monitor className="w-3.5 h-3.5 text-[#FFD100]" />
                Geniş Ekran
              </>
            ) : (
              <>
                <Smartphone className="w-3.5 h-3.5 text-[#FFD100]" />
                Telefon Çerçevesi
              </>
            )}
          </button>
        </div>
      )}

      {/* Main Mobile App Container */}
      <div
        className={`relative w-full bg-[#F4F6F9] flex flex-col overflow-hidden transition-all duration-300 ${
          isNative
            ? 'h-full flex-1'
            : desktopMobileFrame
              ? 'h-dvh md:h-[844px] md:max-h-[calc(100dvh-70px)] md:max-w-[430px] md:rounded-[38px] md:shadow-[0_24px_80px_rgba(0,0,0,0.65)] md:border-[6px] md:border-[#232836]'
              : 'h-dvh md:h-[calc(100dvh-70px)] md:max-w-[920px] md:rounded-2xl md:shadow-2xl md:border md:border-white/10'
        }`}
      >
        {/* Scrollable Screen Content */}
        <div ref={scrollContainerRef} className="flex-1 overflow-y-auto app-scroll">
          {selectedProduct ? (
            <ProductDetailView
              product={selectedProduct}
              category={selectedCategoryObj}
              relatedProducts={relatedProducts}
              colorScale={catalog.colorScale}
              totalPages={catalog.meta.totalPages}
              isFavorite={favoriteIds.includes(selectedProduct.id)}
              savedCodes={savedCodes}
              onBack={() => setSelectedProduct(null)}
              onToggleFavorite={handleToggleFavorite}
              onAddCodeToList={handleAddCodeToList}
              onSelectProduct={handleSelectProduct}
              onShowToast={showToast}
            />
          ) : activeTab === 'home' ? (
            <HomeView
              meta={catalog.meta}
              categories={catalog.categories}
              featuredProducts={featuredProducts}
              onOpenSearch={handleOpenSearch}
              onSelectProduct={handleSelectProduct}
              onOpenCatalog={() => setActiveTab('catalog')}
              onOpenAboutColors={() => setActiveTab('about')}
            />
          ) : activeTab === 'search' ? (
            <SearchView
              products={catalog.products}
              categories={catalog.categories}
              query={searchQuery}
              selectedCategory={searchCategory}
              selectedType={searchType}
              selectedTag={searchTag}
              recentSearches={recentSearches}
              onQueryChange={setSearchQuery}
              onCategoryChange={setSearchCategory}
              onTypeChange={setSearchType}
              onTagChange={setSearchTag}
              onSelectProduct={handleSelectProduct}
              onCommitSearch={handleCommitSearch}
              onClearRecent={() => setRecentSearches([])}
            />
          ) : activeTab === 'catalog' ? (
            <CatalogBrowserView
              pages={catalog.pages}
              categories={catalog.categories}
              products={catalog.products}
              onSelectProduct={handleSelectProduct}
            />
          ) : activeTab === 'saved' ? (
            <SavedListView
              favoriteProducts={favoriteProducts}
              savedCodes={savedCodes}
              onSelectProduct={handleSelectProduct}
              onRemoveFavorite={handleToggleFavorite}
              onUpdateCodeQty={handleUpdateCodeQty}
              onRemoveCode={handleRemoveCode}
              onClearCodes={handleClearCodes}
              onShowToast={showToast}
            />
          ) : (
            <AboutView company={catalog.company} colorScale={catalog.colorScale} />
          )}
        </div>

        {/* Toast Notification */}
        {toast && (
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-40 px-4 py-2.5 rounded-2xl bg-[#14171F] text-white text-xs font-bold shadow-xl border border-[#FFD100]/40 flex items-center gap-2 whitespace-nowrap animate-fade-in">
            <CheckCircle2 className="w-4 h-4 text-[#FFD100] shrink-0" />
            {toast}
          </div>
        )}

        {/* Bottom Native Mobile Tab Navigation */}
        <nav
          className="shrink-0 bg-[#14171F] border-t border-white/10 px-2 pt-2 grid grid-cols-5 gap-1 z-30"
          style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))' }}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = !selectedProduct && activeTab === item.key;
            return (
              <button
                key={item.key}
                onClick={() => {
                  setSelectedProduct(null);
                  setActiveTab(item.key);
                }}
                className={`relative flex flex-col items-center justify-center py-1.5 rounded-xl transition active:scale-95 ${
                  isActive
                    ? 'bg-[#FFD100] text-[#14171F] shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <div className="relative">
                  <Icon className="w-5 h-5" />
                  {item.badge !== undefined && item.badge > 0 && (
                    <span
                      className={`absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full text-[9px] font-extrabold flex items-center justify-center ${
                        isActive
                          ? 'bg-[#14171F] text-[#FFD100]'
                          : 'bg-[#FFD100] text-[#14171F]'
                      }`}
                    >
                      {item.badge > 99 ? '99+' : item.badge}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-bold mt-0.5 leading-none">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
