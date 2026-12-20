import type { Product } from '../types';

export function foldTurkish(input: string): string {
  return input
    .toLowerCase()
    .replace(/ç/g, 'c')
    .replace(/ğ/g, 'g')
    .replace(/ı/g, 'i')
    .replace(/İ/g, 'i')
    .replace(/i̇/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ş/g, 's')
    .replace(/ü/g, 'u')
    .replace(/â/g, 'a')
    .replace(/î/g, 'i')
    .replace(/û/g, 'u')
    .trim();
}

export interface SearchResult {
  product: Product;
  score: number;
  matchedCodes: string[];
}

export function searchProducts(
  products: Product[],
  query: string,
  options: {
    categoryId?: string;
    type?: 'all' | 'product' | 'system' | 'guide';
    tag?: string;
  } = {}
): SearchResult[] {
  const { categoryId, type = 'all', tag } = options;
  const trimmed = query.trim();
  const qFold = foldTurkish(trimmed);
  const tokens = qFold.split(/\s+/).filter(Boolean);

  const results: SearchResult[] = [];

  for (const p of products) {
    if (categoryId && categoryId !== 'all' && p.categoryId !== categoryId) continue;
    if (type !== 'all' && p.type !== type) continue;
    if (tag && !p.tags.includes(tag)) continue;

    if (tokens.length === 0) {
      results.push({ product: p, score: 1, matchedCodes: [] });
      continue;
    }

    let score = 0;
    const matchedCodes: string[] = [];

    // Page number direct search (e.g. "16", "s16", "sayfa 16")
    const pageNumMatch = qFold.match(/^(?:sayfa\s*|s\.?\s*|p)?(\d{1,3})$/);
    if (pageNumMatch && Number(pageNumMatch[1]) === p.page) {
      score += 120;
    }

    // Exact or partial product code match
    for (const code of p.codes) {
      const cf = foldTurkish(code);
      if (cf === qFold) {
        score += 200;
        matchedCodes.push(code);
      } else if (cf.includes(qFold) || tokens.some((t) => t.length >= 2 && cf.includes(t))) {
        score += 80;
        if (!matchedCodes.includes(code)) matchedCodes.push(code);
      }
    }

    const titleTrF = foldTurkish(p.titleTr);
    const titleEnF = foldTurkish(p.titleEn);
    const subF = foldTurkish(p.subGroup);

    // Every token must match somewhere in searchText
    const allTokensMatch = tokens.every((t) => p.searchText.includes(t));
    if (!allTokensMatch && score === 0) {
      continue;
    }

    if (allTokensMatch) {
      score += 20;
      if (titleTrF.includes(qFold) || titleEnF.includes(qFold)) score += 90;
      if (subF.includes(qFold)) score += 50;
      for (const t of tokens) {
        if (titleTrF.includes(t)) score += 25;
        if (titleEnF.includes(t)) score += 15;
        if (p.tags.some((tg) => foldTurkish(tg).includes(t))) score += 20;
      }
    }

    if (score > 0) {
      results.push({
        product: p,
        score,
        matchedCodes: matchedCodes.slice(0, 6),
      });
    }
  }

  results.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.product.page - b.product.page;
  });

  return results;
}
