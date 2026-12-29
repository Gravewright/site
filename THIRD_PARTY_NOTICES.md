# Licensing and media attribution

New site code, copy and documentation are licensed under **GPL-3.0-only**; see [LICENSE](LICENSE). These terms do not replace the separate licenses of the template, music, application or SRD content described below.

## Product wiki and developer reference

The product wiki and AI workflow guides are original Gravewright documentation under GPL-3.0-only. `content/reference/` reproduces the public English and Portuguese project documentation from the Gravewright repository at the revision recorded in `content/reference/catalog.json`. The source project is GPL-3.0-only with the Gravewright Independent Module Permission; its exact licensing notices are retained in the reference snapshot and linked to their original files. This documentation copy does not change the licensing of independent extension packages.

The retained 0.3.0 `assets/wiki/` screenshots show the real interface in a disposable demonstration campaign. They use synthetic data and assets already published for the site, with no operator files, proprietary catalogs or rulebook text. Interface language, provenance and asset sources are documented in [assets/wiki/README.md](assets/wiki/README.md). Captures retain their actual version captions.

## Current 0.3.2 media

The current homepage screenshots and showcase recording show the real published **Gravewright VTT 0.3.2**, revision [`04f0c1ee48341f2cfd3d47418138d3380db7ea2e`](https://github.com/Gravewright/gravewright/tree/04f0c1ee48341f2cfd3d47418138d3380db7ea2e). They use isolated fictional campaign data, the original Moonfall demonstration artwork already listed below and an original flat demonstration PDF. The application renders all interface elements; no interface was generated or composited. The new recording is silent, with English and Portuguese captions and transcripts. The soundtrack attribution below applies to the preserved historical 0.2.1 recording. Link sharing uses `assets/images/gravewright-share-dragon.jpg`, a byte-identical copy of the original dragon artwork derivative `assets/images/gravewright-social-v3.jpg`. The earlier thumbnail URL `assets/images/gravewright-social-032.jpg` also serves this dragon illustration; its former tabletop JPEG is preserved as `assets/images/tabletop-preview-032.jpg` with its provenance and original hash.

See the application's [0.3.2 licensing policy](https://github.com/Gravewright/gravewright/blob/v0.3.2/LICENSING.md), [module permission](https://github.com/Gravewright/gravewright/blob/v0.3.2/LICENSE-EXCEPTION), [third-party notices](https://github.com/Gravewright/gravewright/blob/v0.3.2/THIRD_PARTY_NOTICES.md), [demo provenance](assets/demo/README.md) and [wiki capture provenance](assets/wiki/README.md). Earlier media and their notices remain preserved with their original versions.

## Runnable developer examples

The four original package-variant examples under `assets/examples/packages/`, Blueprint fixtures/checker under `assets/examples/blueprints/`, and compendium examples under `assets/examples/compendiums/` use the site's GPL-3.0-only license. Complete GPL license text accompanies the package ZIPs and Blueprint bundle. The thirteen independently authored surface example packages under `assets/examples/surfaces/` are explicitly offered under MIT, as recorded by each manifest and complete `LICENSE.txt`; preserve those notices when copying them. The host runtime itself retains its project license and Independent Module Permission.

The two new developer-example screenshots show actual installed sample packages on a disposable 0.3.0 host, using an original synthetic grid and fictional data. See [capture provenance and hashes](assets/examples/previews/README.md). No signing keys, rulebook content or operator files accompany the examples.

## Implementation tutorials and distribution tools

The 29 new English/Portuguese implementation articles are original site documentation under **GPL-3.0-only**. Their 22 source projects are generated from `content/tutorial-*.mjs` into `assets/tutorials/`; the manifest and license supplied with each individual project determine that project's terms. The 21 independently authored tutorial projects declare **MIT** and include the full MIT notice. The original offline `assets/tutorials/distribution/sign_catalog.py` helper is also offered under MIT, Copyright (c) 2026 Gravewright contributors; the [complete MIT grant](assets/tutorials/example.sheet-name/LICENSE.txt) applies to that helper as well. It uses the existing host dependency `cryptography`, which is not vendored into the static website. The helper's deterministic self-test uses public synthetic key material; no production private key or publisher credentials are distributed.

The integrated **Complete Example Expedition** project (`assets/tutorials/complete-expedition/`) is **GPL-3.0-only**. Its working actor/token sheet derives from the earlier GPL Example Expedition package. Its original compendium JSON derives from the MIT Beacon Expedition Library teaching example; the complete original MIT copyright/permission notice is retained separately in `MIT-COMPENDIUM.txt`, and `THIRD_PARTY_NOTICES.txt` records that provenance. The complete GPL license accompanies the system ZIP. Combining those sources does not remove their notices or change the site's older Apache, music, application or SRD attributions.

The current capability reference, contract snapshot, project documentation and Map Builder fixtures target the public **Gravewright 0.3.2** source at revision [`04f0c1ee48341f2cfd3d47418138d3380db7ea2e`](https://github.com/Gravewright/gravewright/tree/04f0c1ee48341f2cfd3d47418138d3380db7ea2e), recorded in `content/extension-contracts.json` and `content/reference/catalog.json`. Earlier runnable tutorials retain their declared **0.3.0** baseline and source revision **23ea61b8efb566cad0e3359489b0dad45e214906**; refreshing the reference does not imply those packages implement every newer API. This does not vendor the host runtime or grant rights to unrelated RPG material. Tutorials use original fictional data and authorized public APIs. They include no proprietary catalogs, rulebook text, authorization messages, operator files or campaign credentials.

Captures reused by the tutorials keep their application version, interface-language captions and [existing provenance](assets/examples/previews/README.md). A screenshot demonstrates its identified workflow, not every recipe or API in the surrounding guide. Any added captures must record their real source, synthetic data and hashes; do not relabel historical screenshots as validation of a newer host. Test outcomes and native/browser verification are separate from licensing and source attribution.

## Inherited template

This site adapts the Gravewright `repository-site` template supplied with the legacy repository. Its dark/gold palette, grid background, header, cards, media frames and base responsive styles were retained and extended. Product copy, bilingual pages, navigation, clipboard behavior, media rendering and accessibility checks were updated for the current product.

The inherited template and unchanged `assets/icon.svg` retain their **Apache-2.0** terms. Copyright 2026 Gravewright contributors. The original [license](licenses/Apache-2.0.txt) and [notice](licenses/ORIGINAL-NOTICE) are preserved. That historical notice describes the legacy distribution; its listed dependencies are not bundled into this website.

## Application captures and SRD content

The new product screenshots and the application portion of `assets/videos/gravewright-universal-021-showcase.mp4` were captured from the real **Gravewright VTT 0.2.1** application, using an isolated demonstration database, fictional campaigns and **Translator 0.1.2**. Gravewright is a universal VTT; the recording leads with shared tabletop tools and includes a brief example of the optional **DnD 5e SRD 0.1.0** system. The system examples have their own images, described below. English and Portuguese screenshots show their respective interfaces, with fictional campaign and map names retained in English. The underlying application UI was captured in the browser; it was not generated as an image. The secondary Dragon’s Legacy gallery preserves the earlier supplied tabletop capture (`assets/images/table-overview.webp`); that image is not presented as a new 0.2.1 capture.

### System examples

The DnD 5e SRD sheet, monster and compendium images show the published **DnD 5e SRD 0.3.0**, and the Savage Worlds image shows the published **Savage Worlds Compatibility Package for Gravewright 0.2.0**. Both were captured on 27 December 2026 in **Gravewright VTT 0.4.6** with **Translator 0.1.8**, in an isolated fictional campaign with the original map and portraits of this site.

This game references the Savage Worlds game system, available from Pinnacle Entertainment Group at www.peginc.com. Savage Worlds and all associated logos and trademarks are copyrights of Pinnacle Entertainment Group. Used with permission. Pinnacle makes no representation or warranty as to the quality, viability, or suitability for purpose of this product.

Gravewright's application license and Independent Module Permission are documented in its [0.2.1 licensing policy](https://github.com/Gravewright/gravewright/blob/v0.2.1/LICENSING.md) and [module exception](https://github.com/Gravewright/gravewright/blob/v0.2.1/LICENSE-EXCEPTION). The application has its own [third-party notices](https://github.com/Gravewright/gravewright/blob/v0.2.1/THIRD_PARTY_NOTICES.md).

DnD 5e SRD's original extension code uses the **MIT License**. Its licensed SRD-derived content uses **Creative Commons Attribution 4.0 International**, with the required Wizards of the Coast SRD attribution in the extension's notices. The extension also preserves the MIT notice for adapted Foundry data representations. Consult the tagged [extension license](https://github.com/Gravewright/dnd-srd-5e/blob/v0.1.0/LICENSE.md), [SRD notices](https://github.com/Gravewright/dnd-srd-5e/blob/v0.1.0/NOTICE.md), [content policy](https://github.com/Gravewright/dnd-srd-5e/blob/v0.1.0/CONTENT_POLICY.md) and [Foundry data license](https://github.com/Gravewright/dnd-srd-5e/blob/v0.1.0/compendiums/FOUNDRY-DATA-LICENSE.txt). The 20 compendium packs are selected licensed collections, rather than every published D&D book.

This work includes material taken from the System Reference Document 5.1 (“SRD 5.1”) by Wizards of the Coast LLC and available at [the official SRD resource](https://dnd.wizards.com/resources/systems-reference-document). The SRD 5.1 is licensed under the [Creative Commons Attribution 4.0 International License](https://creativecommons.org/licenses/by/4.0/legalcode).

This work includes material from the System Reference Document 5.2.1 (“SRD 5.2.1”) by Wizards of the Coast LLC, available at [D&D Beyond's SRD page](https://www.dndbeyond.com/srd). The SRD 5.2.1 is licensed under the [Creative Commons Attribution 4.0 International License](https://creativecommons.org/licenses/by/4.0/legalcode).

Changes shown here include selected compendium data converted into Gravewright documents and original interface translations. The website presents that material in screenshots and an edited product recording. The complete transformation and provenance details remain in the extension's linked notices.

The new map, character portraits and illustrated poster are original demonstration assets described below. Wizards of the Coast or Foundry artwork was not used to create those illustrations. Application screenshots depict Gravewright's interface.

## Map Builder 0.3.0 capture

`assets/images/map-builder-nodes-030.webp` is one real browser capture of the
published **Gravewright VTT 0.3.0** Map Builder and Smart Object node editor.
It uses a disposable demonstration campaign with fictional names and synthetic
objects. The English interface capture is shared by both site languages, with
localized alternative text and captions. It is separate from the historical
0.2.1 screenshots and recording above. The application interface and node
connections were rendered by Gravewright, without generated or composited UI.

See the application's [0.3.0 licensing policy](https://github.com/Gravewright/gravewright/blob/v0.3.0/LICENSING.md),
[module permission](https://github.com/Gravewright/gravewright/blob/v0.3.0/LICENSE-EXCEPTION)
and [third-party notices](https://github.com/Gravewright/gravewright/blob/v0.3.0/THIRD_PARTY_NOTICES.md).
Capture details and hashes are recorded in [demo provenance](assets/demo/README.md).

## Original demonstration artwork

The fictional Moonfall Abbey map (`assets/demo/moonfall-abbey-map.png`), Seraphina Vale portrait (`assets/demo/seraphina-vale.png`), Bram Ironwood portrait (`assets/demo/bram-ironwood.png`) and Abbey Sentinel portrait (`assets/demo/abbey-sentinel.png`) were created for this demonstration with the built-in image generation tool, each in one text-to-image call without reference images. They depict original fantasy places and characters. They were loaded into the real application before capturing screenshots and video; Bram and the Sentinel use the square portraits as actual token avatars. The application renders the token frames and interface.

Two dragon images are preserved from the earlier site demonstration: the illustrated cover (`assets/images/table-session-cover.png`) and the supplied tabletop capture (`assets/images/table-overview.webp`). The social preview (`assets/images/gravewright-social-v3.jpg`) is a JPEG derivative of the illustrated cover. The artwork and application capture are distinct sources; the licenses of any depicted third-party resources remain separate. The original Seren Ashford PDF remains a tutorial source and is not the current website sheet capture.

See [demo provenance, generation prompts and SHA-256 hashes](assets/demo/README.md). The site's code license does not grant rights in unrelated third-party artwork.

## Video soundtrack

`assets/videos/gravewright-universal-021-showcase.mp4` includes **“Volatile Reaction” by Kevin MacLeod (incompetech.com)**, licensed under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/).

[Original track and attribution — ISRC USUAN1400039](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1400039). The existing music excerpt was reused, looped as needed, faded and level-adjusted for the new product recording. Attribution appears in the video end card and both descriptive transcripts. The illustrated dragon PNG is the video poster. The music license applies to the soundtrack and does not replace the licenses of the application or SRD content shown.

## Português

O código novo, os textos e a documentação do site usam **GPL-3.0-only**. O template herdado e o ícone inalterado mantêm os termos **Apache-2.0**, com a licença e o aviso originais preservados. As dependências citadas no aviso histórico não estão incluídas neste site.

Os 29 novos artigos bilíngues de implementação são documentação original do site sob **GPL-3.0-only**. Os 22 projetos-fonte em `assets/tutorials/` seguem o manifesto e a licença de cada pacote: 21 projetos autorais usam **MIT**, com o aviso completo. O assinador local original `assets/tutorials/distribution/sign_catalog.py` também usa MIT, Copyright (c) 2026 Gravewright contributors, conforme a [licença MIT completa](assets/tutorials/example.sheet-name/LICENSE.txt). A dependência `cryptography` já existente no host não foi incorporada ao site. O autoteste usa material sintético determinístico público; nenhuma chave privada real ou credencial de publicador acompanha o utilitário.

O sistema integrado **Complete Example Expedition** usa **GPL-3.0-only** e deriva da ficha GPL funcional do exemplo anterior. Seu JSON original deriva da biblioteca didática Beacon Expedition Library, publicada sob MIT; `MIT-COMPENDIUM.txt` preserva o aviso completo e `THIRD_PARTY_NOTICES.txt` registra a procedência. A licença GPL completa acompanha o ZIP. Todos os avisos anteriores do site, aplicação, template, música e SRD permanecem válidos.

A referência atual de capacidades, os contratos, a documentação do projeto e os exemplos de Map Builder acompanham o **Gravewright 0.3.2**, revisão **04f0c1ee48341f2cfd3d47418138d3380db7ea2e**. Os tutoriais executáveis anteriores mantêm a compatibilidade declarada com a **0.3.0**, revisão **23ea61b8efb566cad0e3359489b0dad45e214906**; a atualização da referência não implica que esses pacotes implementem todas as APIs novas. Os exemplos contêm dados fictícios originais, sem catálogos proprietários, livros, arquivos do operador, mensagens de autorização ou credenciais. Capturas reutilizadas mantêm versão, idioma, procedência e hashes; uma imagem demonstra o fluxo identificado em sua legenda, não todas as receitas do guia. A referência de fonte e a atribuição legal não substituem verificação nativa ou de navegador.

As capturas atuais da página e o novo vídeo mostram o **Gravewright VTT 0.3.2** publicado, com dados fictícios isolados, as ilustrações originais Moonfall já descritas neste aviso e um PDF original sem campos. A interface é renderizada pelo aplicativo, sem montagem nem geração de telas. O novo vídeo é silencioso e oferece legendas e transcrições em inglês e português. Os créditos musicais abaixo se aplicam ao vídeo histórico da 0.2.1 preservado. Os links da seção **Current 0.3.2 media** registram os avisos da aplicação; os READMEs das mídias e da wiki registram a procedência. Mídias anteriores permanecem com suas versões e atribuições originais. A prévia de compartilhamento usa `assets/images/gravewright-share-dragon.jpg`, cópia exata da ilustração original do dragão em `assets/images/gravewright-social-v3.jpg`. A URL antiga `assets/images/gravewright-social-032.jpg` também entrega o dragão; o JPEG da mesa antes servido ali foi preservado em `assets/images/tabletop-preview-032.jpg`, com procedência e hash originais.

`assets/images/map-builder-nodes-030.webp` é uma captura real do Map Builder e
do editor de nodes de Objetos Inteligentes do **Gravewright VTT 0.3.0** publicado,
em uma campanha de demonstração descartável, com nomes fictícios e objetos
sintéticos. Um único print da interface em inglês é compartilhado pelas duas
versões do site, com legenda e texto alternativo traduzidos. A interface e as
conexões foram renderizadas pelo próprio Gravewright. A captura é separada das
mídias históricas da 0.2.1 abaixo; sua procedência e seus hashes constam no
[README das mídias](assets/demo/README.md), e os links da seção em inglês acima
documentam a licença, a permissão para módulos e os avisos da aplicação 0.3.0.

As novas capturas e o trecho do aplicativo no vídeo mostram o **Gravewright VTT 0.2.1** real, em uma base de demonstração isolada, com campanhas fictícias e **Translator 0.1.2**. O vídeo apresenta as ferramentas do VTT universal e um breve exemplo do sistema opcional **DnD 5e SRD 0.1.0**; os exemplos de sistemas têm imagens próprias, descritas a seguir. A interface foi capturada no navegador; cada idioma tem suas próprias capturas, mantendo os nomes fictícios das campanhas e mapas em inglês. A galeria secundária preserva a captura de mesa anterior de The Dragon’s Legacy, sem apresentá-la como captura nova da 0.2.1. O core do VTT usa sua licença e permissão para módulos; o código original do sistema usa **MIT**, enquanto o conteúdo derivado do SRD usa **CC BY 4.0**. Os links acima preservam as atribuições do SRD e das representações de dados adaptadas do Foundry. Os compêndios são coleções selecionadas do conteúdo licenciado.

### Exemplos de sistemas

As imagens da ficha, do monstro e do compêndio mostram o **DnD 5e SRD 0.3.0** publicado, e a do Savage Worlds mostra o **Savage Worlds Compatibility Package for Gravewright 0.2.0** publicado. Foram capturadas em 27 de dezembro de 2026 no **Gravewright VTT 0.4.6** com o **Translator 0.1.8**, em uma campanha fictícia isolada, com o mapa e os retratos originais deste site.

This game references the Savage Worlds game system, available from Pinnacle Entertainment Group at www.peginc.com. Savage Worlds and all associated logos and trademarks are copyrights of Pinnacle Entertainment Group. Used with permission. Pinnacle makes no representation or warranty as to the quality, viability, or suitability for purpose of this product.

O mapa Moonfall Abbey e os retratos de Seraphina Vale, Bram Ironwood e Abbey Sentinel foram gerados originalmente para esta demonstração, com uma chamada cada, sem imagens de referência, e inseridos no aplicativo real. Representam lugares e personagens fictícios originais; Bram e o Sentinel usam os retratos quadrados como avatares reais dos tokens, cujos contornos são renderizados pelo aplicativo. Foram preservadas tanto a capa ilustrada do dragão quanto a captura de mesa anterior, além da versão JPEG da capa para compartilhamento. O PDF de Seren Ashford permanece como fonte de tutorial. Prompts, procedência e hashes estão no [README das mídias](assets/demo/README.md). As ilustrações originais foram criadas sem artes da Wizards of the Coast ou do Foundry; as capturas mostram a interface do Gravewright, e os recursos de terceiros nelas retratados mantêm suas próprias licenças.

A trilha **“Volatile Reaction”, de Kevin MacLeod (incompetech.com)**, usa **CC BY 4.0**. O excerto existente foi reutilizado, repetido conforme necessário e ajustado em volume, com entradas e saídas graduais. Os créditos aparecem no encerramento e nas transcrições em ambos os idiomas. A capa do vídeo é o PNG ilustrado do dragão. A licença da música não substitui as licenças do aplicativo ou do conteúdo SRD mostrado.

## Browser instance runtime

The browser distribution bundles the original Gravewright host, under its GPL
license and existing exceptions/notices, at the revision in
`play/host-provenance.json`. Its source and notices are included in `play/host.zip`;
static assets retain upstream headers. No private installation data is bundled.

The PixiJS 8.20.1 build includes a zero-count draw compatibility correction.
The native build-source patch is retained in `scripts/browser-patches/`, with
its checksum and original/rebuilt file hashes in `play/host-provenance.json`.
The existing PixiJS MIT notice remains in the bundle and vendor licenses.

Pyodide 314.0.8 is distributed under MPL-2.0 (`play/runtime/LICENSE.pyodide.txt`);
CPython 3.14.2 retains its PSF and bundled-component terms
(`play/runtime/LICENSE.python.txt`). The compiled runtime and Emscripten wheels
come from the pinned Pyodide distribution. Their filenames, origins and SHA-256
hashes are recorded in `scripts/browser-lock.json`. Wheels retain their upstream
licenses, including Pillow, cryptography, cffi, pycparser, six, MarkupSafe,
rpds-py, scikit-learn, SciPy, NumPy, joblib, threadpoolctl and tzdata. The
analysis libraries are downloaded only when a visitor first uses wall detection. Pure-Python dependencies in `play/dependencies.zip` retain their dist-info
license files. The builder and dependency versions are available in `scripts/`.
Moonfall uses only the original artwork and PDF documented in
`assets/demo/README.md`.

The official Translator 0.2.0 package is bundled unchanged under MIT, with
`LICENSE.txt` inside `play/packages/translator-0.2.0.zip`. Its release URL and
SHA-256 are recorded in `scripts/browser-lock.json`.

## Editorial redesign and responsive copies

The redesigned site retains the original logo, dark/gold identity and all
inherited license notices. Its layout replaces the repeated grid and card
compositions. System fonts require no redistributed font files. Responsive
WebP copies in `assets/images/responsive/` derive only from the previously
attributed 0.4.0 application screenshots and video poster; their source hashes,
encoder and dimensions are recorded in `provenance.json` in that directory.
Original media and licenses remain unchanged. Design guidance from Emil
Kowalski's skills was used during implementation; no skill files or animation
library are bundled in the website.

## Gravewright 0.4.2 showcase soundtrack

“Crusade” by Kevin MacLeod (incompetech.com), licensed under
[Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/).
[Official track and attribution](https://www.incompetech.com/music/royalty-free/index.html?isrc=USUAN1100884).
ISRC: USUAN1100884. Used in `assets/videos/gravewright-042-showcase.mp4`.
Changes: excerpt, volume adjustment and opening/closing fades, synchronized to
actual interface footage. No endorsement implied. The music retains CC BY 4.0
and is not relicensed as software. Credits accompany the player and both
transcripts; [source record](assets/videos/gravewright-042-music-license.md).
