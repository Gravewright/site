import { presentation } from '../content/presentation.mjs';
export const escapeHtml = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
// Always expanded, server-rendered, and shared by home, downloads and safety-critical guides.
export function alphaNotice(locale, href, id) {
  const t = presentation[locale];
  return `<aside class="alpha-notice" aria-labelledby="${id}" data-alpha-notice><span class="alpha-icon" aria-hidden="true">!</span><div><h2 id="${id}">${escapeHtml(t.alphaTitle)}</h2>${t.alphaParagraphs.map(p=>`<p>${escapeHtml(p)}</p>`).join('')}<a href="${escapeHtml(href)}">${escapeHtml(t.compatibility)}</a></div></aside>`;
}
