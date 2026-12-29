# Site do Gravewright

A referência técnica pública e os contratos da API estão sincronizados com o Gravewright **0.5.2**, commit **ee3ecdbafca052c56fcec90c30b7a0386e4a320a**. Os guias de instalação usam os pacotes gráficos nativos completos.

[English](README.md) · [Português (Brasil)](README.pt-BR.md)

O botão **Demo** abre a mesa original da 0.5.2 com uma campanha Moonfall privada, inteiramente armazenada no navegador do visitante. Veja a [arquitetura e validação](docs/pt-BR/browser-instance.md).

Site de apresentação do Gravewright, um **VTT universal**, com páginas em inglês (`index.html`) e português brasileiro (`pt-br.html`). O download público é a **0.5.2**, em Alpha. Ela traz mapas hexagonais, mapas dentro de mapas, viagem, mercadores, baús e saque, e névoa que esconde tudo no servidor. Launcher gráfico e fluxos opcionais MCP/ComfyUI continuam disponíveis. Preparação de campanha, relógios, pistas, mapas mentais, mapeamento PDF e fluxos Universal VTT continuam disponíveis das versões anteriores. O grupo escolhe pacotes de sistemas compatíveis ou fichas PDF; as regras pertencem ao sistema instalado. O GitHub Pages serve os arquivos gerados em `gravewright.com`; este repositório não inclui workflow de implantação.

