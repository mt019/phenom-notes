// 手記是否開放搜尋引擎收錄。站主 2026-12-21 決定不開放：每一頁標 noindex，不產 sitemap，
// robots.txt 不宣告 sitemap。要重新開放時改成 true，並把 public/robots.txt 的 Sitemap 行與
// public/_headers 的 X-Robots-Tag 規則一併恢復（validate-build 會檢查三處一致）。
export const SITE_INDEXABLE = false;
