/** /bff/trends が受ける論文の上限（worker/src/http/schema.ts の TrendBodySchema と揃える） */
export const TREND_PAPER_MAX = 12;
export const TREND_TITLE_MAX = 500;
export const TREND_ABSTRACT_MAX = 4000;

export interface TrendPaperIn {
  title: string;
  abstract: string | null;
  url: string | null;
  published_at: string | null;
}

/**
 * 1 件の超過でリクエスト全体が 400 になりトレンド補完が落ちるのを防ぐ。
 * 上限内に切り、空タイトルの論文は送らない（FR-09 / C-07）
 */
export function clipTrendPapers(papers: TrendPaperIn[]): TrendPaperIn[] {
  return papers
    .map((p) => ({ ...p, title: p.title.trim().slice(0, TREND_TITLE_MAX) }))
    .filter((p) => p.title.length > 0)
    .slice(0, TREND_PAPER_MAX)
    .map((p) => ({
      ...p,
      abstract: p.abstract == null ? null : p.abstract.slice(0, TREND_ABSTRACT_MAX),
    }));
}
