import type { IconCategory } from '../types/wellness';
import { DUOTONE_ICON_CATALOG, type DuotoneIconMeta } from './iconCatalog';

export function normalizeQuery(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[\u200c\u064b-\u065f]/g, ' ')
    .replace(/\s+/g, ' ');
}

export function suggestIconsForQuery(
  rawQuery: string,
  limit = 8,
  catalog: DuotoneIconMeta[] = DUOTONE_ICON_CATALOG
): DuotoneIconMeta[] {
  const q = normalizeQuery(rawQuery);
  if (!q) {
    return [];
  }

  const tokens = q.split(' ').filter(Boolean);
  const scored: Array<{ meta: DuotoneIconMeta; score: number }> = [];

  for (const meta of catalog) {
    const faLabel = normalizeQuery(meta.labelFa);
    const enLabel = normalizeQuery(meta.labelEn);
    const faKeys = meta.keywordsFa.map(normalizeQuery);
    const enKeys = meta.keywordsEn.map(normalizeQuery);

    let score = 0;

    if (faLabel === q || enLabel === q) score += 120;
    else if (faLabel.startsWith(q) || enLabel.startsWith(q)) score += 80;
    else if (faLabel.includes(q) || enLabel.includes(q)) score += 55;

    for (const token of tokens) {
      if (token.length < 2) continue;
      if (faLabel.includes(token) || enLabel.includes(token)) {
        score += 32;
      }
      for (const kw of faKeys) {
        if (kw === token) score += 28;
        else if (kw.startsWith(token)) score += 20;
        else if (kw.includes(token)) score += 12;
      }
      for (const kw of enKeys) {
        if (kw === token) score += 28;
        else if (kw.startsWith(token)) score += 20;
        else if (kw.includes(token)) score += 12;
      }
    }

    if (score > 0) {
      scored.push({ meta, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.meta);
}

export function filterIcons(
  category: IconCategory | 'all',
  rawQuery: string,
  catalog: DuotoneIconMeta[] = DUOTONE_ICON_CATALOG
): DuotoneIconMeta[] {
  const byCategory =
    category === 'all' ? catalog : catalog.filter((item) => item.category === category);

  const q = normalizeQuery(rawQuery);
  if (!q) return byCategory;

  return suggestIconsForQuery(q, byCategory.length, byCategory);
}
