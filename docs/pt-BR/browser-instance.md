# Demo no navegador

[English](../en/browser-instance.md)

O botão **Demo** abre `/play/` com a mesa original do Gravewright 0.6.2 e uma campanha
Moonfall Vigil privada. O visitante é o único participante e o mestre. Não há
cadastro, servidor de aplicação, campanha compartilhada ou instalação. O site
entrega os arquivos do programa; não recebe comandos, fichas, chat, rolagens ou
mídias enviados para a mesa.

As views, os templates, JavaScript, CSS, serviços e consumer Channels originais
vêm do commit público fixado em `scripts/browser-lock.json`. JavaScript inicia
um Web Worker com Pyodide/WebAssembly. O Python original e o SQLite executam
nesse worker, no computador do visitante. Não é uma reescrita do VTT em
JavaScript nem um servidor Python remoto.

`gravewright-browser-sw.js` encaminha as requisições HTTP da interface original
por portas de mensagens ao worker. `native-transport.js` adapta o transporte
WebSocket ao mesmo consumer local. Não é aberta conexão de rede para a campanha.
Os arquivos estáticos nativos são copiados sem alterações, exceto pela recompilação
de compatibilidade do Pixi registrada abaixo; a página renderizada
recebe apenas o script que conecta esse transporte. O service worker identifica
os frames da mesa e preserva o funcionamento normal do site. O roteamento
sobrevive à suspensão do service worker. Requisições externas da mesa são
bloqueadas, inclusive pela política de segurança de conteúdo.

As respostas estáticas preservam a URL nativa `/static/`, lendo os bytes de
`/play/static/`. Imports relativos precisam permanecer no namespace do import
map do host para que Personagens e mesa compartilhem o controle de arrastar.
Devolver diretamente a resposta do arquivo baixado altera sua URL base e cria
instâncias separadas, impedindo silenciosamente a colocação de personagens.
Esse mapeamento público também atende aos module workers nativos. O launcher
aguarda a ativação do novo worker de roteamento antes de abrir a mesa.

Banco SQLite, mídias enviadas, pacotes instalados, configuração e segredo local
ficam em `/host/data`, no sistema de arquivos virtual do worker. O IDBFS persiste
isso no **IndexedDB do perfil do navegador do visitante**. Respostas que informam
alterações só são entregues depois da gravação. Uma Web Lock impede que abas
independentes sobrescrevam o mesmo banco. Outro perfil de navegador recebe outra
campanha. Limpar os dados do site remove a campanha local; navegação privada e
políticas de remoção do navegador também afetam a retenção. Não há backup na
nuvem. Falhas de armazenamento são exibidas e impedem novas alterações.

A campanha inicial usa as artes autorizadas que já estavam no site: Moonfall
Abbey, os três personagens originais com fichas PDF mapeadas e editáveis, portas,
paredes, luzes, um baú de tesouro, guia de seis páginas, missão, tabela de
rolagem, Lantern Watch e Trail to the archive. A abadia fica dentro da Isle of
Lanterns, um mapa hexagonal com regiões, lugares e viagem prontos para usar. A
campanha é criada no primeiro acesso e não é reiniciada ao
recarregar. As alterações passam pelos serviços e pela persistência originais.

O Translator oficial 0.2.2 acompanha a demo com sua licença MIT e é instalado
pelo instalador nativo de pacotes. `?lang=pt-BR` escolhe português no primeiro
acesso; depois é preservada a escolha de idioma salva pelo visitante.

Uma campanha salva por uma versão anterior da demo abre na atual. As migrações
nativas rodam no banco do visitante, e um Translator antigo que veio com a demo é
substituído pelo mesmo instalador. Quem o removeu mantém essa escolha.

## Detecção de paredes no primeiro uso

A detecção de paredes precisa de scikit-learn e SciPy, cerca de 19 MB; o NumPy já é carregado com a mesa, que o usa na visão dos tokens. Abrir
a mesa não baixa essas bibliotecas. O primeiro clique em **Detectar paredes** mostra
um aviso de download, mantém a mesa utilizável e abre a ferramenta nativa quando
tudo está pronto. O adaptador adia somente a importação desse serviço do host; o
código, os limites e os resultados não mudam. Os arquivos vêm de `play/runtime/`.

## Limites do navegador

A demo executa a mesa nativa localmente. Multiplayer, servidor MCP, processos
externos de assistentes/ComfyUI, instaladores e subprocessos do sistema
operacional precisam do aplicativo para download. O navegador não pode iniciar
esses processos. Marketplace e verificação automática de versões não estão
configurados nesse perfil local. Isso não substitui a interface por ferramentas
simuladas. São necessários WebAssembly, IndexedDB, Service Workers, Web Locks e
WebGL, com HTTPS (ou localhost).