| Produto disponível | Release | Detalhes |
| --- | --- | --- |
| Gravewright VTT | [0.5.2](https://github.com/Gravewright/gravewright/releases/tag/v0.5.2) | ZIPs completos por plataforma com launcher gráfico e arquivos da aplicação |
| DnD 5e SRD | [0.3.2](https://github.com/Gravewright/marketplace/releases/tag/gravewright.5e-srd-v0.3.2) | Um pacote de sistema opcional: 2014/SRD 5.1 e 2024/SRD 5.2.1, fichas de personagem, monstro e item, criação guiada, áreas no mapa e automações de combate; exige o VTT 0.5.0 |
| Savage Worlds Compatibility Package for Gravewright | [0.2.1](https://github.com/Gravewright/Savage-Worlds-Compatibility-Package-for-Gravewright/releases/tag/v0.2.1) | Um pacote gratuito de sistema com fichas de Carta Selvagem, de Extra e de itens, configuração da mesa, automações de SWADE e três estilos de baralho de ação; sem compêndios nem textos do livro; exige o VTT 0.5.0 |
| Translator | [0.2.0](https://github.com/Gravewright/marketplace/releases/tag/gravewright.translator-v0.2.0) | Catálogos da interface em inglês, português brasileiro e espanhol, além de API de tradução para extensões |

A página principal apresenta só o VTT. Sistemas e módulos ficam na wiki, na documentação e no Marketplace; a plataforma não exige um conjunto específico de regras.

O [pacote de compatibilidade Savage Worlds](https://github.com/Gravewright/Savage-Worlds-Compatibility-Package-for-Gravewright) tem repositório e versões próprios. Instale o pacote completo em **Sistemas** e selecione-o para a mesa. Fichas, modelos, arquivos e automações ficam juntos no pacote do sistema; o mestre avança o combate pela mesa. Os usuários criam o conteúdo de suas campanhas; inglês está disponível por padrão, e português/espanhol usam o módulo oficial Translator.

DnD 5e SRD 0.3.2 inclui 2.536 itens e 647 monstros. Traz novas fichas de personagem, monstro e item, monstros com botões de ação, áreas de magia no mapa e uma edição de regras para a mesa inteira. Exige o Gravewright 0.5.0 ou mais recente. Instale em Sistemas, selecione nas Extensões da mesa e confira a edição em Configurações → Sistema → Personalizar. O conteúdo dos compêndios é em inglês.

Idiomas instalados ficam disponíveis fora das mesas imediatamente;
o mestre ativa o Translator em Configurações → Extensões de cada mesa. Atualizações
mantêm uma versão por ID e passam as mesas que usavam a antiga para a substituta.
Instruções de instalação e validação em hosts antigos continuam específicas à versão.

## Página do produto

A página tem quatro seções e um rodapé: a abertura, o Map Builder, a mesa e o
download. Ela apresenta o VTT e o que ele oferece, sem citar sistemas de jogo. O
resto pertence à wiki e à documentação. Antes de acrescentar uma seção, substitua
outra.

- `content/site.mjs` guarda todos os textos nos dois idiomas, versões e links.
  `scripts/build.mjs` guarda a estrutura.
- O aviso de Alpha aparece uma vez no site inteiro, na abertura desta página.
  Mantenha a recomendação contra campanhas longas e o link para backups.
- Nas seções do Map Builder e da mesa, cada texto escolhe a captura ao lado. Abaixo
  de 901px, cada captura aparece sob o seu texto; sem JavaScript, o texto abre a
  imagem completa.
- A abertura mantém o desenho anterior: mapa grande, aviso de Alpha sobre ele e
  efeitos de luz com botão de pausa. Movimento reduzido desliga os efeitos.

Execute `scripts/test-site.py --browser /caminho/do/chromium` em um ambiente Python
com Playwright, depois de `npm run build` e `npm start`. Ele cobre as duas páginas em
1920, 1440, 1280, 1024, 768, 390 e 360px, guias representativos no computador e no
celular, o aviso de Alpha, foco do menu, busca local, cópia, troca de idioma e leitura
sem JavaScript. Os resultados vão só para `test-results/site/`, ignorado pelo Git. O
`scripts/test-browser.py` confere a demo. Esses testes não comprovam compatibilidade
com Safari, Firefox ou aparelhos reais.

## Versão atual: 0.5.2

Escolha o pacote gráfico completo para Windows x64, Linux x64 (AppImage), macOS Apple Silicon ou macOS Intel. Mantenha o launcher junto à aplicação. Ele prepara, inicia, para, verifica e repara a instalação; os dados continuam na própria pasta. A primeira migração da 0.4.0 exige um pacote nativo completo.

A 0.5.2 abre as fichas de todos os sistemas por HTTP na rede local ou em uma VPN, sem flag no navegador. Os pacotes não mudaram. Leia [todas as mudanças](wiki/pt-BR/release-0-5-2.html) e [atualização e recuperação](docs/pt-BR/upgrading.html).

A 0.5.1 corrige mercadores e baús: qualquer sistema pode abastecê-los, a lista para adicionar tem só equipamentos e cada item traz o seu preço. Compra e venda ficam lado a lado. O Translator 0.2.0 continua atual. Leia [todas as mudanças](wiki/pt-BR/release-0-5-1.html) e [atualização e recuperação](docs/pt-BR/upgrading.html).

A 0.5.0 traz mapas hexagonais, mapas dentro de mapas, exploração e viagem, mercadores, baús e saque, e mantém no servidor o que a névoa manual e a escuridão total escondem. Português e espanhol precisam do Translator 0.2.0. Leia [todas as novidades](wiki/pt-BR/release-0-5-0.html) e [atualização e recuperação](docs/pt-BR/upgrading.html).

A 0.4.6 envia a cada jogador só o que ele pode ver, acrescenta uma marca de morte para tokens com API para sistemas e módulos, deixa todos os idiomas em pacotes e lista o que uma atualização quebra antes de instalá-la. Português e espanhol precisam do Translator 0.1.8. Leia [todas as novidades](wiki/pt-BR/release-0-4-6.html) e [atualização e recuperação](docs/pt-BR/upgrading.html).

A 0.4.5 acrescenta apresentações temporárias e somente para leitura aos jogadores escolhidos, acesso por jogador a relógios, pistas e mapas mentais, uma variante de regras para a mesa inteira, avisos de módulos e sistemas mais novos e rolagem contínua nos compêndios. O DnD 5e SRD 0.2.3 exige esta versão. Leia [todas as novidades](wiki/pt-BR/release-0-4-5.html) e [atualização e recuperação](docs/pt-BR/upgrading.html).

A 0.4.4 remove a cota de amostras do treino de paredes dividida pelos mapas da campanha; confirmar uma detecção mantém as paredes revisadas e descarta os dados temporários de treino daquele mapa. Leia [todas as novidades](wiki/pt-BR/release-0-4-4.html) e [atualização e recuperação](docs/pt-BR/upgrading.html).

A 0.4.3 acrescentou detecção de paredes por amostras, refino de traços centrais, edição de nós, terreno explorado, colisões opcionais do mestre, câmera e movimento diagonal. O cálculo do treino acontece fora do bloqueio de escrita do banco. Veja as [novidades da 0.4.3](wiki/pt-BR/release-0-4-3.html).

O novo vídeo real da 0.4.2 mostra ambos os modos, rolagens de campanha/cena, visão por luzes, raios arrastáveis e volume por proximidade. Inclui a música épica instrumental “Crusade”, de Kevin MacLeod (CC BY 4.0), com créditos, legendas e transcrições bilíngues. Imagens históricas preservam suas versões; veja a [procedência](assets/demo/README.md).

## Guias atuais e recursos preservados

A página inicial organiza os downloads em três blocos: **Windows**, **macOS** e
**Linux**, na seção de instalação, após o aviso Alpha completo.
O bloco do macOS oferece botões separados para **Apple Silicon** e **Intel**. Os ZIPs nativos contêm a aplicação completa e o launcher gráfico
correspondente. O `-django.zip` é um payload interno do atualizador gerenciado, sem oferta como instalação. A página da release fornece os checksums de
todos os pacotes.

A referência da 0.5.2 também cobre os fluxos introduzidos nas versões anteriores:

- [Cenas](wiki/pt-BR/scenes.html): criação de mapas vazios com nome, cor, dimensões e opção de grid, além de ativação para todos ou para jogadores selecionados com bolinhas nas cores de identificação.
- [Controles da mesa](wiki/pt-BR/tabletop.html): ponteiros na cor do ping de cada participante, opções de exibir ou compartilhar ponteiros, atalhos configuráveis e títulos nas medições locais.
- [Tokens](wiki/pt-BR/tokens.html): nomes e condições mais nítidos, barras acima e abaixo dos tokens, cores e públicos configuráveis, modos de exibição do nome e indicadores opcionais de turno.
- [Map Builder](wiki/pt-BR/map-builder.html): agrupamento em camadas, alinhamento e distribuição, objetos reutilizáveis da campanha, pintura de objetos repetidos e exibição das áreas de ativação durante a edição.
- [Objetos Inteligentes](wiki/pt-BR/smart-objects.html): comportamentos em imagens enviadas, áreas circulares de ativação e parâmetros de shaders com valores fixos ou variáveis tipadas. O [exemplo completo do nó de shader](docs/pt-BR/example-blueprint-nodes.html) exige a 0.3.3.
- [Ensaio como jogador](docs/pt-BR/map-builder.html): teste movimento, visão, interação e eventos de área em um mapa separado. Os testes de comportamento revertem alterações sem modificar a cena real; não simulam regras de sistemas nem avançam temporizadores.

Os fluxos de [gestão de campanha](docs/pt-BR/campaign-management.html), [mapas mentais](docs/pt-BR/mindmaps.html), [relógios](docs/pt-BR/clocks.html), [pistas](docs/pt-BR/clues.html), [diários](docs/pt-BR/journals.html), [PDF System](docs/pt-BR/pdf-system.html) e [Universal VTT vinculado](docs/pt-BR/universal-vtt.html), introduzidos na 0.3.2, continuam documentados. `manager-032`, `mindmap-032`, `journal-032`, `progress-032` e `pdf-032` identificam mídias preservadas da aplicação 0.3.2 em `content/media.json`; são capturas históricas, não imagens da interface 0.4.0. A identidade de VTT universal e os exemplos opcionais de sistemas são preservados.

## Mídias

`content/media.json` lista as capturas da página do produto, com dimensões reais, idiomas, texto alternativo e cópias menores. As imagens que saíram da página continuam em `assets/` porque guias, notas de release e links compartilhados ainda as usam; a procedência está em [assets/demo/README.md](assets/demo/README.md). O `scripts/build-responsive-media.py` cria as cópias menores.

O build inclui hashes de conteúdo nas URLs de CSS e JavaScript em todas as páginas. Assim, quem retorna ao site recebe os estilos e scripts correspondentes ao HTML publicado.

Todos os downloads de instalação são pacotes nativos completos. O AppImage Linux permanece dentro do ZIP da plataforma junto dos arquivos da aplicação. Os guias de plataforma vêm de `runnerGuides` nos textos por idioma.

## Wiki do produto e documentação para devs

O site inclui a wiki de produto em [`wiki/pt-BR/index.html`](wiki/pt-BR/index.html), a referência completa para desenvolvedores em [`docs/pt-BR/index.html`](docs/pt-BR/index.html) e os [guias práticos de IA](docs/pt-BR/ai.html). Cada página possui uma versão em inglês sob `en/`. A página inicial apresenta os dois públicos. Os artigos são gerados integralmente no build, com navegação por assunto, índice de títulos, fontes, troca de idioma, leitura relacionada e código/prompts copiáveis. A busca local pesquisa nas duas áreas e ignora acentos, sem chamadas a APIs externas.

Os procedimentos do produto ficam em `content/wiki.mjs`; os fluxos de IA, em `content/ai-guides.mjs`. `content/wiki-media.json` associa capturas reais da aplicação aos artigos relevantes, com legenda, texto alternativo, versão e procedência. As miniaturas abrem a imagem completa. As capturas podem usar a interface em inglês com legendas em português; as legendas identificam o idioma da interface. Imagens históricas mantêm a versão original. Leia a [procedência das capturas](assets/wiki/README.md) antes de substituí-las.

O Markdown técnico completo é uma cópia versionada dos guias públicos do projeto, sem depender do GitHub durante a leitura. Escolha explicitamente um checkout do host na revisão documentada da 0.5.2, **ee3ecdbafca052c56fcec90c30b7a0386e4a320a**. Na raiz do site, confira esse checkout e sincronize seus guias confirmados no Git:

```sh
git -C /caminho/para/gravewright rev-parse HEAD
git -C /caminho/para/gravewright status --short
npm run sync:docs -- --source /caminho/para/gravewright
```

A sincronização lê o HEAD confirmado no Git do checkout escolhido, sem incorporar edições pendentes, e copia somente a lista permitida de documentação pública. Ela não gera as páginas nem atualiza os contratos de extensão. Revise o diff do Markdown/catálogo, atualize o snapshot dos contratos abaixo quando mudar a revisão documentada do host e execute `npm test`.

`content/reference/catalog.json` registra a revisão e a versão de origem. Os links de fonte apontam para essa revisão. `scripts/build-knowledge.mjs` renderiza a cópia com `scripts/markdown.mjs`, resolve links entre guias para os artigos locais e gera `knowledge-search.json`, o manifesto e o sitemap completo. Edite o Markdown no projeto principal primeiro, mantenha inglês e português alinhados e sincronize novamente. Revise os guias quando a versão pública mudar; a versão da cópia deve corresponder a `publicVersion`.

A cópia da 0.5.2 contém **31 artigos de referência bilíngues (62 arquivos Markdown)** e cobre todos os guias públicos em inglês e português da lista permitida. Os 35 artigos bilíngues da wiki cobrem instalação gráfica, mapas procedurais, assistente do mestre com ComfyUI opcional, arte manual de portas, preparação de campanhas e ferramentas da mesa. Os nove guias de IA incluem um fluxo concreto de edição por MCP. Ativação de módulos de compêndio, coleções reutilizáveis, substituição de pacotes e retorno a versões anteriores continuam documentados. Propostas de direção de design ficam fora da referência pública; nenhum guia público estável foi omitido.

Os bytes originais da cópia são preservados. Durante a renderização, `publicationCopy` alinha a redação histórica de empacotamento com a decisão atual do `AGENTS.md`: cada novo sistema de RPG é um único pacote instalável com interface, regras, recursos e traduções. Também atualiza a introdução anterior à publicação do Map Builder para descrever a revisão documentada. Revise essas adaptações editoriais explícitas ao sincronizar guias mais novos; assinaturas de APIs e avisos legais exatos são preservados.

Os exemplos de IA explicam como fornecer contexto do repositório, manter sistemas em um único pacote, usar APIs públicas, proteger dados locais e validar o resultado. Os prompts são textos para o assistente do desenvolvedor; o site não envia dados do projeto para um provedor de IA nem promete que código gerado funciona.

## Exemplos executáveis para desenvolvedores

Comece por [Exemplos completos por kind](docs/pt-BR/examples-index.html). O catálogo tem 32 artigos bilíngues: quatro variantes completas de pacote de extensão, as 16 superfícies de montagem do SDK, contratos de busca/imagens/compêndios, os quatro kinds de Objetos Inteligentes, os dois kinds de conexão e um grafo para cada um dos 49 tipos de nó. Cada exemplo traz pré-requisitos, código completo, resultado esperado, erros, validação e um prompt contextual de IA. A referência dos contratos acompanha a 0.5.0. Receitas existentes de módulos/sistemas preservam o alvo compatível 0.3.0 declarado quando o SDK não mudou; os exemplos Blueprint de `requestRoll` e `setQuestStatus` exigem a 0.3.1. Os quatro tipos de nó para relógios, pistas e mapas mentais exigem a 0.3.2, e `shaderControl` exige a 0.3.3. Os exemplos não inventam `kind` na raiz dos manifestos nem confundem packs de sistema instalado com catálogos nativos locais.

`content/examples*.mjs` contém os fontes autorais. `scripts/build-examples.mjs` gera os quatro pacotes, os fontes e ZIPs das superfícies e o pacote de Blueprints com sua licença. O manifesto fica diretamente na raiz dos ZIPs. **Instalar de ZIP** permite testar código revisado em host descartável; publicação no Marketplace usa registros assinados. Não há chaves privadas nem credenciais nos downloads. O exemplo de idioma é propositalmente parcial. O exemplo Django exige ativação confiável explícita e não é complemento de sistema de RPG. As capturas reais e sua procedência estão em [assets/examples/previews](assets/examples/previews/README.md).

`npm test` funciona num checkout independente do site. Para executar também os testes opcionais de superfícies contra o runtime real do host:

```sh
GRAVEWRIGHT_SOURCE=/caminho/para/gravewright node --test scripts/*.test.mjs
```

No PowerShell, defina `$env:GRAVEWRIGHT_SOURCE='C:/caminho/para/gravewright'` antes do mesmo `node --test`. Sem caminho explícito, os casos de integração com o host são pulados com explicação; testes de fonte/sintaxe, comportamento dos pacotes e Markdown continuam. A integração usa ModuleRuntime/API de domínio reais com DOM/transporte simulados. Ela complementa a instalação nativa e a verificação em navegador descritas em cada guia.

O pacote de Blueprints inclui seu próprio verificador; consulte o README baixado e execute `uv run --locked python data/blueprint-examples/check-examples.py --host .` na raiz de um host descartável após extrair ali. Ele ignora `.env`/apps do operador, isola armazenamento e proíbe consultas ao banco. Valida todos os tipos de nó e prevê ações; propriedade dos alvos, permissões de GM/jogador e efeitos ao vivo ainda exigem o fluxo documentado de Test behavior/playtest.

## Tutoriais de implementação e mapa de capacidades

O [catálogo de implementação](docs/pt-BR/tutorial-index.html) acrescenta **30 artigos bilíngues** e **22 novos projetos-fonte em ZIP**, além dos exemplos por kind existentes. Comece por [seu primeiro módulo](docs/pt-BR/tutorial-first-module.html), uma [ação na ficha existente](docs/pt-BR/tutorial-sheet-module.html), um [módulo de diário](docs/pt-BR/tutorial-journal-module.html) ou pelo [sistema original completo](docs/pt-BR/tutorial-complete-system.html). Cada projeto traz arquivos, instalação e ativação, campos de entrada, ações executáveis, resultados observáveis, tratamento de falhas e prompt de adaptação com IA. Os guias cobrem atores, tokens, cenas, itens, combate, cartas, áudio, chat/dados, missões, tabelas de rolagem, compêndios, arquivos, armazenamento, tradução, personalização e integração confiável de servidor.

O [mapa de capacidades de extensão](docs/pt-BR/tutorial-capability-map.html) indexa **237 métodos públicos de domínio**, **17 operações do SDK original** e **16 superfícies de montagem**, além de helpers de ciclo de vida, eventos, recursos, armazenamento, modais e tradução. Ele aponta para projetos de implementação existentes quando disponíveis e para os guias canônicos da API e dos domínios nas capacidades introduzidas na 0.3.2; os 22 projetos anteriores não implementam todos os métodos novos. O Map Builder liga os **quatro kinds de Objeto Inteligente**, os dois kinds de conexão e os **49 tipos de nó**, incluindo o controle de shader da 0.3.3, aos seus grafos completos. Essas quantidades descrevem a cópia do contrato 0.5.2 e o catálogo autoral versionados, não resultados de testes nem suporte a combinações arbitrárias. O mapa distingue packs mutáveis da campanha, coleções de sistema instalado e catálogos locais do operador.

`content/tutorials.mjs` agrega os guias e pacotes autorais de `content/tutorial-*.mjs`. `scripts/build-examples.mjs` gera os projetos em `assets/tutorials/<project-id>/`, com o manifesto final na raiz de cada ZIP. O sistema completo combina fichas funcionais de ator/token, tipos originais de item/magia, iniciativa armazenada e três packs em um único sistema instalável. Pacotes de idioma são ativados por mesa no VTT 0.4.0 e globalmente nos hosts antigos usados pelos tutoriais originais; cada conta escolhe seu idioma; módulos de navegador são ativados por campanha; apps Django exigem ativação explícita pelo dono. O guia de distribuição inclui assinador local e autoteste sintético; não cria chaves reais nem publica releases. Confira [licenças e procedência](THIRD_PARTY_NOTICES.md) antes de reutilizar um projeto.

O snapshot dos contratos está versionado em `content/extension-contracts.json`, fixado no **Gravewright 0.5.2**, revisão **ee3ecdbafca052c56fcec90c30b7a0386e4a320a**. O SDK é o **1.4.0**, um número só para o contrato inteiro. `npm run build` e o `npm test` normal usam fontes locais e esse snapshot; não procuram checkout pai do host, não buscam SDK remoto nem exigem repositório vizinho. Informar `GRAVEWRIGHT_SOURCE` ativa somente as verificações opcionais dependentes do host.

### Atualizar explicitamente o snapshot dos contratos

Atualize esse snapshot ao mudar a revisão documentada do host ou seus contratos públicos, não ao alterar textos ou capturas. Use checkout separado e escolhido explicitamente na revisão publicada desejada. Revise as mudanças de API pública e preserve a compatibilidade declarada de cada exemplo. Em POSIX, defina:

```sh
export GRAVEWRIGHT_SOURCE=/caminho/para/gravewright
export GRAVEWRIGHT_REVISION=ee3ecdbafca052c56fcec90c30b7a0386e4a320a
```

No PowerShell, defina as mesmas variáveis apenas no processo:

```powershell
$env:GRAVEWRIGHT_SOURCE='C:/caminho/para/gravewright'
$env:GRAVEWRIGHT_REVISION='ee3ecdbafca052c56fcec90c30b7a0386e4a320a'
```

Salve o JavaScript abaixo como `data/site-maintenance/update-extension-contracts.mjs` no checkout do host escolhido explicitamente, fora da pasta publicada do site. Troque explicitamente a revisão ao documentar outra release. Ele lê bytes confirmados no Git, evitando atribuir edições pendentes a um commit; grava somente o snapshot do site e não altera configuração global do Git:

```javascript
import {execFileSync} from "node:child_process";
import {writeFile} from "node:fs/promises";
import {resolve} from "node:path";
if (!process.env.GRAVEWRIGHT_SOURCE || !process.env.GRAVEWRIGHT_REVISION) {
  throw new Error("Set GRAVEWRIGHT_SOURCE and GRAVEWRIGHT_REVISION explicitly.");
}
const source = resolve(process.env.GRAVEWRIGHT_SOURCE);
const git = (...args) => execFileSync("git", ["-c", "safe.directory=" + source.replaceAll("\\", "/"), "-C", source, ...args], {encoding:"utf8", maxBuffer:8*1024*1024});
const revision = git("rev-parse", "--verify", process.env.GRAVEWRIGHT_REVISION + "^{commit}").trim();
const committed = path => git("show", revision + ":" + path);
const hostVersion = committed("pyproject.toml").match(/^version\s*=\s*"([^"]+)"/m)?.[1];
if (!hostVersion) throw new Error("The committed host project has no version.");
const registry = JSON.parse(committed("gravewright/modules/contracts/registry.json"));
const frontend = JSON.parse(committed("gravewright/modules/contracts/frontend.json"));
const snapshot = {hostVersion, sourceRevision:revision, frontend, operations:registry.operations, surfaces:registry.domains, events:registry.events};
await writeFile("content/extension-contracts.json", JSON.stringify(snapshot, null, 2) + "\n");
console.log("Updated contract snapshot from " + revision + " (" + hostVersion + ")");
```

Execute o utilitário salvo a partir da **raiz do repositório do site**. Em POSIX:

```sh
node '/caminho/para/gravewright/data/site-maintenance/update-extension-contracts.mjs'
```

No PowerShell:

```powershell
node 'C:/caminho/para/gravewright/data/site-maintenance/update-extension-contracts.mjs'
```

Revise o diff do JSON e as conveniências de `domain-api.js`; atualize receitas, links de capacidades e testes quando assinaturas ou permissões mudarem. Sincronize a documentação técnica de um checkout cujo HEAD seja essa mesma revisão usando `scripts/sync-project-docs.mjs --source <caminho>`. Mantenha `content/reference/catalog.json`, procedência dos contratos e versão pública documentada alinhados. Depois rode `npm test` e execute explicitamente integração com host, testes nativos e de navegador com dados descartáveis. Build estático aprovado não comprova instalação, persistência, autorização ou aparência no VTT.

## Comandos de preview

Use Node.js 22 ou superior. **Não há dependências npm para instalar.**

```sh
git clone https://github.com/Gravewright/site.git
cd site
npm run build
npm start
```

Abra **http://127.0.0.1:4173**. Pressione Ctrl+C para encerrar. Para outra porta, use `PORT=4174 npm start` em shells POSIX ou o seguinte no PowerShell:

```powershell
$env:PORT='4174'
npm start
```

O servidor escuta somente no computador local e serve os arquivos existentes; ele não refaz o build nem acompanha alterações nos fontes. Depois de editar, execute `npm run build` e atualize o navegador. Também é possível abrir o HTML diretamente; o servidor local é preferível para copiar comandos e carregar legendas de vídeo.

## Colocar suas imagens e vídeos

O [MEDIA.pt-BR.md](MEDIA.pt-BR.md) lista todos os nomes de arquivo, textos alternativos nos dois idiomas, sugestões de captura, dimensões, capas, legendas e transcrições.

1. Coloque os arquivos exatamente nos caminhos indicados. As capturas podem ter arquivos separados por idioma em `files.en` e `files.pt`, usando `file` como alternativa compartilhada.
2. Execute `npm run build` novamente e atualize a página.
3. Quando terminar de adicionar as mídias, rode `npm run check:media`.

Enquanto faltarem arquivos, o site mostra placeholders com o nome esperado. Não faz requisições para imagens ou vídeos inexistentes. Vídeos reais usam controles nativos, sem reprodução automática, com legendas por idioma e links de transcrição quando fornecidos. Revise os textos alternativos se a captura final mostrar algo diferente da descrição preparada.

## Editar o site

| Arquivo | Função |
| --- | --- |
| `content/site.mjs` | Textos em inglês/português, versão pública, links da release e comandos |
| `content/wiki.mjs`, `content/ai-guides.mjs` | Procedimentos do produto e guias de desenvolvimento com IA nos dois idiomas |
| `content/reference/` | Cópia completa da referência técnica e catálogo com revisão de origem |
| `content/tutorials.mjs`, `content/tutorial-*.mjs` | Guias bilíngues por tarefa, fontes completos dos projetos e receitas executáveis |
| `content/extension-contracts.json`, `content/tutorial-capabilities.mjs` | Snapshot do contrato atualizado explicitamente e mapa de implementações |
| `scripts/build-examples.mjs` | Gera fontes e ZIPs de pacotes/superfícies/tutoriais a partir do conteúdo autoral; empacota fixtures Blueprint |
| `assets/examples/blueprints/` | JSON, verificador e README autorais dos Blueprints; `examples.zip` é gerado |
| `content/wiki-media.json`, `assets/wiki/` | Associação entre capturas e artigos, imagens reais e procedência |
| `scripts/build-knowledge.mjs`, `scripts/markdown.mjs` | Páginas estáticas de conhecimento e renderização de Markdown |
| `knowledge.css`, `knowledge.js` | Layouts da documentação e busca local no texto completo |
| `content/media.json` | Caminhos compartilhados/por idioma, dimensões, títulos, textos alternativos, sugestões de captura e duração do vídeo |
| `scripts/build.mjs` | Template compartilhado que gera os dois HTMLs |
| `styles.css` | Estilos do template e adaptações responsivas/de mídia |
| `script.js` | Menu móvel, troca de idioma mantendo a seção, botão de copiar e animações que respeitam movimento reduzido |
| `assets/icon.svg` | Ícone original do template, sem alterações |
| `scripts/serve.mjs` | Servidor local com suporte a intervalos de bytes para vídeos |
| `scripts/check.mjs` | Verificações de páginas geradas, arquivos por idioma, metadados e acessibilidade |

Edite os arquivos-fonte e gere novamente. `npm run build` grava `index.html`, `pt-br.html`, `docs/`, `wiki/`, `MEDIA.md`, `MEDIA.pt-BR.md`, `knowledge-search.json`, `content/knowledge-manifest.json`, `sitemap.xml`, fontes e ZIPs de pacotes/superfícies em `assets/examples/` e projetos em `assets/tutorials/`. O JSON/verificador/README em `assets/examples/blueprints/` são entradas revisadas; gere o arquivo ZIP novamente depois de alterá-las. Inclua os arquivos gerados na mesma revisão e commit dos seus fontes.

Ao substituir uma mídia, revise sua versão real, idioma, dimensões, enquadramento, legendas, licença, hashes e procedência em `content/media.json`, `content/wiki-media.json` e no README dos recursos correspondentes. Uma captura existente da 0.3.0 continua sendo da 0.3.0 quando o download público muda para 0.3.2. Atualize a procedência das capturas somente após produzir e revisar novas mídias.

Todas as páginas já contêm seus textos e funcionam sem JavaScript. A referência acompanha o projeto Django atual e informa a revisão de origem. Não são usados fontes externas, rastreadores ou scripts de CDN.

Ao publicar uma versão do VTT, atualize `publicVersion`, os textos da release e as capturas juntos e gere as páginas novamente. O link de download e a versão nos dados estruturados vêm de `publicVersion`; confira antes se o ZIP público está disponível. Os dois idiomas devem informar o mesmo estado da release e a necessidade do Translator para outros idiomas da interface.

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
