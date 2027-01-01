# Site do Gravewright

[English](README.md) · [Português (Brasil)](README.pt-BR.md)

O download público e a referência técnica acompanham o **Gravewright 0.6.1 Alpha**,
commit **599e11c1354c20e5e7570c923c99abeb9db2cc34**. [Todas as mudanças](wiki/pt-BR/release-0-6-1.html) ·
[Download e checksums](https://github.com/Gravewright/gravewright/releases/tag/v0.6.1).

O site é bilíngue em inglês/português brasileiro. Publica arquivos gerados pelo
GitHub Pages em `gravewright.com`. A versão do pacote acompanha o download
público do VTT; não é uma release independente de aplicação.

## Andares integrados aos mapas

Andares usam mapas comuns na aba Cenas, com imagens, grades, objetos, tokens,
névoa e permissões próprios. Reutilize um mapa ou crie um mapa vazio, enviado,
do Map Builder ou Universal VTT. Aberturas permitem vistas de tokens autorizadas
pelo servidor e recortes de mapas inferiores; escadas transferem tokens
atomicamente e podem acompanhar seus jogadores. Andares relacionados mantêm um
encontro e seu histórico. Conteúdo legado só é convertido após confirmação.

Veja configuração e limites no [guia de andares](wiki/pt-BR/floors.html). Imagens
soltas, desenhos e efeitos dos mapas vizinhos não entram na composição; aberturas
muito estreitas podem continuar ocultas, e iluminação/áudio nativos são locais.
O projeto está em feature freeze enquanto prepara a primeira versão estável.
**A API não está congelada, e esta release continua Alpha.**

O [Translator 0.2.1](https://github.com/Gravewright/translator/releases/tag/v0.2.1)
cobre os controles de andares em inglês, português brasileiro e espanhol. O
conteúdo autoral da campanha permanece. Sistemas opcionais e outros módulos
mantêm releases e requisitos próprios de host/API; esta atualização do site não
publica nem valida versões novas de sistemas.

## API atual no navegador e exemplos anteriores

Comece pela [API de módulos no navegador](docs/pt-BR/module-api.html),
[pacotes](docs/pt-BR/modules.html) e [migração](docs/pt-BR/module-upgrade.html).
A SDK atual é a **1.0.1**. O pacote exporta `setup(api)` e usa o contrato no
navegador. Pacotes Python/Django não são mais uma interface de extensão. Novos
sistemas reúnem fichas, itens, regras, traduções e imagens em um único pacote.

URLs antigas de tutoriais/exemplos continuam acessíveis como páginas de migração.
Fontes e ZIPs permanecem no repositório com as declarações originais de versão;
não foram adaptados ou validados para o VTT 0.6.1. O antigo
`content/extension-contracts.json` é a fixture histórica da 0.5.2/SDK 1.4.0.
O contrato atual confirmado no Git fica em `content/module-contracts.json`.
Os testes independentes dos exemplos verificam o acervo, não suporte ao host atual.

## Versões da demonstração e da mídia

**Demo** continua abrindo a mesa original da **0.5.2** em `/play/`, com campanha
Moonfall privada guardada no navegador. A revisão própria em
`scripts/browser-lock.json` não mudou. Ela não demonstra os andares da 0.6.1.
Veja a [arquitetura no navegador](docs/pt-BR/browser-instance.md).

Capturas mantêm versões e licenças registradas em `content/media.json`,
`content/wiki-media.json`, [proveniência](assets/demo/README.md) e
[avisos de terceiros](THIRD_PARTY_NOTICES.md). O dragão original continua como
imagem de compartilhamento. Capturas históricas não recebem rótulo de UI atual.

## Fontes e builds reproduzíveis

`content/site.mjs` contém os dois idiomas da página principal, versão e links.
`content/wiki.mjs`, `content/floors.mjs` e `content/release-*.mjs` contêm os fluxos
e artigos de release. `scripts/build-knowledge.mjs` gera páginas, busca e sitemap;
mantém URLs históricas úteis por meio de páginas de migração.

A referência é copiada byte a byte de guias públicos confirmados no Git do host.
`content/reference/catalog.json` e `content/module-contracts.json` precisam
indicar a mesma versão e commit. Selecione explicitamente esse checkout e execute
na raiz do site:

```sh
node scripts/sync-project-docs.mjs --source /caminho/do/gravewright
node scripts/sync-module-contracts.mjs --source /caminho/do/gravewright
npm test
npm run check:media
```

Os scripts leem bytes confirmados, nunca edições pendentes, dados privados da
instalação ou repositórios vizinhos descobertos implicitamente. Não há build
remoto obrigatório. A referência inclui API de módulos e migração completas;
documentar serviços internos não torna Python uma API de extensão.

A página inicial mantém quatro seções: apresentação, Map Builder, mesa e download.
Permanecem o aviso Alpha único e a instalação gráfica. Downloads são ZIPs completos
para Windows, Linux e macOS; `-django.zip` é interno ao atualizador. Dados e
ferramentas gerenciadas ficam na instalação extraída.

Execute `scripts/test-site.py --browser /caminho/do/chromium` após gerar e iniciar
o servidor local. Ele verifica os dois idiomas, layouts responsivos, downloads,
guias atuais/de migração, busca, clipboard e navegação sem JavaScript. Resultados
ficam em `test-results/`, ignorado. A demo tem testes próprios; esta atualização
não afirma ter reconstruído a demo ou validado o VTT nativo pelos testes do site.

## Verificações

```sh
node --test scripts/*.test.mjs  # testa fontes, comportamento e Markdown; sem build do site
npm run build                  # gera novamente todos os arquivos publicados
npm run check                  # confere os arquivos gerados existentes
npm test                       # node:test, build e verificação normal, nessa ordem
npm run check:media            # exige também todas as mídias planejadas
git diff --check
```

O `npm test` é definido pelo `package.json` deste site. `npm run check` e `npm run check:media` não geram os arquivos: execute o build antes ao validar alterações nos fontes. Confira os dois idiomas em telas de computador e celular; teste navegação, busca, downloads, imagens, avanço/legendas de vídeo e cópia de código. Essas verificações não comprovam integração nativa com o VTT nem publicação bem-sucedida.

A verificação completa exige todas as capturas listadas em `content/media.json`, em cada idioma declarado. Cada captura mantém a versão do VTT em que foi feita.

O compartilhamento de links usa a arte original do dragão com seus dizeres históricos; mantenha-a nas próximas releases. O mapa Moonfall Abbey e o retrato de Seraphina Vale foram gerados para a demonstração original e são reutilizados na demo. Imagens e vídeos antigos continuam em `assets/`, sem aparecer na página do produto. Consulte as [fontes, prompts e hashes](assets/demo/README.md) e os [créditos das mídias](THIRD_PARTY_NOTICES.md). Depois de alterar os arquivos, confira as capturas, os textos alternativos e a leitura no celular.

Licenciamento e atribuição do template estão em [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Publicar com GitHub Pages

Este repositório publica os arquivos gerados confirmados na raiz da branch `main`. Não há workflow de implantação autoral do site nem build npm remoto; o fluxo **pages build and deployment**, gerenciado pelo GitHub, publica esses arquivos versionados. Preserve `CNAME` com `gravewright.com` e a configuração correspondente de domínio personalizado em [Settings → Pages](https://github.com/Gravewright/site/settings/pages).

Antes de publicar, confira se a release do VTT e seu ZIP estão públicos, sincronize referência/contratos com a release revisada e execute `npm test`, `npm run check:media` e a revisão no navegador local. Confira `git status --short` e o diff completo; depois selecione somente fontes revisados e seus arquivos gerados. Mantenha checkouts locais do host, arquivos de ambiente, caches, chaves, resultados de testes e mídias não publicadas fora do commit público. Faça o commit do resultado na `main` e publique com:

```sh
git push origin main
git rev-parse HEAD
```

Use esse SHA para conferir **pages build and deployment** em [Actions](https://github.com/Gravewright/site/actions) e o ambiente `github-pages` em [Deployments](https://github.com/Gravewright/site/deployments). Aguarde a implantação bem-sucedida do mesmo commit; o push concluído sozinho não comprova publicação. Depois abra [a página inicial em inglês](https://gravewright.com/), [a página em português](https://gravewright.com/pt-br.html), a wiki e os guias de desenvolvimento, conferindo versão pública, download da release, navegação, busca e mídias. Verifique respostas HTTPS e conteúdo renderizado depois da atualização dos caches do CDN/navegador.

Trocar o domínio também exige coordenar DNS, domínio personalizado/HTTPS do Pages, `CNAME`, origens canônicas/sociais em `scripts/seo.mjs` e fontes/verificações que contêm o domínio antigo. Revise as ocorrências com `rg -n "gravewright.com" content scripts CNAME robots.txt`, refaça o build e valide sitemap/robots/links canônicos juntos. Editar `CNAME` sozinho não configura DNS nem certificados.

## SEO

Os metadados de SEO são gerados por `scripts/seo.mjs` e `scripts/build-knowledge.mjs`: títulos e descrições por idioma, URLs canônicas, versões alternativas, Open Graph, cartões sociais com imagem grande e dados estruturados do produto, artigos e coleções. O compartilhamento usa `assets/images/gravewright-share-dragon.jpg` (1200 × 676, 257.815 bytes), cópia byte a byte da arte original `gravewright-social-v3.jpg`, com os dizeres históricos “Gravewright / The Dragon’s Legacy / Alpha”. É uma ilustração promocional, não uma captura da interface atual. A antiga URL `assets/images/gravewright-social-032.jpg` também entrega o dragão por compatibilidade; o JPEG real da mesa 0.3.2 foi preservado em `assets/images/tabletop-preview-032.jpg`, junto das capturas da interface na galeria. Caminho e dimensões da imagem social ficam em `scripts/seo.mjs`; as capas dos vídeos são registradas separadamente em `content/media.json`. As verificações exigem JPEG e tamanho abaixo de 300 KB. Mantenha o dragão no compartilhamento das próximas releases e coloque as novas capturas na galeria. O `sitemap.xml` lista todas as páginas públicas e o `robots.txt` aponta para ele.

Referências: [protocolo Open Graph](https://ogp.me/) e [dados estruturados de software do Google](https://developers.google.com/search/docs/appearance/structured-data/software-app).