As mensagens de grupo usam uma camada de canais em memória que entrega sem tarefas
auxiliares, pois o código síncrono do host não pode esperar outras tarefas nesse worker.

Não há necessidade do listener TCP do Daphne. O adaptador executa Python síncrono
sequencialmente no worker dedicado em vez de usar threads; o processamento nativo
de automações com atraso é iniciado. `DJANGO_ALLOW_ASYNC_UNSAFE` fica restrito a
esse perfil de navegador. O HTTP usa o Client interno do Django, com seus próprios
cookies e autenticação local, sem expor um endpoint de rede. Nenhuma configuração
de segurança do VTT para download foi alterada.

O runtime atual usa CPython 3.14.2 / Pyodide 314.0.8. Dependências Python puras
mantêm as versões do ambiente travado do host. Wheels Emscripten fornecem Pillow
12.2.0, cryptography 47.0.0, MarkupSafe 3.0.3, rpds-py 0.30.0, scikit-learn 1.8.0,
SciPy 1.18.0 e NumPy 2.4.6, além dos fusos horários do tzdata 2025.3. Pillow,
cryptography e as bibliotecas de análise diferem das versões desktop; mudanças no host ou runtime exigem
novos testes de compatibilidade no navegador.

## Recriar e verificar

Use o ambiente Python do checkout público fixado, com suas dependências travadas
instaladas. O build lê somente arquivos versionados daquele commit, nunca `.env`,
banco, mídias ou extensões instaladas. Downloads do runtime têm SHA-256 fixado.
Licenças permanecem nas distribuições e em `play/runtime/`.
`play/host-provenance.json` registra hashes do código e dos arquivos compactados.

O host 0.6.2 já inclui a correção de contagem zero do Pixi no build nativo.
A distribuição do navegador usa esses assets versionados diretamente, sem
patch adicional. O patch histórico preservado documenta o build anterior da
0.4.0 e não é mais aplicado. Os hashes ficam em `host-provenance.json`.
O build também calcula uma versão a partir do launcher, worker, adaptadores
Python e arquivos compactados. O launcher passa essa versão aos downloads do
worker para que visitantes existentes recebam o pacote atualizado em vez de
reutilizar o host de um build anterior no cache.

```sh
/caminho/host/.venv/bin/python scripts/build-browser.py --host /caminho/host --node /caminho/node
npm test
/caminho/python-com-playwright scripts/test-browser.py --browser /caminho/chromium
/caminho/python-com-playwright scripts/test-browser-tokens.py --browser /caminho/chromium
/caminho/python-com-playwright scripts/test-browser-upgrade.py --browser /caminho/chromium --previous /caminho/site-anterior
```

O teste abre um **servidor de arquivos estáticos**, usa a interface original e
reinicia o navegador com o mesmo perfil para verificar a persistência. O log do
servidor separa downloads do programa de requisições HTTP virtuais locais:
comandos da campanha nunca devem chegar ao servidor. Avisos de operação inválida
do WebGL reprovam o teste em todos os contextos, inclusive após reiniciar e com
outro visitante. Perfis e resultados ficam em `test-results/`, ignorado pelo Git.
O cenário de tokens arrasta personagens com o ponteiro para Moonfall, um mapa
vazio novo e um dungeon gerado pelos controles procedurais do Construtor.
Verifica os tokens renderizados, os registros persistidos e a restauração em
outro processo do navegador. `--origin https://gravewright.com` repete o teste
na demo publicada com um perfil descartável; a campanha continua local.

O cenário de atualização cria uma campanha em uma versão anterior da demo e abre a
atual no mesmo perfil de navegador. Confere o chat e os tokens salvos, envia um mapa,
baixa as bibliotecas de análise sob demanda, detecta e confirma paredes e abre uma
mesa em português. Extraia a versão anterior com `git archive` em uma pasta ignorada;
sem `--previous`, o teste cobre somente a versão atual.

`play/host.zip`, `play/dependencies.zip`, `play/runtime/` e `play/static/` são
artefatos públicos do programa, sem dados de usuários. O GitHub Pages precisa
servir `.mjs` como JavaScript e `.wasm` como WebAssembly. Preserve `.nojekyll` e
o service worker na raiz, cujo escopo inclui `/game`, `/api`, `/inside` e
`/static`. O domínio de produção serve este site na raiz.
