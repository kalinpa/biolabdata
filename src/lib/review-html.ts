/** Small self-contained HTML pages for the owner's review tools (not part of the site UI). */
export function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function ownerPage(title: string, body: string, status = 200): Response {
  const html = `<!DOCTYPE html>
<html lang="bg"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>${esc(title)}</title>
<style>
body{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#f5f7fb;color:#0f172a;margin:0;padding:24px}
main{max-width:560px;margin:0 auto;background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:24px}
h1{font-size:20px;margin:0 0 12px}h2{font-size:16px;margin:24px 0 8px}p{line-height:1.5}
.link{word-break:break-all;background:#f1f5f9;border-radius:10px;padding:12px;font-family:ui-monospace,monospace;font-size:14px}
.btn{display:inline-block;border:0;border-radius:12px;padding:12px 18px;font-size:16px;font-weight:600;text-decoration:none;cursor:pointer;margin:8px 8px 0 0}
.blue{background:#1A61F5;color:#fff}.viber{background:#7360F2;color:#fff}.grey{background:#e2e8f0;color:#0f172a}.red{background:#fee2e2;color:#b91c1c}
.card{border:1px solid #e2e8f0;border-radius:12px;padding:12px;margin-top:8px}.muted{color:#64748b;font-size:14px}.stars{color:#f59e0b}
</style></head><body><main>${body}</main></body></html>`;
  return new Response(html, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
      'Referrer-Policy': 'no-referrer',
    },
  });
}

export const stars = (n: number) => '★'.repeat(n) + '☆'.repeat(Math.max(0, 5 - n));
