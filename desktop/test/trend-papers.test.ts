import { describe, expect, it } from 'vitest';
import { clipTrendPapers } from '../src/shared/trend-papers.js';

const mk = (title: string, abstract: string | null) => ({ title, abstract, url: null, published_at: null });

describe('clipTrendPapers', () => {
  it('title/abstract を上限内に切る', () => {
    const [p] = clipTrendPapers([mk('t'.repeat(501), 'a'.repeat(4001))]);
    expect(p.title.length).toBe(500);
    expect(p.abstract?.length).toBe(4000);
  });
  it('12 件まで、空タイトルは除く', () => {
    const r = clipTrendPapers([mk('  ', null), ...Array.from({ length: 20 }, (_, i) => mk(`t${i}`, null))]);
    expect(r.length).toBe(12);
    expect(r[0].title).toBe('t0');
  });
});
