// Generate complete HTML in both languages; no client-side translation or build dependencies.
import { readFile, writeFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';
import { locales, project, release, download, commands, publicVersion, dndProject, dndRelease, swadeProject, swadeName, swadeVersion, swadeRelease, platformDownloads } from '../content/site.mjs';
import { seoHead } from './seo.mjs';
import { buildMediaGuide } from './build-media-guide.mjs';
import { buildKnowledge } from './build-knowledge.mjs';
import { buildExamples } from './build-examples.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const media = JSON.parse(await readFile(resolve(root, 'content/media.json'), 'utf8'));
await buildMediaGuide(root, media);
const escape = (value) => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const exists = async (path) => { try { await access(resolve(root, path)); return true; } catch { return false; } };
const link = (url, text, cls = '') => `<a${cls ? ` class="${cls}"` : ''} href="${escape(url)}">${escape(text)}</a>`;
const heading = (label, title) => `<div class="section-heading"><p class="section-label">${escape(label)}</p><h2>${escape(title)}</h2></div>`;
const cards = (items, cls = '') => `<div class="focus-grid ${cls}">${items.map(([title, copy]) => `<article><h3>${escape(title)}</h3><p>${escape(copy)}</p></article>`).join('')}</div>`;
const steps = (items) => `<ol class="focus-grid beginner-grid setup-steps">${items.map(([title, copy], i) => `<li><span class="step-number">0${i + 1}</span><h3>${escape(title)}</h3><p>${escape(copy)}</p></li>`).join('')}</ol>`;
const downloads = locale => `<div class="platform-downloads" role="group" aria-label="${locale === 'en' ? 'Download for your platform' : 'Baixar para sua plataforma'}">${platformDownloads.map(([label, url]) => link(url, (label === 'Source code' && locale === 'pt' ? 'Código-fonte' : label) + ' ↓', 'button button-secondary')).join('')}</div>`;

async function figure(id, locale, hero = false) {
  const item = media.find(item => item.id === id);
  const t = locales[locale];
  const mediaFile = item.files?.[locale] || item.file;
  const ready = await exists(mediaFile);
  let visual;
  if (ready && item.type === 'image') {
    visual = `<img src="${mediaFile}" alt="${escape(item.alt[locale])}" width="${item.width}" height="${item.height}" ${hero ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  } else if (ready) {
    const hasPoster = await exists(item.poster);
    const tracks = [];
    for (const [lang, path] of Object.entries(item.captions)) {
      if (await exists(path)) tracks.push(`<track kind="captions" src="${path}" srclang="${locales[lang].lang}" label="${lang === 'en' ? 'English' : 'Português (Brasil)'}"${lang === locale ? ' default' : ''}>`);
    }
    visual = `<video controls playsinline preload="none" width="${item.width}" height="${item.height}" aria-label="${escape(item.alt[locale])}"${hasPoster ? ` poster="${item.poster}"` : ''}><source src="${mediaFile}" type="video/mp4">${tracks.join('')}<p>${escape(t.videoFallback)} ${link(mediaFile, t.videoDownload)}</p></video>`;
  } else {
    // Missing assets are intentional. Do not request nonexistent URLs or show broken media controls.
    visual = `<div class="media-placeholder" role="img" aria-label="${escape(t.mediaSoon + '. ' + item.alt[locale])}" style="--media-ratio:${item.width}/${item.height}">
      <span class="placeholder-corner" aria-hidden="true">${item.type === 'video' ? '▶' : '◇'} ${escape(t[item.type])}</span>
      <div class="placeholder-scene" aria-hidden="true"><span></span><span></span><span></span></div>
      <div class="placeholder-copy" aria-hidden="true"><span class="section-label">${escape(t.mediaSoon)}</span><strong>${escape(item.title[locale])}</strong><code>${escape(mediaFile)}</code><small>${item.width} × ${item.height}${item.type === 'video' ? ' · MP4' : ' · WebP'}</small></div>
    </div>`;
  }
  const transcript = ready && item.type === 'video' && await exists(item.transcripts[locale]) ? ` ${link(item.transcripts[locale], t.transcript, 'text-link')}` : '';
  const music = ready && item.music ? `<small class="media-credit">${t.musicCredit}: ${link(item.music.url, item.music.title + ' — ' + item.music.artist)} · ${link(item.music.licenseUrl, item.music.license)}</small>` : '';
  const fullSize = ready && item.type === 'image' ? link(mediaFile, t.builderViewFull, 'text-link') : '';
  return `<figure class="media-frame${hero ? ' media-frame--hero' : ''}" data-media="${id}" data-state="${ready ? 'ready' : 'placeholder'}">${visual}<figcaption><span>${escape(item.title[locale])}</span>${fullSize}${transcript}${music}</figcaption></figure>`;
}

async function sceneGallery(locale) {
  const item = media.find(item => item.id === 'dragon');
  if (!item) return '';
  const t = locales[locale];
  const path = item.files?.[locale] || item.file;
  const preview = await exists(path) ? `<img src="${path}" alt="" width="${item.width}" height="${item.height}" loading="lazy" decoding="async">` : '';
  return `<details class="scene-gallery"><summary>${preview}<span><strong>${escape(t.galleryTitle)}</strong><span>${escape(t.galleryCopy)}</span></span><span class="gallery-toggle" aria-hidden="true"></span></summary>${await figure('dragon', locale)}</details>`;
}

for (const [locale, t] of Object.entries(locales)) {
  const languagePath = locale === 'en' ? 'en' : 'pt-BR';
  const doc = (page) => `docs/${languagePath}/${page}.html`;
  const docs = `docs/${languagePath}/index.html`;
  const wiki = `wiki/${languagePath}/index.html`;
  const ai = `docs/${languagePath}/ai.html`;
  const file = (name) => `${project}/blob/main/${name}${t.suffix}.md`;
  const logo = '<img src="assets/icon.svg" alt="" width="40" height="40">';
  const html = `<!doctype html>
<!-- Adapted from Gravewright repository-site. See THIRD_PARTY_NOTICES.md. Generated by scripts/build.mjs. -->
<html lang="${t.lang}" class="no-js">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(t.title)}</title><meta name="description" content="${escape(t.description)}">
  <meta name="theme-color" content="#0b0d10">
  ${seoHead(locale, t, media, project, download)}
  <link rel="icon" href="assets/icon.svg" type="image/svg+xml"><link rel="stylesheet" href="styles.css"><link rel="stylesheet" href="knowledge.css">
  <script src="script.js" defer></script>
</head>
<body data-copy-label="${t.copy}" data-copied-label="${t.copied}" data-selected-label="${t.selected}" data-copied-message="${escape(t.copiedMessage)}" data-selected-message="${escape(t.selectedMessage)}">
<a class="skip-link" href="#main-content">${t.skip}</a>
<header class="site-header" data-header><div class="shell header-inner">
  <a class="brand" href="#top" aria-label="${t.home}"><span class="brand-icon">${logo}</span><span>Gravewright</span></a>
  <button class="menu-toggle" type="button" aria-controls="main-nav" aria-expanded="false" data-menu-toggle><span></span><span></span><span class="sr-only">${t.menu}</span></button>
  <nav class="main-nav" id="main-nav" aria-label="${t.navigation}" data-nav>
    ${link('#map-builder', t.nav[0])}${link('#release', t.nav[1])}${link('#install', t.nav[2])}${link(wiki, 'Wiki')}${link(docs, 'Docs')}
    <a class="language-link" href="${t.otherFile}" lang="${locale === 'en' ? 'pt-BR' : 'en'}" hreflang="${locale === 'en' ? 'pt-BR' : 'en'}" data-language>${t.otherLabel}</a>
    ${link(project, 'GitHub ↗', 'nav-button')}
  </nav>
</div></header>
<main id="main-content">
  <section class="hero shell" id="top">
    <div class="hero-copy"><p class="eyebrow">${t.eyebrow}</p><div class="hero-brand"><span class="hero-icon">${logo}</span><h1>Gravewright</h1></div>
      <p class="hero-lead">${t.lead}</p><p class="hero-meta">${t.intro}</p>
      ${downloads(locale)}
      <div class="hero-actions">${link('#map-builder', t.explore + ' →', 'text-link')}</div>
      <p class="download-hint">${t.downloadHint}</p><div class="quick-links">${link(release, t.notes + ' ↗')}${link(wiki, locale === 'en' ? 'Product wiki →' : 'Wiki do produto →')}${link(docs, locale === 'en' ? 'Developer docs →' : 'Docs para devs →')}</div>
      ${link('#extensions', t.systemHint, 'system-teaser')}
    </div>
    <aside class="hero-panel" aria-label="${t.panelAria}"><div class="panel-topline"><span>${t.panelLabel}</span><span class="status"><i></i> Alpha</span></div>
      <div class="platform-list">${t.pillars.map(([title, copy], i) => `<article><span>0${i+1}</span><div><h2>${title}</h2><p>${copy}</p></div></article>`).join('')}</div>
    </aside>
  </section>
  <section class="section shell builder-feature" id="map-builder">${heading(t.builderLabel, t.builderTitle)}
    <div class="section-copy"><p>${escape(t.builderCopy)}</p><div class="quick-links">${link(doc('map-builder'), t.builderGuide + ' ↗')}${link(doc('universal-vtt'), t.builderImportGuide + ' ↗')}</div></div>
    ${await figure('builder', locale)}${cards(t.builderSteps, 'beginner-grid')}
  </section>
  <div class="media-showcase shell">${await figure('table', locale, true)}</div>
  <section class="knowledge-entry shell" id="knowledge" aria-label="${locale === 'en' ? 'Wiki and documentation' : 'Wiki e documentação'}"><div class="kb-cards">
    <a class="kb-card" href="${wiki}"><span class="kb-card-label">01 / ${locale === 'en' ? 'For your group' : 'Para o seu grupo'} ↗</span><h3>${locale === 'en' ? 'Learn the tabletop.' : 'Conheça a mesa.'}</h3><p>${locale === 'en' ? 'Installation, campaigns, maps and running a session. Step-by-step product guides with real screenshots.' : 'Instalação, campanhas, mapas e condução de sessões. Guias de produto com passo a passo e capturas reais.'}</p></a>
    <a class="kb-card" href="${docs}"><span class="kb-card-label">02 / ${locale === 'en' ? 'For developers' : 'Para desenvolvedores'} ↗</span><h3>${locale === 'en' ? 'Build on Gravewright.' : 'Crie para o Gravewright.'}</h3><p>${locale === 'en' ? 'Architecture, development setup, APIs, SDK, tests and distribution. The project reference, directly on the site.' : 'Arquitetura, ambiente de desenvolvimento, APIs, SDK, testes e distribuição. A referência do projeto dentro do site.'}</p></a>
    <a class="kb-card" href="${ai}"><span class="kb-card-label">03 / ${locale === 'en' ? 'Practical AI guides' : 'Guias práticos de IA'} ↗</span><h3>${locale === 'en' ? 'Use AI with context.' : 'Use IA com contexto.'}</h3><p>${locale === 'en' ? 'Copy prompts for creating extensions, investigating bugs and writing tests, with concrete validation steps.' : 'Copie prompts para criar extensões, investigar bugs e escrever testes, com passos concretos de validação.'}</p></a>
  </div></section>
  <section class="section shell" id="about">${heading(t.aboutLabel, t.aboutTitle)}<div class="section-copy"><p>${t.aboutCopy}</p></div>${cards(t.features)}</section>
  <section class="section shell" id="experience">${heading(t.experienceLabel, t.experienceTitle)}<div class="section-copy"><p>${t.experienceCopy}</p></div>
    ${await figure('session', locale)}${await sceneGallery(locale)}<div class="focus-grid beginner-grid">${t.roles.map(([label, title, copy]) => `<article><span class="step-number">${label}</span><h3>${title}</h3><p>${copy}</p></article>`).join('')}</div>
  </section>
  <section class="section shell" id="characters">${heading(t.sheetsLabel, t.sheetsTitle)}<div class="section-copy"><p>${t.sheetsCopy}</p></div>
    <div class="sheet-options">${t.sheetOptions.map(([title, copy]) => `<article><h3>${escape(title)}</h3><p>${escape(copy)}</p></article>`).join('')}</div>
  </section>
  <section class="section shell" id="release">${heading(t.releaseLabel, t.releaseTitle)}<div class="section-copy"><p>${t.releaseCopy}</p>${link(release, t.notes + ' ↗', 'text-link')}</div>${await figure('procedural-040', locale)}${cards(t.releaseFeatures, 'release-feature-grid')}
    <div class="quick-links release-guides">${t.releaseGuides.map(([label, page]) => link(doc(page), label + ' ↗')).join('')}</div>
    <div class="release-media" role="group" aria-label="${escape(t.releaseMediaTitle)}">${(await Promise.all(['campaign', 'manager-032', 'mindmap-032', 'journal-032', 'progress-032', 'pdf-032'].filter(id => media.some(item => item.id === id)).map(id => figure(id, locale)))).join('')}</div>
  </section>
  <section class="section shell" id="install">${heading(t.installLabel, t.installTitle)}<div class="section-copy"><p>${t.installCopy}</p><p class="requirements-line">${t.requirement}</p></div>
    ${downloads(locale)}${steps(t.steps)}<div class="install-actions">${link(release, t.notes + ' ↗', 'button button-secondary')}<div class="runner-guides"><span>${escape(t.runnerGuide)}</span><div class="quick-links">${t.runnerGuides.map(([name, page]) => link(doc(page.replace(/\.md$/, '')), name + ' ↗')).join('')}</div></div></div>
    <aside class="hosting-note"><h3>${t.localTitle}</h3><p>${t.localCopy}</p>${link(doc('deployment'), t.deployment + ' ↗', 'text-link')}</aside>
    <div class="install-layout"><div class="install-copy"><p class="section-label">${t.sourceLabel}</p><h3>${t.sourceTitle}</h3><p>${t.sourceCopy}</p></div>
      <div class="terminal"><div class="terminal-header"><span>${t.sourceHeader}</span><button type="button" data-copy="source">${t.copy}</button></div>
      <pre tabindex="0"><code data-code="source">${escape(commands)}</code></pre><div class="terminal-footer"><a href="http://127.0.0.1:3000">http://127.0.0.1:3000</a></div></div>
    </div>
  </section>
  <section class="section shell" id="extensions">${heading(t.extensionsLabel, t.extensionsTitle)}<div class="section-copy"><p>${t.extensionsCopy}</p><div class="quick-links">${link('https://github.com/Gravewright/marketplace', t.marketplace + ' ↗')}${link(doc('api'), t.api + ' ↗')}${link(doc('modules'), t.modules + ' ↗')}</div></div>
    <div class="extension-grid">${t.extensionCards.map(([title, version, copy, url]) => `<article><div class="extension-heading"><h3>${escape(title)}</h3><span class="version-label">${escape(version)}</span></div><p>${escape(copy)}</p>${link(url, t.extensionAction + ' ↗', 'text-link')}</article>`).join('')}</div>
    <details class="system-example" id="systems"><summary><span><span class="section-label">${escape(t.systemLabel)}</span><strong>${escape(t.systemTitle)}</strong><span class="system-example-hint">${escape(t.systemDetails)}</span></span><span class="version-label">${escape(t.systemVersion)}</span><span class="gallery-toggle" aria-hidden="true"></span></summary>
    <article class="system-showcase">
      <div class="system-copy"><p class="section-label">${escape(t.systemLabel)}</p><div class="system-heading"><h3>${escape(t.systemTitle)}</h3><span class="version-label">${escape(t.systemVersion)}</span></div>
        <p>${escape(t.systemCopy)}</p><div class="system-actions">${link(dndProject, t.systemAction + ' ↗', 'button button-primary')}${link(dndRelease, t.systemDownload + ' ↗', 'text-link')}</div>
      </div>
      <dl class="system-facts">${t.systemFacts.map(([value, label]) => `<div><dt>${escape(label)}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl>
      <p class="system-note">${escape(t.systemNote)}</p>
    </article>
    ${await figure('sheet', locale)}
    ${media.some(item => item.id === 'compendium') ? await figure('compendium', locale) : ''}
    </details>
    <details class="system-example" id="savage-worlds"><summary><span><span class="section-label">${escape(t.swadeLabel)}</span><strong>${escape(swadeName)}</strong><span class="system-example-hint">${escape(t.swadeDetails)}</span></span><span class="version-label">${escape(swadeVersion)}</span><span class="gallery-toggle" aria-hidden="true"></span></summary>
    <article class="system-showcase">
      <div class="system-copy"><p class="section-label">${escape(t.swadeLabel)}</p><div class="system-heading"><h3>${escape(swadeName)}</h3><span class="version-label">${escape(swadeVersion)}</span></div>
        <p>${escape(t.swadeCopy)}</p><div class="system-actions">${link(swadeProject, t.swadeAction + ' ↗', 'button button-primary')}${link(swadeRelease, t.swadeDownload + ' ↗', 'text-link')}</div>
      </div>
      <dl class="system-facts">${t.swadeFacts.map(([value, label]) => `<div><dt>${escape(label)}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl>
      <p class="system-note">${escape(t.swadeNote)}</p>
    </article>
    </details>
    <div class="license-card"><span class="license-mark" aria-hidden="true">&lt;/&gt;</span><div><h3>${t.licenseTitle}</h3><p>${t.licenseCopy}</p>${link(file('LICENSING'), t.licensing + ' ↗', 'text-link')}</div></div>
  </section>
  <section class="section shell" id="questions">${heading(t.faqLabel, t.faqTitle)}<div class="faq-list">${t.faq.map(([q, a]) => `<details><summary>${escape(q)}</summary><p>${escape(a)}</p></details>`).join('')}</div></section>
  <section class="section shell" id="contribute">${heading(t.contributeLabel, t.contributeTitle)}<div class="contribute-layout"><p class="contribution-copy">${t.contributeCopy}</p><div class="resource-card">${link(file('CONTRIBUTING'), t.contribute + ' ↗')}${link(docs, t.documentation + ' ↗')}${link(project + '/issues', t.issues + ' ↗')}${link(file('SECURITY'), t.security + ' ↗')}</div></div></section>
  <section class="final-cta shell"><span class="hero-icon">${logo}</span><div><p class="section-label">${t.finalLabel}</p><h2>${t.finalTitle}</h2></div>${link('#install', t.download, 'button button-primary')}</section>
</main>
<footer class="site-footer"><div class="shell footer-inner"><div><a class="brand footer-brand" href="#top">Gravewright</a><p>${t.footer}</p></div><p>${publicVersion} · ${link(file('LICENSING'), locale === 'en' ? 'GPL-3.0-only + module permission' : 'GPL-3.0-only + permissão para módulos')}</p>${link('#top', t.top + ' ↑')}</div></footer>
<div class="toast" role="status" aria-live="polite" data-toast></div>
</body></html>
`;
  await writeFile(resolve(root, t.file), html);
  console.log(`Generated ${t.file}`);
}
await buildExamples(root);
await buildKnowledge(root);
