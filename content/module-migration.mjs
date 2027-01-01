// Keep old URLs useful without presenting retired package APIs as current ones.
export const historicalSiteRevision = '23ae16871c4ca0512377626712086d020204bdd6';

export function migrationArticle(article) {
  const result = {...article, group: 'migration', sourcePaths: ['docs/en/module-api.md', 'docs/pt-BR/module-api.md', 'docs/en/module-upgrade.md', 'docs/pt-BR/module-upgrade.md']};
  for (const locale of ['en', 'pt']) {
    const pt = locale === 'pt';
    const path = `docs/${pt ? 'pt-BR' : 'en'}/${article.slug}.html`;
    const history = `https://github.com/Gravewright/site/blob/${historicalSiteRevision}/${path}`;
    result[locale] = {
      title: `${article[locale].title} — ${pt ? 'migração' : 'migration'}`,
      summary: pt ? 'Esta receita pertence à API anterior. Use a referência atual para criar ou adaptar um pacote para o VTT 0.6.x.' : 'This recipe belongs to the retired API. Use the current reference to create or port a package for VTT 0.6.x.',
      body: pt ? `## Use a API atual

O VTT 0.6.x tem uma API de módulos no navegador: o pacote exporta \`setup(api)\`. Comece pela [referência completa](docs:module-api), pelos [formatos e instalação de pacotes](docs:modules) e pelo [guia de migração](docs:module-upgrade). Fichas, regras, itens, traduções e imagens de um sistema ficam em um único pacote.

Esta URL pertencia a um exemplo para hosts anteriores à 0.6.0. Seus contratos de montagem, callbacks, métodos e manifesto não são uma declaração de compatibilidade com a API atual. Pacotes Python/Django deixaram de ser carregados; os serviços internos do host não são uma segunda interface de extensão. Alterar apenas a faixa de versões de um manifesto não adapta o código.

## Preserve e valide a migração

Dados salvos, compêndios e traduções existentes são preservados pelo host. Compare as assinaturas e permissões antes de portar o exemplo. Use uma instalação descartável, teste mestre e jogador, confira conflitos e repetição de operações, e libere assinaturas, janelas e recursos ao encerrar o módulo.

As [fontes e instruções históricas](${history}) permanecem fixadas à revisão anterior do site, para consultar a versão originalmente documentada. Os ZIPs antigos também foram preservados; eles não foram portados ou validados para o VTT 0.6.1.

O projeto permanece Alpha e está em feature freeze para preparar a primeira versão estável. A API não está congelada; mudanças de contrato continuam documentadas e validadas.
` : `## Use the current API

VTT 0.6.x has one browser module API: a package exports \`setup(api)\`. Start with the [complete reference](docs:module-api), [package formats and installation](docs:modules) and the [migration guide](docs:module-upgrade). A system keeps its sheets, rules, items, translations and artwork in one package.

This URL previously described an example for hosts before 0.6.0. Its mounting contracts, callbacks, methods and manifest do not establish compatibility with the current API. Python/Django packages are no longer loaded; internal host services are not a second extension interface. Changing a manifest's version range alone does not port its code.

## Preserve and validate the migration

The host preserves existing stored data, compendiums and translations. Compare signatures and permissions before porting the example. Use a disposable installation, test GM and player access, check conflicts and retried operations, and dispose of subscriptions, windows and resources when the module closes.

The [historical source and instructions](${history}) remain pinned to the previous site revision for readers using the originally documented version. Old ZIPs are preserved too; they have not been ported or validated for VTT 0.6.1.

The project remains Alpha and is in feature freeze while preparing its first stable release. The API is not frozen; contract changes still require documentation and validation.
`,
    };
  }
  return result;
}
