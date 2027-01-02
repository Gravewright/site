// Product procedures derived from the public Gravewright 0.6.2 project.
import { release062 } from './release-062.mjs';
import { release061 } from './release-061.mjs';
import { release060 } from './release-060.mjs';
import { floors } from './floors.mjs';
import { release052 } from './release-052.mjs';
import { release051 } from './release-051.mjs';
import { release050 } from './release-050.mjs';
import { release046 } from './release-046.mjs';
import { release045 } from './release-045.mjs';
import { release044 } from './release-044.mjs';
import { release043 } from './release-043.mjs';
import { release042 } from './release-042.mjs';
import { release041 } from './release-041.mjs';
const userGuide = ['docs/en/user-guide.md', 'docs/pt-BR/user-guide.md'];
const builderGuide = ['docs/en/map-builder.md', 'docs/pt-BR/map-builder.md'];
const releaseNotes = ['docs/releases/0.3.2.md', 'docs/releases/0.3.3.md', 'docs/releases/0.3.8.md', 'docs/releases/0.3.9.md', 'docs/releases/0.3.10.md', 'docs/releases/0.4.0.md', 'docs/releases/0.4.1.md', 'docs/releases/0.4.2.md', 'docs/releases/0.4.3.md', 'docs/releases/0.4.4.md', 'docs/releases/0.4.5.md', 'docs/releases/0.4.6.md', 'docs/releases/0.5.0.md', 'docs/releases/0.5.1.md', 'docs/releases/0.5.2.md'];
const article = (slug, group, sourcePaths, en, pt, related = [], mediaIds = []) => ({
  slug, group, sourcePaths, en, pt, related, mediaIds,
});
const text = (title, summary, body) => ({ title, summary, body });

export const wikiArticles = [
  release062,
  release061,
  floors,
  release060,
  release052,
  release051,
  release050,
  release046,
  release045,
  release044,
  release043,
  release042,
  release041,
  article('getting-started', 'start', [...userGuide, 'README.md', 'README.pt-BR.md'],
    text('Your first session', 'Go from an installed Gravewright to a shared scene with characters, notes and dice.', `
## Choose your role

Gravewright is a self-hosted virtual tabletop played in a browser. One person operates the installation; campaign game masters prepare the adventure; players join campaigns. These responsibilities are related but have different permissions. Version 0.6.1 is an alpha preview: plan a short rehearsal before relying on a new feature during play.

If someone already hosts your game, ask for its address and invitation code. You do not need another server installation to join.

## Prepare your first game

1. The host follows [Installation](wiki:installation), opens the graphical launcher, chooses **Prepare and start** and opens the supplied address. On a new installation, create the first owner at **/setup**.
2. The owner creates a campaign in the campaign library. Choose the native PDF system or a compatible installed system for the sheets you intend to use.
3. Open the tabletop. Create or upload a scene, configure its grid and prepare it privately.
4. Create actors, attach or configure their sheets, assign player access and place their tokens.
5. Add a journal or handout. Check which content each player can read.
6. Invite a player with a campaign code. Use a separate player session to verify the result.
7. Choose **Activate for players** on the prepared scene. Send a chat message and try **1d20 + 3** in the dice interface.

## Check the result

Both sessions should show the intended broadcast scene. The player should control their character and see only shared material. Opening a private scene as GM does not broadcast it. Saving a Map Builder project does not generate or broadcast a scene.

## If something is missing

Check campaign membership, document permissions and the broadcast scene before reuploading content. For an empty canvas, confirm that the browser supports WebGL and inspect network errors. Reconnecting or refreshing reloads the state authorized for that account. Keep a backup of the installation before significant imports or updates.
`),
    text('Sua primeira sessão', 'Da instalação a uma cena compartilhada com personagens, anotações e dados.', `
## Escolha seu papel

Gravewright é uma mesa virtual hospedada por você e acessada pelo navegador. Uma pessoa opera a instalação; os mestres de cada campanha preparam a aventura; jogadores entram nas campanhas. Essas responsabilidades têm permissões diferentes. A versão 0.6.1 é uma prévia alpha: ensaie recursos novos antes de depender deles durante a partida.

Se alguém já hospeda sua mesa, peça o endereço e o código de convite. Não é necessário instalar outro servidor para participar.

## Prepare sua primeira partida

1. O responsável segue [Instalação](wiki:installation), abre o launcher gráfico, escolhe **Preparar e iniciar** e abre o endereço informado. Numa instalação nova, cria o primeiro proprietário em **/setup**.
2. O proprietário cria uma campanha na biblioteca. Escolha o sistema PDF nativo ou um sistema instalado compatível com as fichas pretendidas.
3. Abra a mesa. Crie ou envie uma cena, configure a grade e prepare-a em particular.
4. Crie atores, anexe ou configure suas fichas, conceda acesso aos jogadores e coloque seus tokens.
5. Adicione um diário ou material. Confira o que cada jogador pode ler.
6. Convide um jogador com um código da campanha. Use outra sessão como jogador para conferir o resultado.
7. Escolha **Ativar para jogadores** na cena preparada. Envie uma mensagem e experimente **1d20 + 3** na interface de dados.

## Confira o resultado

As duas sessões devem mostrar a cena transmitida pretendida. O jogador deve controlar seu personagem e ver somente os materiais compartilhados. Abrir uma cena privada como mestre não a transmite. Salvar um projeto do Map Builder não gera nem transmite uma cena.

## Se algo estiver faltando

Confira vínculo com a campanha, permissões dos documentos e cena transmitida antes de reenviar conteúdo. Se o tabuleiro estiver vazio, confira suporte a WebGL e erros de rede no navegador. Reconectar ou atualizar recarrega o estado autorizado para aquela conta. Faça backup antes de importações ou atualizações importantes.
`), ['installation', 'campaigns', 'scenes']),

  article('installation', 'setup', ['docs/en/launcher.md', 'docs/pt-BR/launcher.md', 'docs/en/windows-runner.md', 'docs/pt-BR/windows-runner.md', 'docs/en/linux-runner.md', 'docs/pt-BR/linux-runner.md', 'docs/en/macos-runner.md', 'docs/pt-BR/macos-runner.md'],
    text("Install and start Gravewright", "Choose your platform package and use the graphical launcher to prepare, start, stop and repair the VTT.", `## Choose your download

Download the complete **Windows**, **Linux** or **macOS** package for your computer from the official 0.6.1 release. Extract the entire package into a writable folder; do not move the executable away from its application files.

| Platform | Graphical package | Open after extraction |
| --- | --- | --- |
| Windows x64 | Windows ZIP | Gravewright.exe |
| Linux x64 | Linux ZIP, including AppImage | The included Gravewright AppImage |
| macOS Apple Silicon | macOS ARM64 ZIP | Gravewright.app |
| macOS Intel | macOS x64 ZIP | Gravewright.app |

The graphical packages include their own launcher runtime. The first preparation downloads missing VTT dependencies and needs internet. Windows requires Windows 10 version 1803 or newer, or Windows 11. The included AppImage targets x86_64 with glibc 2.35+ and FUSE. Linux ARM64 does not currently have a graphical package. macOS requires 13.5 or newer; Intel Macs also require Apple's Command Line Tools and SDK. Graphical packages are currently unsigned and unnotarized. See the [launcher reference](docs:launcher) and your platform guide for requirements.

## Prepare, play and stop

1. Open Gravewright and click **Prepare and start**. Keep the window open while it prepares dependencies, migrations and assets.
2. When the VTT is ready, open the browser with **Open VTT** if it did not open automatically. The default local address is **http://127.0.0.1:3000**.
3. On a new installation, create the owner account at **/setup**. Enter the campaign library and prepare your first table.
4. Use **Start VTT** on subsequent launches. Keep the launcher open while playing.
5. Use **Stop VTT** to shut down cleanly. Closing the browser alone leaves the server running; closing the launcher asks whether to stop it.

Launcher **Settings** controls its language, port and automatic browser opening. The VTT's own language, installation name and network access are configured inside the VTT. Changing the launcher's language does not translate the table.

## Find your files

Defaults stay inside this installation: secrets in **.env**, installation preferences in **data/configuration.json**, database in **data/gravewright.sqlite3**, uploads and packages in **data/media/**, application logs in **data/logs/**, launcher preferences/logs in **data/launcher/** and tools/caches in **data/runner/**. Preserve the complete matching configuration, database and media in a backup. Two extracted installations keep independent state. See [settings migration and recovery](docs:upgrading) before upgrading an older host.

## Recover from a startup problem

**Open logs** opens the launcher's diagnostic folder. **Verify installation** can apply pending migrations and collect assets; it is not a read-only inspection. **Repair installation** repeats dependency preparation without erasing campaigns. Back up before a repair involving a new schema. After moving the complete installation, the launcher prepares its new location. A permission error reports the path that must be made writable; no global-storage fallback is used.

Follow [Windows](docs:windows-runner), [Linux](docs:linux-runner) or [macOS](docs:macos-runner) for graphical preparation and recovery. The Linux package contains an AppImage alongside the application files; keep the complete extracted folder together.

Network reachability follows the VTT's network settings. A working loopback address alone does not make the table available to remote players. Follow [hosting](docs:deployment) for LAN/public access, HTTPS and WebSockets.
`),
    text("Instalar e iniciar o Gravewright", "Escolha o pacote da plataforma e use o launcher gr\u00e1fico para preparar, iniciar, parar e reparar o VTT.", `## Escolha seu download

Baixe o pacote completo **Windows**, **Linux** ou **macOS** para seu computador na release oficial 0.6.1. Extraia o pacote inteiro numa pasta gravável; mantenha o executável junto aos arquivos da aplicação.

| Plataforma | Pacote gráfico | Abra após extrair |
| --- | --- | --- |
| Windows x64 | ZIP Windows | Gravewright.exe |
| Linux x64 | ZIP Linux, com AppImage | O AppImage do Gravewright incluído |
| macOS Apple Silicon | ZIP macOS ARM64 | Gravewright.app |
| macOS Intel | ZIP macOS x64 | Gravewright.app |

Os pacotes gráficos incluem o runtime do launcher. O primeiro preparo baixa dependências ausentes do VTT e precisa de internet. O Windows exige Windows 10 versão 1803 ou superior, ou Windows 11. O AppImage incluído atende x86_64 com glibc 2.35+ e FUSE. O Linux ARM64 ainda não tem pacote gráfico. O macOS exige 13.5 ou superior; Macs Intel também precisam das Command Line Tools e SDK Apple. Os pacotes gráficos ainda não têm assinatura nem notarização. Confira a [referência do launcher](docs:launcher) e o guia da plataforma.

## Prepare, jogue e encerre

1. Abra o Gravewright e clique em **Preparar e iniciar**. Mantenha a janela aberta durante o preparo de dependências, migrações e assets.
2. Quando o VTT estiver pronto, use **Abrir VTT** se o navegador não abrir automaticamente. O endereço local padrão é **http://127.0.0.1:3000**.
3. Numa instalação nova, crie a conta proprietária em **/setup**. Entre na biblioteca de campanhas e prepare a primeira mesa.
4. Nas próximas execuções, use **Iniciar VTT**. Mantenha o launcher aberto durante a partida.
5. Use **Parar VTT** para encerrar corretamente. Fechar somente o navegador mantém o servidor ativo; fechar o launcher pergunta se deseja pará-lo.

As **Configurações** do launcher controlam seu idioma, porta e abertura automática do navegador. O idioma do VTT, nome da instalação e acesso de rede são configurados dentro do VTT. Alterar o idioma do launcher não traduz a mesa.

## Encontre seus arquivos

Os padrões ficam na instalação: segredos em **.env**, preferências da instalação em **data/configuration.json**, banco em **data/gravewright.sqlite3**, uploads e pacotes em **data/media/**, logs da aplicação em **data/logs/**, preferências/logs do launcher em **data/launcher/** e ferramentas/caches em **data/runner/**. Preserve o conjunto correspondente de configuração, banco e mídias no backup. Duas instalações extraídas mantêm estados independentes. Leia [migração de configurações e recuperação](docs:upgrading) antes de atualizar um host antigo.

## Recupere uma falha de inicialização

**Abrir logs** abre a pasta de diagnóstico do launcher. **Verificar instalação** pode aplicar migrações pendentes e coletar assets; não é uma consulta somente de leitura. **Reparar instalação** repete o preparo das dependências sem apagar campanhas. Faça backup antes de um reparo que envolva novo esquema. Depois de mover a instalação completa, o launcher prepara o novo local. Erros de permissão informam o caminho que precisa ser gravável; não há desvio para armazenamento global.

Consulte [Windows](docs:windows-runner), [Linux](docs:linux-runner) ou [macOS](docs:macos-runner) para preparo gráfico e recuperação. O pacote Linux contém um AppImage junto aos arquivos da aplicação; mantenha a pasta extraída completa.

O acesso de rede segue as configurações do VTT. Um endereço loopback funcionando não disponibiliza a mesa a jogadores remotos. Siga [hospedagem](docs:deployment) para acesso local/público, HTTPS e WebSockets.
`), ['getting-started', 'backups-updates']),

  article('campaigns', 'campaign', [...userGuide, ...releaseNotes, 'gravewright/campaigns/services.py', 'gravewright/campaigns/streamer.py'],
    text('Campaigns, invitations and players', 'Create a campaign, invite people and distinguish player accounts from spectator links.', `
## Create the campaign

The installation owner creates campaigns in the campaign library at **/inside**. Choose a meaningful name, cover and system appropriate to your sheets. Open the campaign to prepare its tabletop. A campaign keeps its own membership and resources; joining one does not grant access to another.

The built-in **Gravewright PDF System** is a general sheet foundation. Other RPG systems are installed separately. Confirm compatibility before building a campaign around an optional package.

## Choose or change the cover

1. Open campaign creation or editing in the library. Fill in the campaign fields and choose the cover source: **From computer** or **By URL**. Local images support PNG, JPEG or WebP, up to 5 MB.
2. For a local image, drag it onto the upload area or focus the file control and activate it with the keyboard. The operating system's file picker still opens when choosing a file. For a URL, use the URL field instead.
3. Inspect the preview before saving. **Remove image** clears a newly selected image or an existing saved cover. Selecting the already active source again keeps the current image; changing the source clears that selection so you can choose its replacement.
4. Save the form and check the campaign card. If validation fails, correct the indicated field and submit again.

Campaign dialogs and the other host forms use the same themed fields, upload controls, focus and error states. On a narrow screen, scroll within the modal to reach its actions. Actor and folder creation also use application modals: **Cancel** closes without creating the resource, and controls pause while saving. Keep the form open until success or a useful error appears.

## Invite a player

1. Ask the player to register at **/register**, or log in at **/login** if they already have an account.
2. As campaign GM, create an access code and choose its validity and maximum uses.
3. Give the player the host address and the code through your usual private channel.
4. Have them join the campaign, then check their membership and assign the appropriate actor and document access.
5. Revoke the code when it is no longer needed.

Successful entry by a new member increments the code's use count. If joining fails, check expiration, revocation, remaining uses and the campaign associated with the code. An account on the server does not automatically become a member of every campaign.

## Link a player to a sheet or remove a player

Open the participants list at the top of the table. It also shows who is away.

1. **Link sheet** chooses the character of a player. The player becomes an owner of that sheet, and the chat signs new messages and rolls with the character's name. Choose **No character** to undo it; the sheet permission remains.
2. **Expel from table** asks first and ends the player's access at once. A valid code still lets them join again, so revoke it when you do not want that.

Every GM is signed **GM** in the chat. \`/w GM\` reaches only the GMs.

## Control the accounts of the installation

The installation owner opens **Settings → Users** at **/inside** to create, edit, block and delete accounts and to set a new password. Blocking keeps the person's tables, sheets and messages. An account that owns tables can only be blocked. Registration at **/register** stays open; a new account still needs a code to enter a table.

## Prepare for the session

Choose **Manage campaign** on the campaign card to prepare its native documents, sheets and planning tools without entering the table. The [campaign manager](wiki:campaign-management) is available to campaign GMs, including co-GMs; it does not broadcast a scene or create table presence.

Use folders and clear names for scenes, actors and journals. Prepare private scenes without broadcasting them; activate the intended scene when the group is ready. If lobby/readiness controls are enabled, use them to coordinate the start.

## Use spectator access deliberately

A streamer link is restricted read-only access. It does not replace a player account and cannot edit the campaign or its Map Builder projects. Test what the spectator actually sees before broadcasting; private GM preparation and player document permissions still need deliberate configuration.

To troubleshoot a missing actor or journal, check resource access after confirming membership. To troubleshoot a missing map, check scene visibility and the current broadcast. See [Permissions](wiki:permissions) for a practical rehearsal.
`),
    text('Campanhas, convites e jogadores', 'Crie uma campanha, convide pessoas e diferencie contas de jogador de links de transmissão.', `
## Crie a campanha

O proprietário da instalação cria campanhas na biblioteca em **/inside**. Escolha nome, capa e sistema adequados às fichas. Abra a campanha para preparar a mesa. Cada campanha possui seus membros e recursos; entrar em uma não concede acesso às outras.

O **Gravewright PDF System** integrado oferece uma base genérica para fichas. Outros sistemas de RPG são instalados separadamente. Confira a compatibilidade antes de organizar sua campanha em torno de um pacote opcional.

## Escolha ou troque a capa

1. Abra a criação ou edição da campanha na biblioteca. Preencha os campos e escolha a origem da capa: do computador ou por URL. Imagens locais aceitam PNG, JPEG ou WebP, até 5 MB.
2. Para uma imagem local, arraste-a até a área de upload ou foque o controle de arquivo e o acione pelo teclado. Escolher um arquivo continua abrindo o seletor do sistema operacional. Para uma URL, use o campo de endereço.
3. Confira a prévia antes de salvar. **Remover imagem** limpa tanto uma imagem recém-selecionada quanto a capa já salva. Clicar novamente na origem ativa preserva a imagem; trocar de origem limpa a seleção para você escolher a substituta.
4. Salve e confira o cartão da campanha. Se houver erro de validação, corrija o campo indicado e envie novamente.

Os modais de campanha e os demais formulários do host compartilham campos, uploads, foco e estados de erro no tema da aplicação. Em telas estreitas, role dentro do modal até as ações. A criação de atores e pastas também usa modais da aplicação: **Cancelar** fecha sem criar o recurso, e os controles aguardam durante o salvamento. Mantenha o formulário aberto até receber sucesso ou uma mensagem de erro útil.

## Convide um jogador

1. Peça ao jogador que se cadastre em **/register**, ou entre por **/login** se já possuir conta.
2. Como mestre da campanha, crie um código de acesso e escolha validade e máximo de usos.
3. Envie o endereço da hospedagem e o código pelo canal privado que vocês utilizam.
4. Peça que ele entre na campanha; confira seu vínculo e atribua acesso ao ator e aos documentos apropriados.
5. Revogue o código quando ele não for mais necessário.

A entrada bem-sucedida de um novo membro incrementa o contador de usos. Se falhar, confira expiração, revogação, usos restantes e campanha associada. Ter conta no servidor não torna a pessoa membro de todas as campanhas.

## Vincule um jogador a uma ficha ou remova um jogador

Abra a lista de participantes no topo da mesa. Ela também mostra quem está desconectado.

1. **Vincular ficha** escolhe o personagem do jogador. Ele se torna dono da ficha, e o chat passa a mostrar o nome do personagem nas novas mensagens e rolagens. Escolha **Nenhum personagem** para desfazer; a permissão da ficha continua.
2. **Expulsar da mesa** pede confirmação e encerra o acesso na hora. Um código válido ainda permite entrar de novo, então revogue-o se não quiser isso.

Todo mestre aparece como **GM** no chat. \`/w GM\` chega só aos mestres.

## Controle as contas da instalação

O proprietário da instalação abre **Configurações → Usuários** em **/inside** para criar, editar, bloquear e excluir contas e definir uma nova senha. Bloquear preserva as mesas, fichas e mensagens da pessoa. Uma conta dona de mesas só pode ser bloqueada. O cadastro em **/register** continua aberto; uma conta nova ainda precisa de um código para entrar em uma mesa.

## Prepare a sessão

Escolha **Gerenciar campanha** no cartão da campanha para preparar documentos, fichas e planejamento nativos sem entrar na mesa. O [gestor de campanha](wiki:campaign-management) atende aos mestres da campanha, inclusive co-GMs; não transmite uma cena nem cria presença na mesa.

Use pastas e nomes claros para cenas, atores e diários. Prepare cenas privadas sem transmiti-las; ative a cena pretendida quando o grupo estiver pronto. Se os controles de lobby/prontidão estiverem habilitados, use-os para coordenar o início.

## Use o acesso de espectador intencionalmente

Um link de transmissão oferece acesso restrito de leitura. Não substitui uma conta de jogador e não permite editar a campanha nem projetos do Map Builder. Confira o que o espectador vê antes de transmitir; preparação privada do mestre e permissões de documentos continuam exigindo configuração.

Se faltar um ator ou diário, confira o acesso ao recurso depois de confirmar o vínculo. Se faltar um mapa, confira visibilidade da cena e transmissão atual. Veja um ensaio prático em [Permissões](wiki:permissions).
`), ['permissions', 'actors', 'scenes']),

  article('campaign-management', 'campaign', ['docs/en/campaign-management.md', 'docs/pt-BR/campaign-management.md', ...releaseNotes],
    text('Manage a campaign before play', 'Prepare the same campaign records outside the table, with seven GM planning and recovery tools.', `
## Open the GM workspace

Choose **Manage campaign** on the campaign card or its cover preview. Every current campaign GM can enter, including a co-GM with a participant account. Being the installation owner alone does not grant management access to a campaign where that account is only a player. Players and streamers use their authorized tabletop tools instead.

The manager and table share the same journals, quests, actors, sheets, items, scenes, library, audio, cards, compendiums, [clocks](wiki:clocks), [clues](wiki:clues) and [mind maps](wiki:mindmaps). Preparing here creates no table presence and changes no scene broadcast. Scene generation, scene updates and live actions retain their own explicit controls.

## Use the seven preparation tools

| Tool | Practical use |
| --- | --- |
| Personal dashboard | Pin documents and arrange panels for the next session, pending work, diagnostics and events |
| Session planner | Order scenes, encounters, quests, characters, audio and notes; keep a checklist and finish with a summary and pending work |
| Timeline and calendar | Record free-text world dates, optional calendar dates, upcoming events and linked documents |
| Quest columns | Change status, inspect prerequisites and assigned characters, and mark visible objectives complete |
| Connections | Inspect links and usages for characters, items, journals and scenes, including typed journal references |
| View as player | Inspect the server-filtered documents of a selected player in a read-only preview |
| History and trash | Compare journal revisions, restore a version or recover a deleted journal and its retained files |

Each GM has a personal dashboard; session plans and timeline records are shared GM preparation. These records are not delivered to players. The manager refreshes authorized state automatically. A conflict requires reviewing the current version; keep the draft open instead of silently replacing another GM's revision.

## Prepare and verify

1. Select the intended scene context without changing the table's broadcast.
2. Edit the native sheets and journals, prepare progress and link the session's documents.
3. Use **View as player** to inspect the intended audience, then test interactive actions in a separate player session.
4. Save before leaving the selected editor. Use journal history to compare a change before restoring it.
5. Enter the table and activate a scene only when the group is ready.

Campaign copies and exports include selected preparation and journal history; snapshots preserve campaign recovery state. Omitted targets do not acquire unrelated resource identities, and missing retained files prevent an incomplete restore. A campaign ZIP does not replace a consistent installation backup. See [the campaign reference](docs:campaign-management) and [backup and upgrade steps](wiki:backups-updates).
`),
    text('Gerenciar a campanha antes de jogar', 'Prepare os mesmos registros fora da mesa, com sete ferramentas de planejamento e recuperação do mestre.', `
## Abra a área do mestre

Escolha **Gerenciar campanha** no cartão ou na prévia da capa. Qualquer mestre atual da campanha pode entrar, inclusive um co-GM com conta de participante. Ser proprietário da instalação não concede esse acesso a uma campanha na qual a conta é apenas jogador. Jogadores e streamers utilizam suas ferramentas autorizadas na mesa.

Gestor e mesa compartilham diários, missões, atores, fichas, itens, cenas, biblioteca, áudio, cartas, compêndios, [relógios](wiki:clocks), [pistas](wiki:clues) e [mapas mentais](wiki:mindmaps). Preparar por aqui não cria presença na mesa nem altera a transmissão. Gerar/atualizar cenas e executar ações ao vivo continuam sendo operações explícitas.

## Use as sete ferramentas de preparação

| Ferramenta | Uso prático |
| --- | --- |
| Painel pessoal | Fixar documentos e organizar painéis de próxima sessão, pendências, diagnósticos e eventos |
| Planejador de sessões | Ordenar cenas, encontros, missões, personagens, áudio e notas; manter checklist e concluir com resumo e pendências |
| Cronologia e calendário | Registrar datas livres do mundo, datas de calendário opcionais, eventos futuros e documentos vinculados |
| Colunas de missões | Alterar status, conferir pré-requisitos/personagens atribuídos e concluir objetivos visíveis |
| Conexões | Examinar vínculos e usos de personagens, itens, diários e cenas, incluindo referências tipadas dos diários |
| Ver como jogador | Inspecionar os documentos filtrados pelo servidor para o jogador escolhido, em prévia somente leitura |
| Histórico e lixeira | Comparar revisões, restaurar uma versão ou recuperar um diário excluído e seus arquivos retidos |

Cada mestre possui um painel pessoal; sessões e cronologia são preparação compartilhada entre mestres. Esses registros não são entregues a jogadores. O gestor atualiza o estado autorizado automaticamente. Um conflito exige revisar a versão atual; mantenha o rascunho aberto em vez de substituir silenciosamente a revisão de outro mestre.

## Prepare e confira

1. Selecione o contexto de cena sem alterar a transmissão da mesa.
2. Edite fichas e diários nativos, prepare o progresso e vincule os documentos da sessão.
3. Use **Ver como jogador** para conferir o público e teste interações numa sessão separada de jogador.
4. Salve antes de sair do editor selecionado. Compare uma revisão no histórico antes de restaurá-la.
5. Entre na mesa e ative a cena quando o grupo estiver pronto.

Cópias e exportações incluem a preparação e o histórico selecionados; snapshots preservam recuperação da campanha. Destinos omitidos não se vinculam a recursos não relacionados, e arquivos retidos ausentes impedem restauração incompleta. Um ZIP de campanha não substitui backup consistente da instalação. Veja a [referência do gestor](docs:campaign-management) e [backup e atualização](wiki:backups-updates).
`), ['campaigns', 'journals', 'clocks', 'clues', 'mindmaps', 'backups-updates']),

  article('clocks', 'tools', ['docs/en/clocks.md', 'docs/pt-BR/clocks.md', ...releaseNotes],
    text('Progress clocks and pinned goals', 'Share segmented objectives between the table and campaign manager, with explicit audience and progress permissions.', `
## Configure a clock

Open **Clocks** from the lower table dock, or choose **Manage campaign → Clocks**. A GM names the clock, enters an optional description, chooses its color and sets 2–24 segments. Campaign scope follows the campaign across scenes; scene scope appears only with its associated scene. Both interfaces edit the same records.

Choose **GM only** or **Players**. A public clock may optionally allow players to advance or reduce progress; this grants no configuration, reset or deletion rights. Use **Permissions** in the directory to set the default access and individual player exceptions: no access, read only or progress editing. Saved permissions replace the general editing option, while clock visibility and scene access still apply. Streamers remain read-only. Pinned clocks show only a name and face on the table. Private clocks and out-of-scope records are filtered before delivery.

## Advance and inspect

When permitted, left-click the clock face to advance one segment or right-click to reduce one. Focus the face and use Right/Up or Left/Down for the same actions. Progress remains bounded and shared; wait for the pending action before repeating it. The full editor also offers progress buttons.

Double-click the name, or focus it and press Enter/Space. A GM opens the native editor. Players and streamers open a read-only description modal after a fresh access check. Clock descriptions contain up to 4,000 authored characters and keep their original language.

## Arrange your local indicators

Drag each pinned clock by its title. Arrow keys move a focused title one pixel; Shift moves ten, and Escape cancels a drag. Cards and unfilled segments have transparent backgrounds. Positions are stored only in that browser for the account, campaign and indicator; wide and narrow screens keep separate layouts. A read-only viewer can arrange permitted indicators. Moving sends no position command or broadcast and changes no shared progress.

Use MapBuilder's **Control clock** to bind a Smart Object to a specific GM-authored action. It respects scope and grants no general editing rights. Rehearsal rolls back its effects. Review the [clock reference](docs:clocks) for limits, APIs and retries, and [clues](wiki:clues) for staged discoveries.
`),
    text('Relógios de progresso e objetivos fixados', 'Compartilhe objetivos por segmentos entre mesa e gestor, com público e permissões de progresso explícitos.', `
## Configure um relógio

Abra **Relógios** no dock inferior da mesa ou **Gerenciar campanha → Relógios**. O mestre define nome, descrição opcional, cor e 2–24 segmentos. O escopo de campanha acompanha suas cenas; o escopo de cena aparece apenas na cena associada. As duas interfaces editam os mesmos registros.

Escolha **Somente mestre** ou **Jogadores**. Um relógio público pode permitir que jogadores avancem ou reduzam o progresso; isso não concede configuração, reinício ou exclusão. Use **Permissões** no diretório para definir o acesso padrão e exceções por jogador: sem acesso, somente leitura ou edição do progresso. As permissões salvas substituem a opção geral de edição; a visibilidade do relógio e o acesso à cena continuam valendo. Streamers permanecem somente leitura. Relógios fixados mostram apenas nome e mostrador na mesa. Registros privados e fora do contexto são filtrados antes da entrega.

## Avance e consulte

Quando autorizado, clique com o botão esquerdo no mostrador para avançar um segmento ou com o direito para recuar. Foque o mostrador e use Direita/Cima ou Esquerda/Baixo para as mesmas ações. O progresso respeita os limites e é compartilhado; aguarde a ação pendente antes de repetir. O editor completo também possui botões de progresso.

Dê dois cliques no nome ou foque-o e pressione Enter/Espaço. O mestre abre o editor nativo. Jogadores e streamers abrem uma descrição somente leitura após nova conferência de acesso. A descrição do relógio aceita até 4.000 caracteres autorais, preservando seu idioma.

## Organize seus indicadores locais

Arraste cada relógio fixado pelo título. As setas movem o título focado um pixel; Shift move dez e Escape cancela o arrasto. Cartões e segmentos vazios possuem fundo transparente. A posição fica somente naquele navegador, por conta, campanha e indicador; telas largas e estreitas mantêm layouts separados. Um leitor pode organizar os indicadores permitidos. Mover não envia comando ou transmissão de posição nem altera o progresso compartilhado.

Use **Controlar relógio** no MapBuilder para vincular um Objeto Inteligente a uma ação específica configurada pelo mestre. O nó respeita o escopo e não concede edição geral. O ensaio reverte os efeitos. Veja [relógios](docs:clocks) para limites, APIs e retentativas e [pistas](wiki:clues) para descobertas por etapas.
`), ['campaign-management', 'clues', 'smart-objects']),

  article('clues', 'tools', ['docs/en/clues.md', 'docs/pt-BR/clues.md', ...releaseNotes],
    text('Reveal clues through discovery', 'Prepare a finding privately and reveal it only after its progress is complete and its audience permits sharing.', `
## Prepare the discovery

Open **Clues** from the lower table dock or from **Manage campaign**. As GM, enter a name, player-facing **Content**, private **GM notes**, color and 1–24 progress segments. Use one segment for a single discovery or several for an investigation. Choose campaign or scene scope and whether to pin the clue.

Players and streamers receive the record only when progress is complete and visibility is **Reveal when discovered**. Until then, they receive no name, identifier, unfinished progress or undiscovered count. GM notes remain private after revelation. This is the same saved clue in the table and manager, independent of RPG system. **Permissions** in the directory can hide a discovered clue from specific players; it never reveals an undiscovered one.

## Advance, reveal and hide

Only GMs change progress directly: left-click the progress bar to advance one step, right-click to reduce, or use its arrow keys. **Reveal** completes discovery and selects player visibility; **Hide** selects GM-only visibility without clearing progress; **Reset** clears progress without changing visibility. Reducing a completed clue hides it again until complete. Players may remember text they have already read.

Pinned clues show only a name and progress bar. Double-click the name or press Enter/Space: a GM opens the native editor, while players and streamers read the discovered Content in a simple description modal. Access is checked again; GM notes never become the description.

## Move and connect the indicator

Drag the title to arrange a pinned clue locally; arrows move one pixel and Shift moves ten. Positions stay per account/campaign/browser and retain separate wide/narrow layouts. Transparency and dragging follow the [clock controls](wiki:clocks); moving does not broadcast or change shared progress.

MapBuilder's **Control clue** delegates a configured advance, reduction, value, reset, revelation or hiding action through native permission checks. It does not give players a general clue editor. See the [clue reference](docs:clues) and [Smart Objects](wiki:smart-objects).
`),
    text('Revelar pistas pela descoberta', 'Prepare uma descoberta em particular e revele apenas quando o progresso estiver concluído e o público permitir.', `
## Prepare a descoberta

Abra **Pistas** no dock inferior da mesa ou em **Gerenciar campanha**. Como mestre, preencha nome, **Conteúdo** para jogadores, **Notas do mestre** privadas, cor e 1–24 segmentos. Use um segmento para uma descoberta única ou vários numa investigação. Escolha escopo de campanha ou cena e se deseja fixar a pista. **Permissões**, no diretório, pode ocultar uma pista descoberta de jogadores específicos; nunca revela uma pista não descoberta.

Jogadores e streamers só recebem o registro quando o progresso está completo e a visibilidade permite **Revelar quando descoberta**. Antes disso não recebem nome, identificador, progresso incompleto nem contagem de pistas desconhecidas. As notas continuam privadas após revelar. Mesa e gestor compartilham a mesma pista, independentemente do sistema de RPG.

## Avance, revele e oculte

Somente mestres alteram progresso diretamente: botão esquerdo na barra avança uma etapa, direito recua; as setas também funcionam. **Revelar** completa a descoberta e permite visibilidade aos jogadores; **Ocultar** torna a pista exclusiva do mestre sem limpar o progresso; **Reiniciar** zera o progresso sem mudar o público. Recuar uma pista completa a oculta até concluir novamente. Jogadores podem lembrar o texto que já leram.

Pistas fixadas mostram apenas nome e barra. Dê dois cliques no nome ou pressione Enter/Espaço: o mestre abre o editor nativo, enquanto jogadores e streamers leem o Conteúdo descoberto numa descrição simples. O acesso é conferido novamente; notas do mestre nunca se tornam a descrição.

## Mova e conecte o indicador

Arraste o título para organizar a pista localmente; setas movem um pixel e Shift move dez. As posições são por conta/campanha/navegador e guardam layouts separados para telas largas/estreitas. Transparência e arrasto seguem os [relógios](wiki:clocks); mover não transmite nem altera progresso compartilhado.

O nó **Controlar pista** do MapBuilder delega uma ação configurada de avanço, recuo, valor, reinício, revelação ou ocultação com autorização nativa. Não concede editor geral de pistas aos jogadores. Veja a [referência de pistas](docs:clues) e [Objetos Inteligentes](wiki:smart-objects).
`), ['campaign-management', 'clocks', 'journals', 'smart-objects']),

  article('mindmaps', 'tools', ['docs/en/mindmaps.md', 'docs/pt-BR/mindmaps.md', ...releaseNotes],
    text('Collaborative mind maps', 'Connect campaign topics, grant selected players editing access and link 37 native resource types.', `
## Create a graph

Open **Mind maps** in the lower table dock or campaign manager. A GM creates a named map, chooses campaign/scene scope and sets visibility and editors. New maps are GM-only. Add root, child or sibling topics, edit notes/color/completion, collapse branches and draw additional labeled connections. Drag topics to position them; drag empty canvas to pan, use zoom or **Fit map**.

Undo/redo affects the local draft. **Save mind map** sends the expected saved version. A conflict keeps the draft and offers explicit reload; it does not silently overwrite another editor. Closing modified work asks whether to discard it.

## Grant the intended access

All campaign GMs edit maps. **Visible to players** grants reading, while selected player editors can also read and edit a private map from the table. Those editors may rename the map and edit topics, but cannot change scope, visibility, the editor list or delete the map. Use **Permissions** in the directory for a default access level and individual player exceptions; once saved, they replace these general settings. Streamers remain read-only. Scene-scoped maps additionally require access to their scene. The campaign manager itself remains GM-only.

Topic notes belong to the whole map's audience: keep private planning in a private map. A hidden link does not make the surrounding authored text private.

## Link campaign resources

Use **Link campaign resource** to search the authorized catalog of 37 native types: characters and files, items, journals/pages/quests, scenes and objects, tokens, encounters, clocks, discovered clues, audio, cards, compendiums, preparation, authoring resources, visible chat messages and mind maps. The [complete reference](docs:mindmaps) lists the types and availability rules.

Links keep typed identities and recheck access on opening. They neither copy documents nor grant permission. Missing and denied targets look equally unavailable, with no private identifier or title. Saving another topic preserves an existing unavailable link through an opaque placeholder; removing it deletes the connection.

## Integrate and transfer

MapBuilder offers **Open mind map** and **Control mind-map topic**. Opening rechecks each recipient; completion controls delegate only the configured effect. Native rehearsal rolls back effects and receipts. Campaign copies select **Mind maps**, remap included typed resources, keep local topic IDs and authored text, and clear source player-editor grants. Snapshots restore the same campaign's grants.

A campaign supports 64 maps; a graph supports 500 topics, 1,000 additional connections, 16 links per topic and 2,048 links overall. See [the API and graph limits](docs:mindmaps) before building an integration.
`),
    text('Mapas mentais colaborativos', 'Relacione tópicos da campanha, autorize jogadores a editar e vincule 37 tipos de recursos nativos.', `
## Crie um grafo

Abra **Mapas mentais** no dock inferior da mesa ou no gestor. O mestre cria o mapa, escolhe escopo de campanha/cena, visibilidade e editores. Mapas novos são exclusivos do mestre. Adicione tópicos raiz, filhos ou irmãos, edite notas/cor/conclusão, recolha ramos e crie conexões adicionais com rótulos. Arraste tópicos; arraste o espaço vazio para mover a câmera, use zoom ou **Enquadrar mapa**.

Desfazer/refazer altera o rascunho local. **Salvar mapa mental** envia a versão esperada. Um conflito preserva o rascunho e oferece recarregamento explícito, sem substituir silenciosamente outro editor. Fechar alterações pendentes pede confirmação para descartá-las.

## Conceda o acesso pretendido

Todos os mestres editam mapas. **Visível para jogadores** concede leitura; jogadores escolhidos como editores também podem ler e editar um mapa privado pela mesa. Eles podem renomear o mapa e editar tópicos, mas não mudar escopo, visibilidade, lista de editores nem excluí-lo. Use **Permissões** no diretório para o acesso padrão e exceções por jogador; depois de salvas, elas substituem esses ajustes gerais. Streamers permanecem somente leitura. Mapas de cena também exigem acesso à cena. O gestor continua exclusivo dos mestres.

Notas dos tópicos pertencem ao público de todo o mapa: mantenha preparação privada num mapa privado. Um vínculo oculto não torna privado o texto autoral ao redor.

## Vincule recursos da campanha

Use **Vincular recurso da campanha** para pesquisar 37 tipos nativos autorizados: personagens e arquivos, itens, diários/páginas/missões, cenas e objetos, tokens, encontros, relógios, pistas descobertas, áudio, cartas, compêndios, preparação, ferramentas de criação, mensagens visíveis e mapas mentais. A [referência completa](docs:mindmaps) lista os tipos e regras de disponibilidade.

Os vínculos guardam identidades tipadas e conferem acesso ao abrir. Não copiam documentos nem concedem permissão. Destinos ausentes e negados aparecem igualmente indisponíveis, sem identificador ou título privado. Salvar outro tópico preserva o vínculo indisponível por marcador opaco; removê-lo exclui a conexão.

## Integre e transfira

O MapBuilder oferece **Abrir mapa mental** e **Controlar tópico do mapa mental**. Abrir confere cada destinatário; controles de conclusão delegam apenas o efeito configurado. O ensaio nativo reverte efeitos e recibos. Cópias de campanha selecionam **Mapas mentais**, remapeiam recursos incluídos, preservam IDs locais/texto autoral e limpam concessões de editores da origem. Snapshots restauram as concessões da mesma campanha.

Uma campanha aceita 64 mapas; cada grafo aceita 500 tópicos, 1.000 conexões adicionais, 16 vínculos por tópico e 2.048 no total. Consulte [API e limites](docs:mindmaps) antes de criar uma integração.
`), ['campaign-management', 'journals', 'smart-objects', 'permissions']),

  article('permissions', 'campaign', [...userGuide, 'gravewright/table/ownership.py', 'gravewright/journals/services.py', 'gravewright/campaigns/streamer.py'],
    text('Permissions and safe sharing', 'Check exactly what a player can view, edit or control before sharing your preparation.', `
## Understand the boundaries

The installation owner administers the host. A campaign GM manages that campaign. Players receive access through campaign membership and resource permissions. A streamer remains read-only. Server checks apply to actions and protected files; a URL or a visible button is not an access grant.

Actor and journal access use levels such as **None**, **Limited**, **Read** and **Owner**. The exact limited preview depends on the resource. Read access does not grant editing or token control. Scene access, token ownership, journal page access and GM-only sections are separate decisions.

## Rehearse sharing

1. Keep your GM session open and sign in as a player in a separate browser profile.
2. Give that player the intended actor permissions. Verify that its sheet opens and that unrelated actors remain protected.
3. Place the actor's token in a visible scene and test movement with the player account.
4. Share one journal and one page intentionally. Include a harmless sample GM secret and confirm it is absent from the player view.
5. Activate the intended scene for players and verify the broadcast.
6. If you use a streamer link, inspect it independently of the player session.

## Avoid accidental disclosure

Editor layer visibility in Map Builder is an editing aid: preview and generation include all project layers. Use the tabletop's GM visibility controls for private scene images. A screenshot, download or export can have a different audience from the live table.

Universal VTT omits GM-only images, but secret-door geometry may still be present in its exported file. Review it before sending it to players. Never assume that a campaign export is a player-safe handout.

## When access looks wrong

Check the account, campaign role and explicit permission on the particular resource or page. Confirm that the intended scene is public and broadcast. Reconnect after permissions or memberships change to verify fresh authorized state. Grant the smallest access needed instead of making all documents public to diagnose one missing resource.

## Show a document without changing access

In a journal, character, token sheet, item, clock, clue or mind-map window, the GM can choose **Show Players** and select recipients. The document opens for them as a read-only view and closes after 90 seconds, or earlier if access is revoked. Saved permissions stay the same.

Clocks, clues and mind maps are shown only to players who already have access. Undiscovered clues and GM notes stay hidden.
`),
    text('Permissões e compartilhamento seguro', 'Confira o que o jogador pode ver, editar ou controlar antes de compartilhar sua preparação.', `
## Entenda os limites

O proprietário administra a instalação. O mestre gerencia sua campanha. Jogadores recebem acesso por vínculo com a campanha e permissões dos recursos. Um streamer continua somente leitura. O servidor verifica ações e arquivos protegidos; possuir uma URL ou ver um botão não concede acesso.

Acesso a atores e diários utiliza níveis como **Nenhum**, **Limitado**, **Leitura** e **Proprietário**. A prévia limitada depende do recurso. Leitura não concede edição nem controle de token. Acesso à cena, propriedade de tokens, páginas do diário e seções exclusivas do mestre são decisões separadas.

## Ensaie o compartilhamento

1. Mantenha a sessão de mestre e entre como jogador em outro perfil do navegador.
2. Conceda as permissões pretendidas ao ator. Confira que sua ficha abre e que atores não relacionados permanecem protegidos.
3. Coloque o token do ator numa cena visível e teste o movimento pela conta do jogador.
4. Compartilhe intencionalmente um diário e uma página. Inclua um segredo fictício inofensivo do mestre e confirme sua ausência na visão do jogador.
5. Ative a cena pretendida para jogadores e confira a transmissão.
6. Se usar link de transmissão, confira-o independentemente da sessão do jogador.

## Evite revelar material por engano

Ocultar camadas no Map Builder ajuda na edição: prévia e geração incluem todas as camadas do projeto. Use os controles de visibilidade do mestre na mesa para imagens privadas. Capturas, downloads e exportações podem ter público diferente da mesa ao vivo.

Universal VTT omite imagens exclusivas do mestre, mas a geometria de portas secretas ainda pode estar no arquivo exportado. Confira antes de enviá-lo aos jogadores. Não presuma que uma exportação de campanha seja um material seguro para jogadores.

## Quando o acesso parecer incorreto

Confira conta, papel na campanha e permissão explícita do recurso ou página. Confirme que a cena pretendida está pública e transmitida. Reconecte depois de alterações para verificar o estado autorizado atual. Conceda o acesso necessário ao recurso, em vez de tornar todos os documentos públicos para diagnosticar um único item ausente.

## Revele um documento sem mudar o acesso

Nas janelas de diários, personagens, fichas de token, itens, relógios, pistas e mapas mentais, o mestre pode escolher **Revelar** e selecionar os destinatários. O documento abre para eles somente para leitura e fecha após 90 segundos, ou antes, se o acesso for revogado. As permissões salvas não mudam.

Relógios, pistas e mapas mentais só são mostrados a quem já tem acesso. Pistas não descobertas e notas do mestre continuam ocultas.
`), ['campaigns', 'journals', 'tokens']),

  article('tabletop', 'table', [...userGuide, ...releaseNotes, 'docs/en/frontend.md', 'docs/pt-BR/frontend.md', 'gravewright/table/dock.json'],
    text('Navigate and run the tabletop', 'Find the tools for the current scene and establish a dependable session routine.', `
## Choose your interface

Entry settings preview **Gravewright Mode** (floating windows) or **Classic Mode** (fixed right sidebar and collapsible left tools), condition style and rendering quality. Apply saves; Cancel restores your previous mode. **Do not show again** is saved for this participant and campaign. Change these options later in **Preferences**.

Both layouts use the same tools. Panels keeps overflow controls in one place; mind maps, clues and progress clocks still open their own windows. Mini Paint writes text directly on the map with font and color controls.

## Find your workspace

The tabletop combines the map canvas, tool controls, resource directories and windows for sheets and documents. Available controls depend on your role, the active tool and installed modules. Game masters can prepare privately while players stay on the broadcast scene.

The main resource areas are scenes, actors, journals, chat and dice, audio, cards, combat and compendiums. The system provides sheet and rule behavior; browser modules may extend the interface.

## Start a session

1. Open the campaign and confirm that its required system and modules load.
2. Open the intended scene as GM. Check the grid, walls, lighting and initial camera view.
3. Confirm actor ownership and place the required tokens.
4. Open the journals and reference material you need; share only the intended pages.
5. Activate the scene for players and check a player session.
6. Have players send a message, roll dice and interact with the table before starting the encounter.

## Work on the map

Choose the tool for the operation: selection and movement, drawing, measurement, walls, fog, lighting, pings or effects. A selected token must be controlled and unlocked before it can move. Changing the active tool can explain why a click selects, measures or draws instead of moving a piece.

Keep the scene's complexity appropriate for the browsers in your group. WebGL is required for map rendering. Heavy visual effects, large images and many objects can affect clients differently; simplify and compare with a small scene when diagnosing rendering problems.

## Set your ping color and mouse pointers

Open the **Gravewright menu → Preferences**. Under **Map ping**, choose your **Identification color**. Hold on the map to ping; the GM can hold Shift to focus the table's cameras. That saved color also identifies your shared pointer and your dot in the GM's scene list.

Under **Mouse pointers**, choose **Show participants' pointers** and **Share my pointer** independently. Hiding other pointers does not stop sharing yours. Disabling sharing immediately hides your pointer for others, while map pings still work. These two preferences are saved for your profile on this device; they do not change another player's settings. Pointers appear only between authorized viewers of the same scene, and a stationary pointer remains visible. Streamers can view pointers but do not publish their own.

## Map keyboard shortcuts

1. Open the **Gravewright menu → Keyboard shortcuts**.
2. Choose the field for an available tool or window and press the intended key combination. **Escape** cancels recording.
3. If a conflict or reserved combination is reported, choose another combination. Tool bindings have their layer's scope; window bindings apply across layers.
4. Use **Unassign** to remove one binding or **Restore defaults** to restore the defaults.

Mappings stay with your profile on this device. The list covers the table's supported tools and windows; gestures inside individual tools keep their own controls. Shortcuts do not take over normal text entry or modal keyboard navigation.

## Customize your dock

Open **Table settings → Preferences → Customize the dock**. Reorder or hide tools, and pin panels to the dock or keep them in the Panels menu. The layout is saved separately for each profile and campaign on this device and synchronizes across tabs. Restore defaults resets the layout while preserving keyboard shortcuts. Only controls available to your role can be customized.

## Share measurements and drawings

Open **Measurement**, choose a line or area shape and drag on the map. Enable **Title** for the selected marking and type in the field beside its displayed dimensions. For example, label an area **Dangerous ground**. Completed measurements and titles are saved with the campaign and reach authorized viewers of the scene; the title follows movement and zoom and stays visible after closing the tool.

Use **Draw** (default shortcut **B**) to open Mini Paint. Players can edit, erase and clear their own drawings and measurements; GMs can edit everyone's. Work marked **GM only** stays private to GMs. Streamers can view public work but cannot edit it. **Clear my drawings** removes only the player's drawings; a GM's **Clear layer** affects the active layer. Concurrent edits preserve other participants' work, and a conflict refreshes the scene before another attempt.

## Reconnect and finish

If updates stop, check the network and reconnect. Refreshing reloads authorized server state; it does not turn an unsaved browser draft into a saved project. Keep an interrupted Builder tab open until recovery is complete.

At the end, stop audio, confirm important edits have saved and take a campaign snapshot or installation backup when appropriate. The host can click **Stop VTT** in the graphical launcher after the group has left.

## Mark a token as dead

Right-click a token, or use the initiative list, to mark it as dead. The token turns gray with a mark over it until you remove the mark. The mark used by the campaign is chosen in the game settings. Systems and modules can set the same mark with their own rule.

## What players see

With dynamic light, a player receives only the tokens their characters can see. In a bright scene (darkness 0), walls hide no token. Manual fog hides everything under it from players: tokens, their own included, objects, combatants and that part of the map. The GM sees covered tokens dimmed.
`),
    text('Navegar e conduzir a mesa', 'Encontre as ferramentas da cena e estabeleça uma rotina confiável para a sessão.', `
## Escolha sua interface

Os ajustes de entrada mostram a prévia de **Gravewright Mode** (janelas flutuantes) ou **Classic Mode** (lateral direita fixa e ferramentas recolhíveis à esquerda), estilo de condições e qualidade. Aplicar salva; Cancelar restaura o modo anterior. **Não mostrar novamente** fica salvo para este participante e campanha. Altere depois em **Preferências**.

Ambos usam as mesmas ferramentas. Painéis reúne os controles excedentes; mapas mentais, pistas e relógios continuam em janelas próprias. O Mini Paint escreve diretamente no mapa, com fonte e cor ajustáveis.

## Encontre sua área de trabalho

A mesa reúne o mapa, controles de ferramentas, diretórios de recursos e janelas de fichas e documentos. Os controles disponíveis dependem do seu papel, ferramenta ativa e módulos instalados. O mestre pode preparar material em particular enquanto jogadores continuam na cena transmitida.

As áreas principais são cenas, atores, diários, chat e dados, áudio, cartas, combate e compêndios. O sistema fornece comportamento de fichas e regras; módulos de navegador podem ampliar a interface.

## Inicie uma sessão

1. Abra a campanha e confira o carregamento do sistema e dos módulos necessários.
2. Abra a cena pretendida como mestre. Confira grade, paredes, iluminação e visão inicial.
3. Confirme a propriedade dos atores e coloque os tokens necessários.
4. Abra os diários e materiais de referência; compartilhe somente as páginas pretendidas.
5. Ative a cena para jogadores e confira uma sessão de jogador.
6. Peça que enviem uma mensagem, rolem dados e interajam com a mesa antes do encontro.

## Trabalhe no mapa

Escolha a ferramenta da operação: seleção e movimento, desenho, medição, paredes, neblina, iluminação, pings ou efeitos. O token selecionado precisa estar sob seu controle e desbloqueado para mover. A ferramenta ativa pode explicar por que um clique seleciona, mede ou desenha em vez de mover uma peça.

Mantenha a complexidade da cena adequada aos navegadores do grupo. A renderização do mapa exige WebGL. Efeitos pesados, imagens grandes e muitos objetos afetam cada cliente de forma diferente; simplifique e compare com uma cena pequena ao investigar problemas.

## Configure a cor do ping e os ponteiros

Abra **Menu Gravewright → Preferências**. Em **Sinalização no mapa**, escolha a **Cor de identificação**. Mantenha pressionado no mapa para criar um ping; o mestre pode segurar Shift para focar as câmeras da mesa. A cor salva também identifica seu ponteiro compartilhado e sua bolinha na lista de cenas do mestre.

Em **Ponteiros do mouse**, escolha **Mostrar ponteiros dos participantes** e **Compartilhar meu ponteiro** de forma independente. Ocultar os outros ponteiros não interrompe o envio do seu. Desativar o compartilhamento oculta imediatamente seu ponteiro para os outros, e os pings continuam funcionando. Essas duas preferências são salvas para seu perfil neste dispositivo e não alteram as de outro jogador. Ponteiros aparecem somente entre pessoas autorizadas a ver a mesma cena e continuam visíveis quando parados. Streamers podem vê-los, mas não publicam o próprio ponteiro.

## Mapeie os atalhos do teclado

1. Abra **Menu Gravewright → Atalhos do teclado**.
2. Escolha o campo de uma ferramenta ou janela disponível e pressione a combinação pretendida. **Escape** cancela a gravação.
3. Se houver conflito ou combinação reservada, escolha outra. Atalhos de ferramentas usam o escopo da camada; atalhos de janelas se aplicam em todas as camadas.
4. Use **Remover** para retirar um atalho ou **Restaurar padrões** para recuperar os padrões.

As combinações ficam no seu perfil neste dispositivo. A lista abrange ferramentas e janelas suportadas da mesa; gestos internos de cada ferramenta mantêm seus próprios controles. Os atalhos preservam a digitação normal e a navegação por teclado nas janelas.

## Personalize sua dock

Abra **Configurações da mesa → Preferências → Personalizar a dock**. Reordene ou oculte ferramentas e fixe painéis na dock ou mantenha-os no menu Painéis. A organização é salva separadamente por perfil e campanha neste dispositivo e sincronizada entre abas. Restaurar padrões recupera a organização e preserva os atalhos. Só controles disponíveis para seu papel podem ser personalizados.

## Compartilhe medições e desenhos

Abra **Medição**, escolha uma linha ou forma de área e arraste no mapa. Habilite **Título** na marcação selecionada e escreva no campo junto das dimensões exibidas. Por exemplo, identifique uma área como **Terreno perigoso**. Medições concluídas e títulos ficam salvos na campanha e chegam a quem está autorizado a ver a cena; o título acompanha o movimento e zoom e continua visível depois de fechar a ferramenta.

Use **Desenhar** (atalho padrão **B**) para abrir o Mini Paint. Jogadores editam, apagam e limpam os próprios desenhos e medições; mestres podem editar os de todos. Trabalho marcado como **Somente o mestre** fica privado para mestres. Streamers veem o conteúdo público sem poder editar. **Limpar meus desenhos** remove só os desenhos do jogador; **Limpar camada**, para o mestre, afeta a camada ativa. Edições simultâneas preservam o trabalho alheio, e um conflito atualiza a cena antes de outra tentativa.

## Reconecte e encerre

Se as atualizações pararem, confira a rede e reconecte. Atualizar a página recarrega o estado autorizado do servidor; não transforma um rascunho local em projeto salvo. Mantenha aberta uma aba interrompida do Builder até concluir a recuperação.

Ao terminar, pare o áudio, confirme o salvamento de edições importantes e faça um snapshot da campanha ou backup da instalação quando adequado. O responsável pode clicar em **Parar VTT** no launcher gráfico depois que o grupo sair.

## Marque um token como morto

Clique com o botão direito em um token, ou use a lista de iniciativa, para marcá-lo como morto. O token fica cinza, com uma marca por cima, até você retirá-la. A marca da campanha é escolhida nas configurações do jogo. Sistemas e módulos podem pôr a mesma marca com o próprio critério.

## O que os jogadores veem

Com luz dinâmica, um jogador recebe só os tokens que seus personagens enxergam. Numa cena clara (escuridão 0), paredes não escondem tokens. A névoa manual esconde dos jogadores tudo o que está sob ela: tokens, inclusive os deles, objetos, combatentes e essa parte do mapa. O mestre vê esmaecidos os tokens cobertos.
`), ['scenes', 'tokens', 'chat-dice']),

  article('scenes', 'table', [...userGuide, ...builderGuide, ...releaseNotes, 'gravewright/maps/services.py'],
    text('Scenes, grids and the player broadcast', 'Prepare a map privately, choose an import method and put the intended scene on screen.', `
## Choose how to create the scene

| Starting material | Use | Result |
| --- | --- | --- |
| A plain colored surface | New scene → Empty map | A native scene with your chosen dimensions and optional grid |
| A finished map image | New scene → Upload map | A native scene |
| An editable map you want to build | New scene → Map Builder | An editable project, then a generated scene |
| A finished image to decorate in the Builder | Library → Import assets → Import ready-made map | A project background with editable additions |
| A .uvtt, .dd2vtt or .df2vtt file | Import Universal VTT | A native scene with supported geometry and lighting |

A normal image upload does not discover walls or reconstruct original layers. Universal VTT imported through the scene directory creates a native scene; imported through Builder it creates a linked scene and editable project. The flattened background remains one image.

## Prepare and share

1. As campaign GM, create the scene in the intended folder.
2. Configure its name, grid and initial view. Match the cell size and image alignment before placing tokens.
3. Add or inspect walls, doors, fog and lights using the scene tools.
4. Place a test token and check movement and vision with a player account.
5. Choose **Activate for players** when the scene is ready. This makes it visible and broadcasts it in one operation.

Opening a scene privately as GM preserves the players' broadcast. Generating a Builder scene also begins privately; broadcasting remains a separate action. Updating a linked scene changes what clients already viewing that scene receive.

## Create an empty map

Choose **Scenes → New scene → Empty map**. Enter the scene name, background color, **Width (px)** and **Height (px)**. Set **Show grid**, then choose whether **Activate after creation** should be enabled. Uncheck activation to prepare privately while the players keep their existing scene. Choose **Create map**. The new scene uses the current folder and supports the normal scene tools; no background upload is needed.

## Send selected players to a scene

1. As GM, open the scene's context menu and choose **Activate for selected players**.
2. Select one or more campaign players and choose **Activate**. The selected players must have access to that scene; everyone else stays on their current destination.
3. Inspect the identification dots in the scene list. Their colors are each player's saved ping color; hover a dot for the player's name. Offline players retain their assigned destination.
4. To reunite the table, choose **Activate for players** on the common scene. This clears individual destinations and activates it for everyone.

The **GM** badge shows the scene you are viewing, including a private preview; it does not mean that every player sees it. If one player still sees another map, check their individual destination and scene access before reactivating or uploading anything.

## Keep something hidden

Use **Hide token** or **Bring to the game** in the token menu, **Hide** in the Images tab, and **GM only** for drawings and measurements. What is hidden stays in the game at 30% opacity for the GM and is never sent to the players.

## Manage generated scenes carefully

Scenes linked to a Builder project have a red map icon for the GM and an **Edit with MapBuilder** action. Reopen the project there and use **Update scene** to apply changes to the same scene. Compatible manual edits to generated resources are imported when opening the project, returning to its tab and before updating. Scene-only objects stay separate. Changes to different properties can merge; competing edits to the same property pause synchronization and preserve your local draft. Follow [Builder synchronization and recovery](wiki:map-builder) before continuing.

## Troubleshoot

If players see the previous map, check the broadcast and the success of scene generation/update. For an upload timeout, inspect the scene directory before uploading again: server processing may have finished after the connection closed. Image byte size, decoded pixels, dimensions and tile counts have separate limits configured by the host. A larger byte allowance does not guarantee that a huge image can be rendered.

## Use hexagons

When creating or editing a scene, choose **Vertical hexagons** or **Horizontal hexagons** as the grid type. Movement, routes, the ruler, snapping and token sizes follow the hexagons. The [Map Builder](docs:map-builder) paints whole hexagons too.

## Put maps inside maps

Drag a scene onto another in the scene list to place it inside, such as a dungeon inside a region. The trail above the map moves between them. Regions and points of interest can also open another map. To let players use the trail, turn that option on in the settings of each map. It is off by default.

## Explore and travel

**Exploration** keeps which cells the party knows; players receive nothing of the others. **Travel** moves the party's token along a route with a cost for each terrain, counts days and can roll encounters from a journal's roll table. Only the GM sees the encounter.

## Add merchants and chests

**Panels → Merchants** and **Panels → Treasure** hold shops and chests, which can also stand on the map and open with a double click. See [merchants](docs:merchants) and [treasure](docs:treasure).
`),
    text('Cenas, grades e transmissão', 'Prepare um mapa em particular, escolha a importação e coloque a cena pretendida na tela dos jogadores.', `
## Escolha como criar a cena

| Material inicial | Use | Resultado |
| --- | --- | --- |
| Superfície de cor única | Nova cena → Mapa vazio | Cena nativa com dimensões escolhidas e grade opcional |
| Imagem de mapa pronta | Nova cena → Enviar mapa | Cena nativa |
| Mapa que você deseja construir e editar | Nova cena → Map Builder | Projeto editável e depois cena gerada |
| Imagem pronta para complementar no Builder | Biblioteca → Importar assets → Importar mapa pronto | Fundo do projeto com acréscimos editáveis |
| Arquivo .uvtt, .dd2vtt ou .df2vtt | Importar Universal VTT | Cena nativa com geometria e luzes suportadas |

Enviar uma imagem comum não detecta paredes nem reconstrói camadas originais. Universal VTT importado pela lista de cenas cria uma cena nativa; pelo Builder cria uma cena vinculada e um projeto editável. O fundo achatado continua sendo uma única imagem.

## Prepare e compartilhe

1. Como mestre da campanha, crie a cena na pasta pretendida.
2. Configure nome, grade e visão inicial. Ajuste tamanho da célula e alinhamento da imagem antes de posicionar tokens.
3. Adicione ou confira paredes, portas, neblina e luzes pelas ferramentas da cena.
4. Coloque um token de teste e confira movimento e visão pela conta de jogador.
5. Escolha **Ativar para jogadores** quando estiver pronta. A ação torna a cena visível e a transmite de uma vez.

Abrir uma cena em particular como mestre preserva a transmissão dos jogadores. Gerar uma cena no Builder também começa em particular; transmitir é uma ação separada. Atualizar uma cena vinculada altera o que recebem os clientes que já estão vendo essa cena.

## Crie um mapa vazio

Escolha **Cenas → Nova cena → Mapa vazio**. Informe o nome da cena, a cor de fundo, a **Largura (px)** e a **Altura (px)**. Configure **Mostrar grade** e escolha se deseja **Ativar ao criar**. Desmarque a ativação para preparar em particular enquanto os jogadores continuam na cena anterior. Escolha **Criar mapa**. A nova cena usa a pasta atual e as ferramentas normais da cena, sem precisar enviar uma imagem de fundo.

## Envie jogadores selecionados para uma cena

1. Como mestre, abra o menu de contexto da cena e escolha **Ativar para jogadores selecionados**.
2. Marque um ou mais jogadores da campanha e escolha **Ativar**. Eles precisam ter acesso à cena; as outras pessoas continuam nos destinos atuais.
3. Confira as bolinhas de identificação na lista de cenas. As cores são as do ping salvo de cada jogador; passe o mouse sobre uma bolinha para ver o nome. Jogadores offline mantêm o destino atribuído.
4. Para reunir a mesa, escolha **Ativar para jogadores** na cena comum. Isso limpa os destinos individuais e ativa a cena para todos.

O indicador **GM** mostra a cena que você está vendo, inclusive uma prévia privada; ele não indica que todos os jogadores a veem. Se uma pessoa continuar em outro mapa, confira seu destino individual e o acesso à cena antes de reativar ou reenviar arquivos.

## Mantenha algo oculto

Use **Ocultar token** ou **Trazer para o jogo** no menu do token, **Ocultar** na aba Imagens e **Somente o mestre** em desenhos e medições. O que está oculto continua no jogo a 30% de opacidade para o mestre e nunca é enviado aos jogadores.

## Cuide das cenas geradas

Cenas vinculadas a projetos do Builder têm ícone de mapa vermelho para o mestre e a ação **Editar com MapBuilder**. Reabra por ela e use **Atualizar cena** para aplicar mudanças à mesma cena. Edições manuais compatíveis em recursos gerados são importadas ao abrir o projeto, voltar à sua aba e antes de atualizar. Objetos exclusivos da cena ficam separados. Mudanças em propriedades diferentes podem se combinar; edições concorrentes da mesma propriedade pausam a sincronização e preservam o rascunho local. Siga [sincronização e recuperação do Builder](wiki:map-builder) antes de continuar.

## Solucione problemas

Se jogadores ainda veem o mapa anterior, confira a transmissão e o sucesso da geração/atualização. Se houver timeout de upload, confira o diretório antes de reenviar: o processamento pode ter terminado depois da perda da conexão. Tamanho em bytes, pixels decodificados, dimensões e quantidade de tiles possuem limites separados definidos pelo host. Aceitar mais bytes não garante que uma imagem enorme possa ser renderizada.

## Use hexágonos

Ao criar ou editar uma cena, escolha **Hexágonos verticais** ou **Hexágonos horizontais** como tipo de grade. Movimento, rotas, régua, encaixe e tamanho dos tokens seguem os hexágonos. O [Map Builder](docs:map-builder) também pinta hexágonos inteiros.

## Coloque mapas dentro de mapas

Arraste uma cena sobre outra na lista de cenas para colocá-la dentro, como uma masmorra dentro de uma região. A trilha acima do mapa leva de um ao outro. Regiões e pontos de interesse também podem abrir outro mapa. Para os jogadores usarem a trilha, ligue essa opção nas configurações de cada mapa. Ela vem desligada.

## Explore e viaje

A **Exploração** guarda quais células o grupo conhece; os jogadores não recebem nada das outras. A **Viagem** move o token do grupo por uma rota com custo para cada terreno, conta os dias e pode rolar encontros da tabela de rolagem de um diário. Só o mestre vê o encontro.

## Adicione mercadores e baús

**Painéis → Mercadores** e **Painéis → Tesouro** guardam lojas e baús, que também podem ficar no mapa e abrir com dois cliques. Veja [mercadores](docs:merchants) e [tesouro](docs:treasure).
`), ['map-builder', 'universal-vtt', 'permissions']),

  article('actors', 'tools', [...userGuide, 'gravewright/actors/services.py', 'gravewright/tokens/services.py'],
    text('Actors and your character directory', 'Organize reusable character documents, grant ownership and place representations in scenes.', `
## Actor or token?

An actor is a reusable character document in the campaign. A token is its representation in one scene. Sheet data and the token's position or visual state are related but distinct. The campaign system supplies supported actor types and sheet behavior; the native PDF system uses the **character** type.

## Prepare a character

1. As GM, open the actor directory and create an actor of a supported type.
2. Give it a clear name and organize it in a folder. Add portrait or token art that you may legally use.
3. Open the sheet. For the native system, attach and configure the character PDF; for an installed system, follow that package's sheet controls.
4. Configure the actor's permissions for the intended player. Ownership grants editing access; read access alone does not.
5. Put a token in the intended scene and confirm its sheet source and appearance.
6. Verify opening, editing and movement in a separate player session.

## Reuse characters deliberately

A linked token reads actor data. A snapshot token keeps an independent copy for that token. This distinction matters when using multiple creatures based on one actor: editing an independent creature should not accidentally change the reusable source. Check the token's link mode before changing resources through its sheet.

Folders help organize the directory but do not replace resource permissions. Deleting or changing assets can affect documents that reuse them; inspect references before removing a shared image.

## Troubleshoot

If a player cannot see an actor, confirm campaign membership and the actor's permissions. If the actor opens but cannot be edited, check ownership. If the token sheet differs from the directory actor, inspect whether the token uses a snapshot. If expected sheet fields are absent, verify the campaign's system and its installed version instead of assuming every system has the same schema.

The core does not include a universal item catalog or system-specific rules. The native PDF system has no native item types; install a suitable system package when you need those capabilities.
`),
    text('Atores e diretório de personagens', 'Organize personagens reutilizáveis, conceda propriedade e coloque suas representações nas cenas.', `
## Ator ou token?

Um ator é um documento reutilizável de personagem na campanha. Um token é sua representação numa cena. Dados da ficha e posição ou estado visual do token são relacionados, mas diferentes. O sistema da campanha fornece tipos de ator e comportamento de ficha; o PDF nativo usa o tipo **character**.

## Prepare um personagem

1. Como mestre, abra o diretório de atores e crie um ator de tipo suportado.
2. Dê um nome claro e organize-o numa pasta. Adicione retrato ou arte de token que você tenha direito de usar.
3. Abra a ficha. No sistema nativo, anexe e configure o PDF; em sistemas instalados, siga os controles fornecidos pelo pacote.
4. Configure as permissões para o jogador pretendido. Propriedade permite editar; somente leitura não.
5. Coloque um token na cena pretendida e confira origem da ficha e aparência.
6. Verifique abertura, edição e movimento numa sessão separada de jogador.

## Reutilize personagens intencionalmente

Um token vinculado lê os dados do ator. Um token snapshot mantém uma cópia independente para aquela peça. Isso importa ao usar várias criaturas baseadas num ator: editar uma criatura independente não deve alterar a fonte reutilizável por engano. Confira o modo de vínculo antes de mudar recursos pela ficha do token.

Pastas organizam o diretório, mas não substituem permissões. Excluir ou alterar assets pode afetar documentos que os reutilizam; confira referências antes de remover uma imagem compartilhada.

## Solucione problemas

Se o jogador não vê o ator, confira vínculo e permissões. Se abre sem poder editar, confira propriedade. Se a ficha do token difere da ficha do diretório, veja se utiliza snapshot. Se faltarem campos esperados, verifique o sistema da campanha e a versão instalada, sem presumir que todos os sistemas tenham o mesmo formato.

O núcleo não inclui catálogo universal de itens nem regras específicas de RPG. O PDF nativo não fornece tipos de itens; instale um pacote de sistema adequado quando precisar dessas capacidades.
`), ['character-sheets', 'tokens', 'systems-modules']),

  article('character-sheets', 'tools', [...userGuide, 'docs/en/pdf-system.md', 'docs/pt-BR/pdf-system.md', 'gravewright/pdf_system/schema.py', 'gravewright/actors/services.py'],
    text('Character sheets and the PDF system', 'Use an existing character PDF or the sheet supplied by an installed RPG system.', `
## Choose the right sheet

The included **Gravewright PDF System** lets a campaign use PDF character sheets without making the host depend on a particular RPG. Installed systems can instead provide their own fields, resources, item types, translations and automation. A sheet shown for an optional system is not a promise that its rules are built into the core.

## Prepare a PDF character

1. Create or open an actor in a campaign using the PDF system.
2. Upload a character-sheet PDF you are authorized to use.
3. Open the sheet's PDF editing/mapping controls and configure the fields needed by your group.
4. Enter a few sample values, save and reopen to confirm persistence before filling the entire character.
5. Grant the intended player ownership and verify the sheet from that player's session.
6. If you reuse the layout, verify it on another character before investing in a larger collection.

Mapping fields onto a PDF does not import a rulebook or implement all calculations from an RPG. Agree with your group on which values you maintain manually and which an installed system actually automates.

## Map a PDF without editable fields

As GM, choose **Map fields**, then text, number, checkbox or multiline text. Drag a rectangle onto the page or choose **Add field**, name it and adjust its bounds. Drag moves it; its lower-right handle resizes it. Arrow keys move one displayed pixel and Shift moves ten. Choose **Finish mapping** to fill values. Native PDF widgets and manual overlays use the same authorized sheet values; the source PDF is unchanged, and there is no OCR step.

Double-click a native or manual field, or press F2 while it is focused, to configure **Field actions**. Bind a value to a token bar or choose a saved dice action. Six presets include d20, highest/lowest of two d20s, 2d6, exploding d6 and 4dF. **1d20 + @value** reads this field; **1d20 + @{field-key}** reads another numeric field. Use **Reference field** for exact keys. Authorized editors run saved actions with the roll button or Alt+Enter; a GM double-click opens configuration. Dice permissions and normal visibility still apply.

## Use the authoring and reuse tools

| Capability | What to check |
| --- | --- |
| Calculated fields | Arithmetic and field references recompute on save; cycles are rejected and calculated values are read-only |
| Layout editing | Multiple selection, copy/paste, duplicate, alignment, distribution and optional snapping apply to the active layout |
| Undo and redo | Up to 50 local layout steps preserve current character values; changing the PDF clears this history |
| Mapping JSON | Transfer layout definitions, bindings, actions and calculations without PDF bytes or character values |
| Mapping library | Save a reusable campaign template and apply it to the same PDF layout, with field identities preserved |
| Batch application | Apply to selected permitted actors; all target revisions are validated before committing |
| Diagnostics and filled PDF | Inspect missing fields/references and layout mismatches; export a separate flattened PDF with current values |

These tools complement manual mapping and saved actions; they do not automatically supply RPG rules. Filled export is bounded and fails on overflow instead of silently returning an incomplete document. See the [PDF System reference](docs:pdf-system) for limits and formulas.

## Edit the intended source

Opening a sheet from a linked token uses actor data; an independent snapshot token uses its own copy. Check this before changing health, notes or other resources on duplicate creatures. A missing portrait or PDF may be an asset-access issue rather than a missing actor.

## Recover from a save conflict

If another session changed the sheet, reload the current state and reapply the intended edit. Do not repeatedly force an old form over a newer revision. If a save response is uncertain after connection loss, inspect the reopened sheet before entering the same change again.

## Content and limits

The native PDF system does not include item types or a proprietary catalog. PDFs and images retain their own licenses; owning a book does not automatically authorize redistributing it in public downloads. Keep licensed personal material in the private campaign storage and share only within your authorization.
`),
    text('Fichas de personagem e sistema PDF', 'Use uma ficha PDF existente ou a ficha fornecida por um sistema de RPG instalado.', `
## Escolha a ficha adequada

O **Gravewright PDF System** integrado permite usar fichas PDF sem tornar o host dependente de um RPG. Sistemas instalados podem fornecer campos, recursos, tipos de item, traduções e automações próprios. Uma ficha demonstrada para um sistema opcional não significa que suas regras estejam no núcleo.

## Prepare um personagem PDF

1. Crie ou abra um ator numa campanha que utiliza o sistema PDF.
2. Envie uma ficha PDF que você tenha autorização para usar.
3. Abra os controles de edição/mapeamento PDF da ficha e configure os campos necessários ao grupo.
4. Preencha valores de exemplo, salve e reabra para confirmar a persistência antes de completar o personagem.
5. Conceda propriedade ao jogador pretendido e confira a ficha pela sessão dele.
6. Ao reutilizar o layout, confira-o em outro personagem antes de preparar uma coleção maior.

Mapear campos sobre um PDF não importa um livro de regras nem implementa todos os cálculos de um RPG. Combine com o grupo quais valores são mantidos manualmente e quais um sistema instalado realmente automatiza.

## Mapeie um PDF sem campos editáveis

Como mestre, escolha **Mapear campos** e depois texto, número, checkbox ou texto multilinha. Arraste um retângulo na página ou use **Adicionar campo**, nomeie-o e ajuste seus limites. Arrastar move o campo; a alça inferior direita redimensiona. As setas movem um pixel exibido e Shift move dez. Escolha **Concluir mapeamento** para preencher valores. Widgets nativos e sobreposições manuais usam os mesmos valores autorizados; o PDF original permanece intacto e não há OCR.

Dê dois cliques num campo nativo/manual ou pressione F2 com ele focado para configurar **Ações do campo**. Vincule um valor à barra do token ou escolha uma ação salva de dados. Os seis modelos incluem d20, maior/menor de dois d20, 2d6, d6 explosivo e 4dF. **1d20 + @value** lê o campo atual; **1d20 + @{field-key}** lê outro campo numérico. Use **Referenciar campo** para inserir a chave exata. Editores autorizados executam ações pelo botão de rolagem ou Alt+Enter; o duplo clique do mestre abre a configuração. Permissões e visibilidade normais de dados continuam valendo.

## Use ferramentas de edição e reutilização

| Recurso | O que conferir |
| --- | --- |
| Campos calculados | Aritmética e referências são recalculadas ao salvar; ciclos são recusados e valores calculados ficam somente leitura |
| Edição de layout | Seleção múltipla, copiar/colar, duplicar, alinhamento, distribuição e encaixe opcional alteram o layout ativo |
| Desfazer e refazer | Até 50 etapas locais preservam os valores atuais; trocar o PDF limpa esse histórico |
| JSON de mapeamento | Transferir definições, vínculos, ações e cálculos sem bytes do PDF ou valores do personagem |
| Biblioteca de modelos | Salvar um modelo reutilizável na campanha e aplicá-lo ao mesmo layout PDF, preservando identidades dos campos |
| Aplicação em lote | Aplicar a atores permitidos selecionados; todas as revisões são verificadas antes de gravar |
| Diagnósticos e PDF preenchido | Inspecionar campos/referências ausentes e diferenças do layout; exportar um PDF separado e achatado com os valores atuais |

Essas ferramentas complementam o mapeamento manual e as ações salvas; não fornecem regras de RPG automaticamente. A exportação possui limites e falha em transbordamento, sem devolver documento incompleto em silêncio. Veja limites e fórmulas na [referência do PDF System](docs:pdf-system).

## Edite a fonte pretendida

Abrir a ficha de um token vinculado utiliza os dados do ator; um token snapshot independente utiliza sua cópia. Confira antes de mudar vida, anotações ou outros recursos em criaturas duplicadas. Retrato ou PDF ausente pode indicar acesso ao asset, sem significar que o ator sumiu.

## Recupere um conflito de salvamento

Se outra sessão mudou a ficha, recarregue o estado atual e reaplique a edição pretendida. Não force repetidamente um formulário antigo sobre uma revisão nova. Se a resposta do salvamento ficar incerta após perda de conexão, confira a ficha reaberta antes de repetir a alteração.

## Conteúdo e limites

O sistema PDF nativo não inclui tipos de itens nem catálogo proprietário. PDFs e imagens mantêm suas licenças; possuir um livro não autoriza automaticamente redistribuí-lo em downloads públicos. Mantenha material pessoal licenciado no armazenamento privado da campanha e compartilhe somente dentro da sua autorização.
`), ['actors', 'tokens', 'systems-modules']),

  article('tokens', 'tools', [...userGuide, ...releaseNotes, 'gravewright/tokens/services.py', 'gravewright/maps/objects.py'],
    text('Tokens, movement and vision', 'Control a character on the map and understand linked data, collision and visibility.', `
## Place and configure

1. As GM, open the intended scene and place a token based on an actor.
2. Check its image, size, name and whether it reads linked actor data or an independent snapshot.
3. Configure visibility, lock and vision settings for the role it will play.
4. Give the player the appropriate actor ownership and test selection and movement in their session.
5. Check walls, doors and lighting from that player's view before starting play.

## Choose token labels and bars

As GM, right-click the token and choose **Configure**. Set **Token name display** to always visible, selected, hovered, or selected-or-hovered. Names, initials and condition text stay sharp across map zoom. The fixed decorative gold outline is removed.

For **Bar 1** and **Bar 2**, choose **Bar color** and **Bar visibility** independently: **Everyone**, **Owner and GM**, or **GM only**. Bar 1 appears 5px above the token; bar 2 appears 5px below it. The system's sheet supplies the bar values. Restricted bars are filtered before delivery to other viewers; verify the result with a player who does not own that token. These presentation settings add no numerical bar labels.

Set **Show turn indicator** if the current/next-turn outline should appear, then save. Appearance follows duplication without changing the actor's RPG rules or sheet schema. A display preference does not grant control of the token.

## Move during play

Use the selection/movement tool and a token you control. The server verifies permissions, the current revision, scene bounds and wall collision. A token can be visible without being controlled. A controlled token can still be locked or blocked by a wall.

Pings and measurement help communicate intended movement, but do not bypass these restrictions. The vision available to the player depends on eligible controlled tokens and scene configuration; the GM's view is not an accurate substitute for a player test.

## Understand linked and snapshot data

A linked token's sheet source is the actor. An independent token's source is its snapshot. Check this when multiple creatures use the same actor and when a resource change appears on one creature but not another. Position, scene state and sheet data do not all have the same source.

## Diagnose movement and vision

| Symptom | Check |
| --- | --- |
| Cannot select or move | Active tool, control permissions and token lock |
| Movement stops | Walls, closed doors, scene bounds and a refreshed token revision |
| Player sees an empty/dark area | Broadcast scene, token visibility, vision enabled/range and lighting |
| A character has unexpected values | Linked versus snapshot sheet source |
| Automation fires while crossing an object | Its area-entry/exit blueprint and token path |

Movement through a Smart Object area can trigger both entry and exit when a path crosses the entire area. Configuration changes are different from accepted movement events. Use the GM automation log to investigate rather than disabling ownership or wall checks.
`),
    text('Tokens, movimento e visão', 'Controle personagens no mapa e entenda vínculo de dados, colisão e visibilidade.', `
## Coloque e configure

1. Como mestre, abra a cena pretendida e coloque um token baseado num ator.
2. Confira imagem, tamanho, nome e se utiliza dados vinculados ou um snapshot independente.
3. Configure visibilidade, bloqueio e visão para sua finalidade.
4. Conceda propriedade adequada ao jogador e teste seleção e movimento pela sessão dele.
5. Confira paredes, portas e iluminação na visão do jogador antes de começar.

## Configure nomes e barras dos tokens

Como mestre, clique com o botão direito no token e escolha **Configurar**. Em **Exibição do nome do token**, escolha sempre visível, selecionado, sob o mouse ou selecionado/sob o mouse. Nomes, iniciais e textos de condições permanecem nítidos com o zoom. O contorno dourado decorativo fixo foi removido.

Configure **Cor da barra** e **Visibilidade da barra** separadamente para **Barra 1** e **Barra 2**: **Todos**, **Dono e mestre** ou **Somente o mestre**. A barra 1 aparece 5px acima do token; a barra 2, 5px abaixo. Os valores vêm da ficha do sistema. Barras restritas são filtradas antes de chegar aos outros participantes; confira com um jogador que não seja proprietário do token. Essas opções de apresentação não acrescentam rótulos numéricos às barras.

Escolha **Mostrar indicador de turno** para exibir o contorno de turno atual/próximo e salve. A aparência acompanha duplicações sem alterar regras de RPG nem o esquema da ficha. Uma opção de exibição não concede controle do token.

## Mova durante a partida

Use a ferramenta de seleção/movimento com um token que você controla. O servidor verifica permissões, revisão atual, limites da cena e colisão com paredes. Um token pode estar visível sem estar sob seu controle. Um token controlado ainda pode estar bloqueado ou impedido por uma parede.

Pings e medição ajudam a comunicar o movimento pretendido, mas não ignoram essas restrições. A visão do jogador depende dos tokens controlados elegíveis e da configuração da cena; a visão do mestre não substitui um teste como jogador.

## Entenda vínculo e snapshot

A fonte da ficha de um token vinculado é o ator. Num token independente, é seu snapshot. Confira isso quando várias criaturas usam o mesmo ator e quando uma alteração aparece em uma, mas não em outra. Posição, estado da cena e dados da ficha não têm todos a mesma origem.

## Diagnostique movimento e visão

| Sintoma | Confira |
| --- | --- |
| Não consegue selecionar ou mover | Ferramenta ativa, controle e bloqueio do token |
| Movimento interrompido | Paredes, portas fechadas, limites da cena e revisão atualizada |
| Jogador vê área vazia/escura | Cena transmitida, visibilidade do token, visão habilitada/alcance e luzes |
| Personagem com valores inesperados | Origem da ficha vinculada ou snapshot |
| Automação ao cruzar um objeto | Blueprint de entrada/saída da área e trajeto do token |

Um movimento que cruza uma área inteira de Objeto Inteligente pode iniciar entrada e saída. Alterações de configuração diferem de eventos de movimento aceito. Investigue pelo registro de automação do mestre, em vez de desativar verificações de propriedade ou paredes.
`), ['actors', 'permissions', 'smart-objects']),

  article('chat-dice', 'tools', [...userGuide, ...releaseNotes, 'gravewright/dice/grammar/notation/GRAMMAR.md', 'gravewright/dice/grammar/notation/GRAMMAR.pt-BR.md', 'gravewright/chat/services.py'],
    text('Chat and dice notation', 'Send table messages and learn a useful set of native dice expressions.', `
## Send the right message

Open chat, check its scene/audience context and send a short test message. Select private or GM delivery only through the supported audience controls, and verify the recipient before sending secrets. A roll result is stored with its message; another user's refresh should not create another roll.

Use **/roll** or **/r** for the whole campaign and **/rs** for viewers of the current scene. Scene rolls carry a purple left accent. Result cards match the expression and die; expand their details to inspect the result. Configure the visible tray dice in **Preferences → Dice tray**.

## Roll an expression

Use the dice interface to submit an expression. The native notation uses a lowercase **d**, positive integer counts and faces, arithmetic and parentheses.

| Expression | Meaning |
| --- | --- |
| 1d20 + 3 | Roll a d20 and add three |
| 2d6 + 1 | Sum two d6 and add one |
| 4d6kh3 | Keep the highest three of four d6 |
| 2d20kl1 | Keep the lower of two d20 |
| 1d6! | Explode recursively on the maximum face |
| 1d6r1 | Reroll a one once |
| 4dF | Four Fudge dice |
| 8d10 >= 8 | Count successful active dice at least eight |

Modifiers attach directly to their dice term: **4d6kh3** works; separating **kh3** with a space does not. Recursive rerolls/explosions are bounded by the engine; an expression can be rejected for complexity.

## Watch comparison spacing

**1d6!=5** means exploding on a five. **1d6 != 5** is an expression comparison. **2d6!>=5** is conditional explosion; **2d6! >= 5** explodes normally then counts successes. Use spaces deliberately when mixing modifiers and comparisons.

Supported numeric functions include **floor**, **ceil**, **round**, **abs**, **min**, **max** and **clamp** in lowercase. Unknown functions and chained comparisons are rejected.

## Respond to an object's roll request

A GM can configure a **Dice challenge** or **Request dice roll** action in a [Smart Object](wiki:smart-objects). An authorized recipient receives a native prompt with its expression and label. Review it and press **Roll** explicitly; receiving the prompt does not roll automatically. The server validates the expression and posts the result to the configured public or GM audience through the normal dice service.

Retries and multiple tabs reuse the same logical roll for that recipient. Streamers do not receive actionable requests. The object graph continues after requesting the roll; it does not wait for the result or apply RPG-specific success, damage or rewards. Those rules belong to the chosen system package.

## Troubleshoot

If a roll fails, simplify to **1d20**, then add one modifier at a time. Check lowercase notation and modifier spacing. After a lost connection, inspect chat for the committed result before submitting a new roll. A new submission is a new logical roll, even if its expression is identical. Installed systems may add their own roll controls without changing the meaning of every native expression.
`),
    text('Chat e notação de dados', 'Envie mensagens e aprenda um conjunto útil de expressões nativas de dados.', `
## Envie a mensagem certa

Abra o chat, confira contexto de cena/público e envie uma mensagem de teste. Use entrega privada ou ao mestre somente pelos controles de público suportados e confira destinatários antes de enviar segredos. O resultado é armazenado com a mensagem; atualizar a tela de outro usuário não deve criar outra rolagem.

Use **/roll** ou **/r** para toda a campanha e **/rs** para quem vê a cena atual. Rolagens da cena têm um detalhe roxo à esquerda. Os cartões correspondem à expressão e ao dado; expanda os detalhes para conferir o resultado. Configure os dados visíveis em **Preferências → Bandeja de dados**.

## Role uma expressão

Use a interface de dados para enviar uma expressão. A notação nativa usa **d** minúsculo, quantidades e faces inteiras positivas, aritmética e parênteses.

| Expressão | Significado |
| --- | --- |
| 1d20 + 3 | Role um d20 e some três |
| 2d6 + 1 | Some dois d6 e acrescente um |
| 4d6kh3 | Mantenha os três maiores de quatro d6 |
| 2d20kl1 | Mantenha o menor de dois d20 |
| 1d6! | Exploda recursivamente na face máxima |
| 1d6r1 | Role novamente uma vez quando sair um |
| 4dF | Quatro dados Fudge |
| 8d10 >= 8 | Conte dados ativos com resultado pelo menos oito |

Modificadores ficam ligados ao termo de dados: **4d6kh3** funciona; separar **kh3** com espaço não. Repetições e explosões recursivas têm limites no motor; uma expressão pode ser recusada por complexidade.

## Observe os espaços nas comparações

**1d6!=5** significa explodir ao sair cinco. **1d6 != 5** é comparação de expressão. **2d6!>=5** é explosão condicional; **2d6! >= 5** explode normalmente e depois conta sucessos. Use espaços intencionalmente ao combinar modificadores e comparações.

Funções numéricas suportadas incluem **floor**, **ceil**, **round**, **abs**, **min**, **max** e **clamp**, em minúsculas. Funções desconhecidas e comparações encadeadas são recusadas.

## Responda à solicitação de um objeto

O mestre pode configurar um **Desafio de dados** ou a ação **Solicitar rolagem de dados** num [Objeto Inteligente](wiki:smart-objects). Um destinatário autorizado recebe a janela nativa com expressão e rótulo. Confira e pressione **Rolar** explicitamente; receber a solicitação não rola os dados sozinho. O servidor valida a expressão e publica o resultado para o público configurado, público ou mestre, pelo serviço normal de dados.

Retentativas e múltiplas abas reutilizam a mesma rolagem lógica daquele destinatário. Streamers não recebem solicitações acionáveis. O grafo continua depois de solicitar a rolagem; não espera o resultado nem aplica sucesso, dano ou recompensas específicos de RPG. Essas regras pertencem ao pacote do sistema escolhido.

## Solucione problemas

Se falhar, simplifique para **1d20** e acrescente um modificador por vez. Confira minúsculas e espaços. Após perder a conexão, procure o resultado confirmado no chat antes de enviar outra rolagem. Um novo envio representa uma nova rolagem lógica, mesmo com expressão idêntica. Sistemas instalados podem acrescentar controles próprios sem mudar o significado de toda expressão nativa.
`), ['tabletop', 'combat', 'smart-objects']),
  article('journals', 'tools', [...userGuide, ...releaseNotes, 'docs/en/journals.md', 'docs/pt-BR/journals.md', 'gravewright/journals/services.py', 'gravewright/journals/types.py', 'gravewright/journals/presentations.py'],
    text('Journals, quests and roll tables', 'Keep campaign knowledge, share handouts and track objectives without exposing GM notes.', `
## Choose a document

Journals include structured notes, quests, quest boards and weighted roll tables. Use a journal for reference material, a quest for objectives and rewards, a board to organize quests and a roll table for weighted results. Image/PDF attachments let you keep related handouts with the document.

## Prepare and share a journal

1. Create a document in the journal directory and choose its type.
2. Organize its pages or content sections and add authorized attachments.
3. Put private preparation in GM sections rather than relying on an obscure page title.
4. Set document and page access for the intended people. Read access and editing ownership are distinct.
5. Use **Show Players** in the window header to show the intended material to the players you choose.
6. Check the result as a player; a shared document does not imply every private section becomes public.

## Organize independent chapters and pages

Choose **New chapter** to create an empty chapter, optionally under another chapter. A chapter can hold pages and subchapters; each page belongs to one chapter or none. Use **Move to chapter** or **No chapter** on a page. Deleting a chapter keeps its pages ungrouped and moves its direct subchapters to its parent. Page deletion is a separate action. Protected pages can prevent removal of a required chapter.

While editing a page you own, click its header name or focus it and press Enter/Space. Enter or leaving the field confirms its title; Escape cancels, and an empty name keeps the previous title. Content and links remain intact. **Collapse pages** makes room on narrow screens; **Show pages** restores the index.

The diary supports 128 chapters, eight chapter levels and 64 pages. Older category groupings become stable chapters. Hidden-only branches remain filtered; readable page paths and genuinely empty chapters remain visible. Existing history and campaign copies retain the hierarchy.

## Insert references with @

In editable rich text, type **@** at the start of a paragraph or after a space. Search the authorized campaign catalog, choose a type and select **Add link**. Confirming replaces the typed marker; cancelling keeps it as ordinary text. An @ inside an email does not open the picker, and **/** still opens the block menu.

The same 37-type catalog used by [mind maps](wiki:mindmaps) includes sheets, journals/pages, quests, items, scenes, clocks, discovered clues and other native resources. Opening rechecks target access; a shared journal does not grant access to its links. Unavailable targets reveal no private name or identity. Source-bound opaque placeholders preserve existing hidden references during otherwise authorized edits; guessed private targets cannot be inserted. This works in the table and [campaign manager](wiki:campaign-management). See the [journal reference](docs:journals) for permissions and transfers.

## Track a quest

Enter the player-facing description, status, objectives, rewards and assigned characters. Keep GM notes separate. Decide which objectives and rewards players should see. Link the quest to a board when you want a grouped view; hidden quest status, explicit denial and actor access still affect what each player sees.

For an interactive quest giver, bind a fixed campaign quest in the Smart Object's **Quest giver** or **Quest completion** model. The GM-authored **Set quest status** action changes that quest through the journal service. A player interacting with the object receives only that configured action, not general permission to edit quests. **Open journal** can present a journal, quest or board to selected recipients, but does not grant read access: configure document permissions first. A behavior playtest reports the planned changes and deliveries without saving quest state or opening player windows.

## Draw from a weighted table

Add active entries with appropriate weights and choose whether results are replaced after drawing. Check the result audience before a draw. A GM-only result is filtered for players even when they can access the table. If no eligible weight remains in a table without replacement, reset or adjust its entries before drawing again.

## Limits and troubleshooting

Quests support up to 64 objectives and 64 rewards, with up to 32 assigned characters. Roll tables support up to 256 entries. If a document appears on a board but cannot be edited, inspect its own access. If an attachment fails, check the file's campaign and permissions rather than publishing its storage URL. Reopen a document after a revision conflict and reapply the intended change to the current version.
`),
    text('Diários, missões e tabelas', 'Organize conhecimento, apresente materiais e acompanhe objetivos sem expor anotações do mestre.', `
## Escolha um documento

Diários incluem anotações estruturadas, missões, quadros de missões e tabelas ponderadas. Use um diário para referências, uma missão para objetivos e recompensas, um quadro para agrupar missões e uma tabela para sortear resultados com pesos. Anexos de imagem/PDF mantêm materiais relacionados junto do documento.

## Prepare e compartilhe um diário

1. Crie um documento no diretório de diários e escolha seu tipo.
2. Organize páginas ou seções e adicione anexos autorizados.
3. Coloque preparação privada em seções do mestre, em vez de depender de um título pouco visível.
4. Configure acesso ao documento e às páginas para as pessoas pretendidas. Leitura e propriedade para editar são diferentes.
5. Use **Revelar** no cabeçalho da janela para mostrar o conteúdo aos jogadores que você escolher.
6. Confira como jogador; compartilhar um documento não torna automaticamente públicas todas as seções privadas.

## Organize capítulos e páginas independentes

Escolha **Novo capítulo** para criar um capítulo vazio, opcionalmente dentro de outro. Um capítulo pode conter páginas e subcapítulos; cada página pertence a um capítulo ou nenhum. Use **Mover para capítulo** ou **Sem capítulo** na página. Excluir um capítulo deixa suas páginas sem grupo e move os subcapítulos diretos para o pai. Excluir uma página é outra ação. Páginas protegidas podem impedir a remoção de um capítulo necessário.

Ao editar uma página própria, clique no nome do cabeçalho ou foque-o e pressione Enter/Espaço. Enter ou sair do campo confirma o título; Escape cancela, e nome vazio mantém o anterior. Conteúdo e vínculos continuam intactos. **Recolher páginas** libera espaço em telas pequenas; **Mostrar páginas** restaura o índice.

O diário aceita 128 capítulos, oito níveis e 64 páginas. Grupos antigos de categorias tornam-se capítulos estáveis. Ramos somente de páginas ocultas são filtrados; caminhos de páginas legíveis e capítulos realmente vazios permanecem visíveis. Histórico e cópias da campanha guardam a hierarquia.

## Insira referências com @

No texto editável, digite **@** no início de um parágrafo ou depois de um espaço. Busque no catálogo autorizado, escolha um tipo e selecione **Adicionar vínculo**. Confirmar substitui o marcador; cancelar o mantém como texto. @ dentro de email não abre o seletor, e **/** continua abrindo o menu de blocos.

O catálogo de 37 tipos compartilhado com [mapas mentais](wiki:mindmaps) inclui fichas, diários/páginas, missões, itens, cenas, relógios, pistas descobertas e outros recursos nativos. Abrir confere o acesso ao destino; compartilhar um diário não concede acesso aos vínculos. Um destino indisponível não revela nome nem identidade privada. Marcadores opacos vinculados à origem preservam referências ocultas existentes numa edição autorizada; não permitem inserir destinos privados adivinhados. Isso funciona na mesa e no [gestor](wiki:campaign-management). Veja permissões e transferências na [referência de diários](docs:journals).

## Acompanhe uma missão

Preencha descrição pública, estado, objetivos, recompensas e personagens atribuídos. Separe notas do mestre. Decida quais objetivos e recompensas os jogadores devem ver. Vincule a missão a um quadro para agrupá-las; estado oculto, negação explícita e acesso aos atores ainda influenciam o que cada jogador recebe.

Para um objeto que oferece uma missão, vincule uma missão fixa da campanha no modelo **Contratante** ou **Conclusão de missão** do Objeto Inteligente. A ação **Alterar status da missão**, configurada pelo mestre, altera essa missão pelo serviço de diários. Interagir como jogador permite somente a ação configurada, sem conceder edição geral de missões. **Abrir diário** pode apresentar diário, missão ou quadro aos destinatários escolhidos, mas não concede leitura: configure antes as permissões do documento. O ensaio de comportamento informa alterações e entregas previstas sem salvar o estado da missão nem abrir janelas para jogadores.

## Sorteie numa tabela ponderada

Adicione entradas ativas com os pesos adequados e escolha se há reposição após o sorteio. Confira o público do resultado antes de sortear. Resultados exclusivos do mestre são filtrados para jogadores mesmo quando eles acessam a tabela. Se não houver peso elegível numa tabela sem reposição, redefina ou ajuste as entradas antes de sortear novamente.

## Limites e solução de problemas

Missões aceitam até 64 objetivos e 64 recompensas, com até 32 personagens atribuídos. Tabelas aceitam até 256 entradas. Se um documento aparece no quadro, mas não permite edição, confira seu próprio acesso. Se um anexo falhar, confira campanha e permissões, sem publicar a URL do armazenamento. Após conflito de revisão, reabra o documento e reaplique a alteração pretendida na versão atual.
`), ['permissions', 'compendiums', 'smart-objects']),

  article('audio', 'tools', [...userGuide, 'gravewright/audio/services.py', 'gravewright/audio/geometry.py', 'gravewright/table/media.py'],
    text('Music, ambience and positional audio', 'Prepare reusable tracks and playlists, then check what players actually hear.', `
## Prepare your audio

The GM manages campaign tracks, playlists and scene playback. Tracks can be music, ambience or effects. Upload only audio you may use, give tracks clear names and test that the browser can play each file. Effect tracks are one-shot rather than looping music.

## Build a session soundscape

1. Upload and classify your tracks in the audio workspace.
2. Set sensible volume and loop options on each track.
3. Create a playlist, select its tracks and choose sequential, shuffle or repeat playback as appropriate.
4. Open the intended scene and start playback there. Use pause, stop, seek and volume controls as needed.
5. Ask a player to interact with the page and confirm that audio is audible before the session.

Playlists support up to 200 tracks. Scene soundscape presets are reusable collections; a track on disk is not automatically playing in every scene.

## Add positional sound

Place a sound source in the scene and configure its radius, gain, falloff and occlusion. Test from the position of a controlled token. Walls and sound barriers can affect attenuation; the GM's listening context can differ from a player's. Smart Objects can play a campaign sound or control a sound already playing in the scene.

Select a scene sound as GM to see its range. Drag the circle or handle to resize with a live preview; release to save, or press Escape to cancel. **Increase volume near the source** makes the sound grow louder as the listening token approaches. With it disabled, gain stays constant inside the radius; barriers and other audio settings still apply.

Each table visit starts with audio enabled, subject to browser playback permission.

## Troubleshoot silence or uneven playback

Browsers often require a click or other interaction before audio starts. Check site/tab mute, system output, volume, scene and playback state first. For positional audio, inspect source enabled state, radius, token position and occlusion. Reconnect to refresh synchronized playback after an interruption.

Deleting a campaign track can detach playlist entries, positional sources and blueprint references using it. Stop playback and inspect reuse before removing a shared track. Deleting the file is different from removing one source from one scene; keep originals in your normal content backup.
`),
    text('Música, ambiente e áudio posicional', 'Prepare faixas e playlists reutilizáveis e confira o que os jogadores realmente ouvem.', `
## Prepare seu áudio

O mestre gerencia faixas, playlists e reprodução nas cenas. Faixas podem ser música, ambiente ou efeito. Envie somente áudio que você possa usar, escolha nomes claros e teste a reprodução de cada arquivo no navegador. Faixas de efeito são pontuais, em vez de música em loop.

## Monte a paisagem sonora

1. Envie e classifique suas faixas no painel de áudio.
2. Ajuste volume e repetição de cada faixa.
3. Crie uma playlist, selecione faixas e escolha reprodução sequencial, aleatória ou repetida conforme a necessidade.
4. Abra a cena pretendida e inicie sua reprodução. Use pausar, parar, buscar posição e volume quando necessário.
5. Peça que um jogador interaja com a página e confirme o áudio antes da sessão.

Playlists aceitam até 200 faixas. Presets de paisagem sonora são coleções reutilizáveis; um arquivo enviado não toca automaticamente em todas as cenas.

## Adicione som posicional

Coloque uma fonte sonora na cena e configure raio, ganho, queda de volume e oclusão. Teste a partir da posição de um token controlado. Paredes e barreiras sonoras podem afetar atenuação; o contexto de escuta do mestre pode diferir do jogador. Objetos Inteligentes podem tocar um som da campanha ou controlar um som que já está tocando na cena.

Selecione um som de cena como GM para ver o alcance. Arraste o círculo ou a alça com prévia ao vivo; solte para salvar ou pressione Escape para cancelar. **Aumentar volume ao se aproximar da origem** faz o volume crescer conforme o token se aproxima. Desmarcado, o ganho permanece constante dentro do raio; barreiras e demais ajustes de áudio continuam valendo.

Cada entrada na mesa começa com áudio ligado, sujeito à permissão de reprodução do navegador.

## Solucione silêncio ou reprodução diferente

Navegadores frequentemente exigem clique ou interação antes do áudio. Confira silenciamento do site/aba, saída do sistema, volume, cena e estado da reprodução. No som posicional, confira fonte habilitada, raio, posição do token e oclusão. Reconecte para atualizar a reprodução sincronizada após uma interrupção.

Excluir uma faixa da campanha pode desfazer referências em playlists, fontes posicionais e blueprints. Pare a reprodução e confira a reutilização antes de excluir. Remover o arquivo difere de remover uma fonte de uma cena; preserve os originais no backup de conteúdo.
`), ['tabletop', 'smart-objects', 'backups-updates']),

  article('cards', 'tools', [...userGuide, 'gravewright/cards/services.py', 'gravewright/chat/card_attachments.py'],
    text('Decks, hands and cards on the table', 'Create a deck, draw cards and control when their faces become visible.', `
## Prepare a deck

The GM creates deck definitions and playable deck instances. A definition is a reusable setup; an instance carries the current draw pile, hands and discard state. Use names and front/back images you are authorized to distribute to your group.

1. Open the cards workspace and create the deck with its cards and optional images.
2. Create the playable instance where the workflow offers a reusable definition.
3. Shuffle the draw pile before play if your game needs random order.
4. Draw to a hand, the scene/table or chat using the destination controls.
5. Check the result with a second account before drawing secret information during play.

Decks contain 1–500 cards. One draw requests 1–50 cards, and the pile must contain enough eligible cards for the entire request.

## Manage a hand

A hand belongs to its recipient. Its owner can inspect its faces. Cards placed in a scene expose their fronts only when revealed; other viewers receive the concealed representation. A GM may draw for another campaign member. Having access to a deck does not disclose every other person's hand.

Owners and the GM can use the supported actions to place, take, flip, move, give, discard or return cards. Watch the destination and face state when moving from a private hand to the public table.

## Understand chat and reset

Cards drawn to chat create a durable message attachment containing public faces only. Later flipping or moving a live card does not retroactively turn that stored public attachment into a secret. Review the audience before using chat for a draw.

Shuffle randomizes the remaining draw pile. Reset returns the deck's cards to the draw pile, clears owners and scene positions and hides faces; it changes the whole active deck. Use it between rounds only when everyone agrees the current hands can end.

If a draw fails for insufficient cards, inspect draw/discard counts instead of repeating the same request. If a card cannot move, check its owner, scene and current revision.
`),
    text('Baralhos, mãos e cartas na mesa', 'Crie um baralho, compre cartas e controle quando as faces ficam visíveis.', `
## Prepare um baralho

O mestre cria definições reutilizáveis e instâncias de baralho para jogar. A definição é a configuração; a instância mantém pilha de compra, mãos e descarte atuais. Use nomes e imagens de frente/verso que você tenha autorização para distribuir ao grupo.

1. Abra o painel de cartas e crie o baralho com cartas e imagens opcionais.
2. Crie a instância de jogo quando o fluxo oferecer uma definição reutilizável.
3. Embaralhe a pilha antes da partida se seu jogo precisar de ordem aleatória.
4. Compre para uma mão, cena/mesa ou chat pelos controles de destino.
5. Confira o resultado com outra conta antes de usar informações secretas durante a partida.

Baralhos contêm de 1 a 500 cartas. Uma compra solicita de 1 a 50, e a pilha precisa ter cartas elegíveis suficientes para o pedido inteiro.

## Gerencie uma mão

A mão pertence ao destinatário, que pode inspecionar suas faces. Cartas numa cena expõem a frente somente quando reveladas; outros espectadores recebem a representação oculta. O mestre pode comprar para outro membro da campanha. Acessar um baralho não revela todas as mãos de outras pessoas.

Proprietários e mestre podem usar as ações suportadas para colocar, pegar, virar, mover, dar, descartar ou devolver cartas. Confira destino e face ao sair de uma mão privada para a mesa pública.

## Entenda chat e redefinição

Compras para o chat criam anexos persistentes contendo somente faces públicas. Virar ou mover a carta depois não transforma retroativamente aquele anexo público em segredo. Confira o público antes de usar esse destino.

Embaralhar reorganiza a pilha restante. Redefinir devolve as cartas à pilha, remove proprietários e posicionamentos na cena e oculta as faces; altera o baralho ativo inteiro. Use entre rodadas quando todos concordarem em encerrar as mãos atuais.

Se faltar quantidade para comprar, confira contadores de compra/descarte em vez de repetir o pedido. Se não conseguir mover uma carta, confira proprietário, cena e revisão atual.
`), ['tabletop', 'chat-dice', 'permissions']),

  article('combat', 'tools', [...userGuide, 'gravewright/combat/services.py', 'gravewright/combat/effects.py'],
    text('Encounters, initiative and turns', 'Set up a scene encounter and advance turns with the campaign system in mind.', `
## Prepare an encounter

Combat is associated with a scene. The host provides an encounter tracker; the selected RPG system can supply initiative configuration and rule-specific behavior. Do not assume every system has the same initiative formula, effects or resources.

1. As GM, open the intended scene and the combat tracker.
2. Add the participating tokens or actors. Scene tokens must belong to that scene.
3. Configure the supported initiative input/formula, or enter initiative values manually.
4. Roll initiative for the intended scope where a formula is available, then inspect the order.
5. Set hidden or defeated flags as needed and start the encounter.
6. Advance turns and rounds using the tracker. Stop the encounter when it is over.

An encounter supports up to 64 combatants. Starting requires at least one; rolling initiative requires a configured formula.

## Share turn responsibility

The GM manages order, combatants and encounter configuration. A player can advance the current turn only when the encounter is active and they control its current combatant. A visible combatant is not necessarily controlled by that account.

Defeated combatants are skipped during normal advancement. If every combatant is defeated, there is no eligible next combatant. Adding or reordering entries should not be used as a substitute for selecting the intended current turn.

## Effects and previous turns

Effects and conditions may advance at turn/round boundaries according to their system and configuration. Returning to a previous turn changes tracker history; it is not a general undo of all rule automation or resource changes already committed. Inspect affected sheets when correcting a mistaken advancement.

## Troubleshoot

If initiative cannot roll, check the system's formula and required sheet values. If a player cannot end their turn, check token/actor control and the currently selected combatant. If combat appears absent after switching maps, reopen the encounter for the correct scene. Reconnect after a revision conflict and work from the current tracker rather than forcing old order data.
`),
    text('Encontros, iniciativa e turnos', 'Prepare um encontro da cena e avance turnos considerando o sistema da campanha.', `
## Prepare um encontro

Combate está associado a uma cena. O host fornece o rastreador; o sistema de RPG escolhido pode fornecer configuração de iniciativa e regras próprias. Não presuma que todos os sistemas tenham a mesma fórmula, efeitos ou recursos.

1. Como mestre, abra a cena pretendida e o rastreador de combate.
2. Adicione tokens ou atores participantes. Tokens precisam pertencer àquela cena.
3. Configure entrada/fórmula de iniciativa suportada ou preencha valores manualmente.
4. Role a iniciativa para o escopo desejado quando houver fórmula e confira a ordem.
5. Ajuste indicadores de oculto ou derrotado e inicie o encontro.
6. Avance turnos e rodadas pelos controles. Encerre quando terminar.

Um encontro aceita até 64 combatentes. É necessário pelo menos um para iniciar; rolar iniciativa exige fórmula configurada.

## Compartilhe a responsabilidade pelo turno

O mestre gerencia ordem, participantes e configuração. Um jogador pode avançar o turno atual somente quando o encontro está ativo e ele controla o combatente atual. Estar visível não significa que o combatente esteja sob controle daquela conta.

Combatentes derrotados são ignorados no avanço normal. Se todos estiverem derrotados, não há próximo combatente elegível. Adicionar ou reordenar participantes não substitui selecionar o turno atual pretendido.

## Efeitos e turnos anteriores

Efeitos e condições podem avançar nos limites de turno/rodada conforme sistema e configuração. Voltar ao turno anterior muda o histórico do rastreador; não desfaz genericamente regras automatizadas ou alterações de recursos já confirmadas. Confira as fichas afetadas ao corrigir um avanço indevido.

## Solucione problemas

Se não puder rolar iniciativa, confira fórmula e valores exigidos pela ficha. Se um jogador não consegue encerrar o turno, confira controle do token/ator e combatente atual. Se o combate parece ausente depois de trocar de mapa, abra o encontro da cena correta. Após conflito de revisão, reconecte e use o rastreador atual, sem forçar dados antigos da ordem.
`), ['tokens', 'chat-dice', 'systems-modules']),

  article('compendiums', 'content', [...userGuide, ...releaseNotes, 'docs/en/modules.md', 'docs/pt-BR/modules.md', 'gravewright/compendiums/services.py', 'gravewright/compendiums/catalog.py', 'gravewright/compendiums/graph.py'],
    text('Compendiums and reusable content', 'Collect reusable campaign material, lock finished packs and import compatible entries.', `
## What a compendium contains

A compendium is a reusable content pack rather than a full installation backup. Campaign packs can contain supported actors, items, journals, scenes and decks. Installed system packages and compendium modules may also provide collections. The core's generic item support does not mean the native PDF system includes item types.

## Activate an installed collection

The owner installs a compendium module from **Modules**. The GM then activates it in the table's **Settings → Extensions**. A module for one system requires that system and, when declared, a compatible package version. A journal-only module without a system requirement works in any table. If activation fails, read its message and check the selected system and version.

Installed collections accept diaries, quests, quest boards and roll tables. Imported journals are placed in folders named after the collection and pack. Item and spell packs are player-readable by default; actor and journal packs stay private to the GM until shared. Importing stays a GM action. Imported documents remain in the campaign after the module is deactivated or removed.

If the table later uses a system version outside a module's required range, that module stays selected but its packs are hidden. Choose a compatible system/module version to restore them; other available collections remain visible.

## Browse collection folders

Packages can group their compendiums into nested folders. Folders start closed; searches and filters open matching folders, and clearing the search restores your previous view. As GM, use a folder's **⋯** button to set player and streamer access for every pack beneath it, including subfolders. Roles left at **No change** retain each pack's access. The list scrolls continuously, and selecting an entry loads its preview. These folders organize the catalog without changing imported documents or pack IDs.

## Build a campaign pack

1. As GM, create a compendium with a meaningful name.
2. Add the supported campaign resources you want to reuse.
3. Inspect entries and any linked media in a test import.
4. Choose whether the pack is shared with players.
5. Lock a finished pack to prevent accidental editing; unlock it before changing its entries.

A portable entry can include its supported dependency graph and linked assets. This does not promise that every third-party module's private state can be transferred. Imported references are mapped into the destination campaign instead of granting access to the original campaign.

## Import an entry

Open the appropriate pack and inspect the intended entry. As GM, import it into the current campaign. Check the new document, its images and its permissions before sharing it. A pack associated with another system cannot be imported as though its schema belonged to the current system.

Import creates campaign content. Later editing of that copy is distinct from maintaining the source pack; do not assume it stays synchronized with a publisher's next release.

## Troubleshoot and respect content rights

If a player cannot see a pack, inspect shared/access settings. If the GM cannot edit it, check its lock. If import reports a system mismatch, choose the matching campaign/system rather than renaming IDs. Missing media needs investigation of the source entry and import result, not a public alias for private storage.

Only distribute content you own or are authorized to redistribute. A reusable structure, installed package or book purchase does not authorize including proprietary rules catalogs, books or licensed artwork in a public pack. Keep an installation backup as well: compendiums do not preserve all campaign history, accounts or host configuration.
`),
    text('Compêndios e conteúdo reutilizável', 'Reúna materiais, bloqueie pacotes finalizados e importe entradas compatíveis.', `
## O que um compêndio contém

Um compêndio é um pacote de conteúdo reutilizável, não um backup completo. Pacotes da campanha podem conter atores, itens, diários, cenas e baralhos suportados. Pacotes de sistema instalados e módulos de compêndio também podem fornecer coleções. Suporte genérico a itens no núcleo não significa que o sistema PDF nativo inclua tipos de item.

## Ative uma coleção instalada

O proprietário instala o módulo de compêndio em **Módulos**. O mestre o ativa nas **Configurações → Extensões** da mesa. Um módulo para um sistema exige esse sistema e, quando declarada, uma versão compatível do pacote. Um módulo apenas de diários sem requisito de sistema funciona em qualquer mesa. Se a ativação falhar, leia a mensagem e confira o sistema e a versão selecionados.

Coleções instaladas aceitam diários, missões, quadros de missões e tabelas de rolagem. Diários importados ficam em pastas com os nomes da coleção e do compêndio. Compêndios de itens e magias permitem leitura de jogadores por padrão; atores e diários ficam privados do mestre até serem compartilhados. Importar continua sendo uma ação do mestre. Os documentos importados permanecem na campanha depois que o módulo é desativado ou removido.

Se a mesa passar a usar uma versão do sistema fora da faixa exigida por um módulo, ele continua selecionado, mas seus compêndios ficam ocultos. Escolha uma versão compatível de sistema/módulo para restaurá-los; as outras coleções disponíveis permanecem visíveis.

## Explore pastas de coleções

Pacotes podem agrupar seus compêndios em pastas e subpastas. Elas começam fechadas; buscas e filtros abrem as pastas com resultados, e limpar a busca restaura a visão anterior. Como mestre, use o botão **⋯** da pasta para definir acesso de jogadores e streamers a todos os compêndios dentro dela, incluindo subpastas. Funções mantidas em **Não alterar** preservam o acesso de cada compêndio. A lista usa rolagem contínua, e selecionar uma entrada carrega sua prévia. As pastas organizam o catálogo sem modificar documentos importados ou IDs dos compêndios.

## Monte um pacote da campanha

1. Como mestre, crie um compêndio com nome significativo.
2. Adicione os recursos suportados que pretende reutilizar.
3. Confira entradas e mídias vinculadas numa importação de teste.
4. Escolha se o pacote será compartilhado com jogadores.
5. Bloqueie um pacote finalizado para evitar edição acidental; desbloqueie antes de alterar entradas.

Uma entrada portátil pode incluir dependências suportadas e assets vinculados. Isso não garante transferir todo estado privado de módulos terceiros. Referências importadas são adaptadas à campanha de destino, sem conceder acesso à origem.

## Importe uma entrada

Abra o pacote adequado e confira a entrada. Como mestre, importe para a campanha atual. Verifique documento novo, imagens e permissões antes de compartilhar. Um pacote associado a outro sistema não pode ser importado como se seu formato pertencesse ao sistema atual.

Importar cria conteúdo da campanha. Editar essa cópia depois é diferente de manter o pacote original; não presuma que continuará sincronizada com a próxima release do autor.

## Solucione problemas e respeite direitos

Se um jogador não vê o pacote, confira compartilhamento/acesso. Se o mestre não consegue editar, confira o bloqueio. Se a importação aponta sistema incompatível, escolha campanha/sistema correspondente, sem renomear identificadores. Investigue mídia ausente na entrada e no resultado da importação, sem criar endereço público para armazenamento privado.

Distribua somente conteúdo próprio ou autorizado. Uma estrutura reutilizável, pacote instalado ou compra de livro não autoriza incluir catálogos proprietários, livros ou arte licenciada num pacote público. Mantenha também backup da instalação: compêndios não preservam todo histórico, contas e configuração do host.
`), ['systems-modules', 'journals', 'backups-updates']),

  article('systems-modules', 'content', [...userGuide, ...releaseNotes, 'docs/en/modules.md', 'docs/pt-BR/modules.md', 'LICENSING.md', 'LICENSING.pt-BR.md'],
    text('Systems, modules and the marketplace', 'Install trusted packages and understand the difference between host installation and table activation.', `
## Choose the package type

| Type | Responsibility | Who selects it |
| --- | --- | --- |
| RPG system | Sheets, document types and its own rules/content | Owner installs; campaign selects the system |
| Browser module | Table tools and interface extensions | Owner installs; GM activates for the table |
| Compendium module | Reusable content for a required system, or journals for any system | Owner installs; GM activates for the table |

The native PDF system remains available without a marketplace. Installing a system does not include every book or catalog for that game.

## Install a package

1. As installation owner, open **Systems** or **Modules** in the library.
2. Choose **Install** to browse the configured marketplace, or **Install from ZIP** for a local package you explicitly trust.
3. Inspect author, version, compatibility, permissions and license. Marketplace discovery shows the newest compatible, non-revoked release per package.
4. Wait for installation to finish, then refresh the installed library if the connection was interrupted.
5. Select the system for the campaign, or have its GM activate the browser module in **Settings → Extensions**.
6. Reload existing clients when required and test with both GM and player accounts.

## Choose the table's rules edition

A system can offer rules editions for the whole table. The GM selects one under **Settings → System → Customize**. It applies to catalogs, imports, characters, items, journals, tokens and combat. Documents of the other edition are stored and hidden, not converted or deleted; they return when you select that edition again. Check this setting first when a document seems to be missing after a system update.

## Update an installed package

The update bell on the owner's home page lists the VTT and the installed modules and systems that have a newer compatible version. It links to the right library and never installs anything by itself.

Each package has one installed card. When a newer compatible catalog version is available, its card shows **Update available** and both versions. Installing another version from the catalog or a local ZIP replaces the installed one, moves tables to the new version and preserves interface replacements and saved module data. An active language stays active.

The host refuses an older version while a newer one is installed. To return to an older release, remove the installed package first; saved module data is not reverted. A package ID cannot change its kind. Existing installations with several versions show the newest usable one, or the newest revoked release if none remains usable. The next install or update replaces older versions and moves their tables.

Packages for VTT 0.6.x use the browser module API and export \`setup(api)\`. Packages for the previous API must be ported; changing only their version range is insufficient. Django packages are no longer loaded. Their stored data remains. See the [module migration guide](docs:module-upgrade).

## Trust and language

Browser module JavaScript executes on the application's origin. Signatures validate package provenance and integrity; they do not sandbox the code. A local ZIP installation is the owner's trust decision and still undergoes archive and compatibility validation.

English is the default interface language. Available language packages/settings and system catalogs determine translations; user-authored names and notes are not translated automatically. Preserve each user's explicit language choice.

## Browse and search in your language

1. The owner installs and activates the compatible **Translator** language package for the installation. It is managed globally rather than enabled as a campaign extension. Reload existing pages after activation.
2. In account **Settings**, choose English, Portuguese (Brazil) or Spanish from the available languages. This is each account's own preference; another signed-in account does not inherit it.
3. Open **Systems** or **Modules**, then its installation browser. Marketplace category names and package tag badges follow the selected language. Categories belong to the selected package type and sort by their displayed labels.
4. Search by an original tag or its translated label in either the installed library or the marketplace. For example, **Translation** and **Tradução** can find the same tagged package. Clear the category or use **All packages** when checking the full catalog.

Translation changes presentation only. Package IDs, original tags, signed records and category-filter identities stay intact. Package and publisher names, descriptions, acronyms and custom tags without a translation stay as authored. Long tags wrap on small screens. Without an active language package, the interface uses English; disabling it returns to English on the next page load. The installed library stays available when catalog discovery is offline.

## Troubleshoot

An empty marketplace may mean missing catalog/key configuration or unavailable networking; installed packages remain separate from discovery. Do not disable verification to fix a rejected archive. Confirm the host version and package requirements. Before changing a system, back up and inspect existing actor data and compendiums; switching systems does not automatically convert all documents into another RPG's format.
`),
    text('Sistemas, módulos e marketplace', 'Instale pacotes confiáveis e diferencie instalação no host de ativação na mesa.', `
## Escolha o tipo de pacote

| Tipo | Responsabilidade | Quem seleciona |
| --- | --- | --- |
| Sistema de RPG | Fichas, tipos de documento e suas regras/conteúdo | Proprietário instala; campanha escolhe o sistema |
| Módulo de navegador | Ferramentas e extensões da interface | Proprietário instala; mestre ativa na mesa |
| Módulo de compêndio | Conteúdo reutilizável para um sistema exigido, ou diários para qualquer sistema | Proprietário instala; mestre ativa na mesa |

O sistema PDF nativo permanece disponível sem marketplace. Instalar um sistema não inclui todos os livros ou catálogos daquele jogo.

## Instale um pacote

1. Como proprietário, abra **Sistemas** ou **Módulos** na biblioteca.
2. Escolha **Instalar** para navegar no marketplace configurado, ou **Instalar de ZIP** para um pacote local explicitamente confiável.
3. Confira autor, versão, compatibilidade, permissões e licença. A descoberta apresenta a versão compatível mais recente e não revogada por pacote.
4. Aguarde o término e atualize a biblioteca instalada se houver interrupção de conexão.
5. Selecione o sistema na campanha, ou peça ao mestre para ativar o módulo em **Configurações → Extensões**.
6. Recarregue clientes existentes quando necessário e teste como mestre e jogador.

## Escolha a edição de regras da mesa

Um sistema pode oferecer edições de regras para a mesa inteira. O mestre seleciona uma em **Configurações → Sistema → Personalizar**. Ela vale para catálogos, importações, personagens, itens, diários, tokens e combate. Documentos da outra edição ficam guardados e ocultos, sem conversão nem exclusão, e voltam quando essa edição é selecionada de novo. Confira esse ajuste primeiro se um documento parecer ter sumido depois de atualizar o sistema.

## Atualize um pacote instalado

O sino de atualizações, na página inicial do proprietário, lista o VTT e os módulos e sistemas instalados que têm versão compatível mais nova. Ele leva à biblioteca correspondente e nunca instala nada sozinho.

Cada pacote tem um cartão instalado. Quando existe uma versão mais nova e compatível no catálogo, o cartão mostra **Atualização disponível** e as duas versões. Instalar outra versão pelo catálogo ou por ZIP local substitui a instalada, passa as mesas para a versão nova e preserva substituições de interface e dados salvos do módulo. Um idioma ativo continua ativo.

O host recusa uma versão anterior enquanto há uma mais nova instalada. Para voltar, remova antes o pacote instalado; os dados salvos do módulo não são revertidos. Um ID de pacote não pode mudar de tipo. Instalações que já têm várias versões mostram a mais nova utilizável, ou a revogada mais nova se nenhuma continuar utilizável. A próxima instalação ou atualização substitui as versões antigas e passa suas mesas para ela.

Pacotes para o VTT 0.6.x usam a API de módulos no navegador e exportam \`setup(api)\`. Pacotes da API anterior precisam ser adaptados; mudar apenas a faixa de versões não basta. Pacotes Django não são mais carregados. Seus dados permanecem. Veja o [guia de migração](docs:module-upgrade).

## Confiança e idioma

O JavaScript de módulos executa na origem da aplicação. Assinaturas verificam procedência e integridade; não isolam o código. Instalar ZIP local é uma decisão de confiança do proprietário e continua submetido à validação de arquivo e compatibilidade.

Inglês é o idioma padrão. Pacotes/configurações de idioma disponíveis e catálogos dos sistemas determinam traduções; nomes e textos autorais não são traduzidos automaticamente. Preserve a escolha explícita de cada usuário.

## Navegue e busque no seu idioma

1. O proprietário instala e ativa o pacote de idioma **Translator** compatível para a instalação. Sua ativação é global, em vez de uma extensão da campanha. Recarregue páginas já abertas depois de ativá-lo.
2. Nas **Configurações** da conta, escolha inglês, português do Brasil ou espanhol entre os idiomas disponíveis. A preferência pertence à conta; outra conta conectada não a herda.
3. Abra **Sistemas** ou **Módulos** e depois seu navegador de instalação. Categorias e etiquetas dos pacotes no Marketplace seguem o idioma escolhido. As categorias pertencem ao tipo de pacote selecionado e são ordenadas pelo rótulo exibido.
4. Busque pela tag original ou traduzida tanto na biblioteca instalada quanto no Marketplace. Por exemplo, **Translation** e **Tradução** podem localizar o mesmo pacote. Limpe a categoria ou use **Todos os pacotes** para conferir o catálogo completo.

A tradução muda somente a apresentação. IDs dos pacotes, tags originais, registros assinados e identidades dos filtros de categoria permanecem intactos. Nomes de pacotes e publicadores, descrições, siglas e tags personalizadas sem tradução permanecem como foram escritos. Tags longas quebram linha em telas pequenas. Sem pacote de idioma ativo, a interface usa inglês; desativá-lo restaura inglês no próximo carregamento. A biblioteca instalada continua disponível quando a descoberta do catálogo está offline.

## Solucione problemas

Marketplace vazio pode indicar catálogo/chaves ausentes ou falha de rede; pacotes instalados são independentes da descoberta. Não desative verificação para corrigir um arquivo recusado. Confira versão do host e requisitos do pacote. Antes de trocar de sistema, faça backup e confira atores e compêndios; a troca não converte automaticamente todo documento ao formato de outro RPG.
`), ['character-sheets', 'compendiums', 'backups-updates']),

  article('map-builder', 'builder', [...builderGuide, ...releaseNotes, 'gravewright/maps/builder_services.py', 'gravewright/maps/builder.py'],
    text('Map Builder: from project to playable scene', 'Build an editable map, manage assets and publish changes without losing the project.', `
## Project, preview and scene

Only a current campaign GM can edit Builder projects. Open **Scenes → New scene → Map Builder**. Entering the editor preserves the players' current broadcast. A project stores editable work; generation produces the native scene used in play.

| Action | What it changes |
| --- | --- |
| Autosave / Ctrl+S | The editable project |
| Preview | A temporary view including all project layers |
| Generate scene | A new private native scene |
| Update scene | The same linked native scene |
| Activate for players | Scene visibility and the player broadcast |

## Open an existing scene or Universal VTT map

Use **Edit with MapBuilder** in the scene menu to open the current scene's linked project or adopt its compatible native geometry. Adoption and **Import Universal VTT** share the native scene adapter. A Builder import creates a linked scene and editable project; a scene-directory import creates only the scene, which can be adopted later. A flattened background remains one image: source brushes and artwork layers cannot be reconstructed. Review import warnings and test the grid, doors and lights before player activation. See [Universal VTT](wiki:universal-vtt).

## Generate a map or ask the assistant

In 0.4.1, **Procedural maps** creates twelve kinds of editable maps. Choose optional features, an exterior entrance and water coverage before applying a preview; follow [Procedural maps](wiki:procedural-maps). For configured AI tools, **Builder menu → GM assistant** attaches the saved project and current selection; see [GM assistant and ComfyUI](wiki:gm-assistant). Manual and assisted work use the same native objects and validation.

## Build your first room

1. Name the project in the header. Set dimensions, cell size and background in **☰ → Map settings**.
2. Choose **Tiles** for grid-oriented materials or **Painting** for softer terrain work. Configure the brush in the **Tool settings** panel.
3. Import authorized images in **Library → Manage assets → Import assets** and classify them as floor, wall, door or object. Families and collections help organize reusable materials.
4. Paint the floor, draw walls and doors and add objects, lights or effects. A door is an independent segment; uploading a map image does not detect its walls.
5. Use **Layers** to select, name, lock or hide editor layers. Use **Selection** for selected-element properties.
6. Wait for the saved status, then inspect **Preview**. Hidden editor layers still appear in preview and generation.
7. Choose **Generate scene**. Later reopen the project through **Saved projects** or **Edit with MapBuilder** on its linked scene, then choose **Update scene**.
8. Activate the scene for players when ready.

## Draw a room, then adjust its contents

Choose **Room**, a shape and separate floor/wall materials. Drag to create a rectangle, circle, ellipse, triangle, hexagon or octagon. A circle uses the smaller dragged dimension; walls close around the editable floor. Wall thickness is adjustable. Escape cancels the preview; the complete room is one undo step. The tool also works in Painting mode, and locked layers remain protected.

Choose an object and use its proportional size control, or **Shift + drag**, to resize future placements. **Object spray** places a configurable quantity with minimum spacing; map bounds, snapping and layer limits still apply. Each completed stroke is one undo step.

## Keep the library and controls within reach

On desktop, tool settings sit to the left and the library to the right. **Advanced settings** groups less frequent adjustments; the compact canvas toolbar and numeric fields stay synchronized. Collapse the settings and library panels independently. **Map only (Tab)** hides editor controls, then Tab, Escape or **Return to editor** restores the previous panels. Tab in form fields, buttons, links and modals retains normal keyboard navigation.

Use **Favorites**, **Recently used**, search and a retained collection filter to find artwork. Recent images follow successful placement. Choose small, medium or large thumbnails; hover or keyboard focus opens a larger preview. Preferences stay in this browser for your profile and campaign. **Manage assets** groups import, included packs, module packs and library settings.

Edit an image's **Initial size (cells)** for future floor brushes and object placements. It describes the object's longest side and preserves proportions; it never resizes existing objects. Leaving it empty retains the current brush dimensions. Walls and doors use their drawn endpoints. Family choices respect the current collection, and their members keep their own proportions and relative initial sizes.

## Install optional artwork with credits

**Library → Manage assets → Install included packs** offers 985 original overhead images in 22 groups from 18 sources. Browse by search, collection and type; inspect names and previews before installing. Filters narrow the preview; installation copies the entire chosen group. Progress and retry keep completed images, and **Open in library** selects the installed collection. Inspect author, source and license credits in the installer and [offline notices](https://github.com/Gravewright/gravewright/blob/v0.4.1/THIRD_PARTY_NOTICES.md).

Most artwork is CC0; Warlock's Gauntlet uses CC BY 3.0 and Omnihunter uses CC BY-SA 3.0. The selection includes stone, rock, snow, mossy wood, grass, sand, ice, lava, boats, foliage and overhead stumps. Oblique/isometric images and 2-Minute Tabletop assets are excluded.

**Install module packs** lists compatible packs from active image modules. Import copies validated floor, wall, door and object images into this campaign with their credits. The campaign copies remain available after uninstalling the module. Developers use the public [module contracts](docs:modules), including **mapBuilder.assetPacks** and **importAssetPack**.

## Import a finished image

Choose **Library → Manage assets → Import assets → Import ready-made map**, select an upload or existing campaign image and enter map dimensions in cells and cell size. This creates a background beneath your additions. It does not reconstruct the image's original objects. Changing the background preserves existing coordinates; a dimension change that would exclude objects is refused.

## Edit an object's properties, appearance and behavior

Select the element and right-click it, press **Shift+F10** or use the keyboard's context-menu key. On touch screens, open **Selection → Object options**. The same menu offers **Properties**, **Appearance** and **Behavior**, plus the native editor, **Edit nodes**, torch components or presence filters when that element supports them. **Duplicate**, **Rotate** and **Delete** are also available.

Use Properties for the element's name and supported settings, Appearance for its artwork and visual configuration, and Behavior for its interaction. Enter or leave a name field to apply it; Escape discards that field's pending edit. Names of up to 120 characters keep the element's identity and node connections. Applied property changes save automatically and can be undone. Objects and Empty Objects also offer **Ready-made models**; follow [Smart Objects](wiki:smart-objects) for all 14 models and their editable nodes.

Valid graph edits save automatically too. **Close** or **Escape** waits for pending valid changes; an invalid field stays open for correction. Saving configuration does not operate the mechanism. Use **Generate scene** or **Update scene** explicitly to publish project changes.

## Arrange a group and save reusable objects

Select objects with Shift-click or a selection rectangle, then open **Builder tools** in the header.

1. Enter a **Group name** and choose **Group selection in a layer**. Use Project layers to move, hide, lock or select that group.
2. Under **Align and distribute**, align edges or centers. Select at least three objects for equal-gap distribution. Enter an angle and choose **Rotate selection** to rotate the group together. Locked layers, invalid bounds or overlapping doors leave the selection unchanged.
3. Under **My objects**, enter a **Preset name** and choose **Save selection to My objects**. The model includes its artwork, linked components, activation areas and Smart Object graphs.
4. In this or another project of the same campaign, choose **Place** for the saved model, then click the map. Escape cancels placement. Copies receive new identities and remap internal connections; keep the selection's references self-contained or bound to campaign resources.

Deleting a saved model preserves copies already placed on maps. The library holds up to 128 models, with up to 100 selected objects per model. It belongs to this campaign.

## Paint objects and inspect activation areas

Choose **Objects** in the library and select an uploaded object image or family. In **Builder tools → Object brush**, enable **Paint multiple objects**, then set spacing in cells and the size/rotation variation. Drag on the map to place repeated objects. Each completed stroke is one Undo step, and normal project limits still apply.

Enable **Show all object activation areas** to compare named circular object guides and region rectangles without selecting each one. The overview respects layer visibility and isolation and is omitted from Preview and generated scenes. Configure the actual radius and enter/exit behavior in [Smart Objects](wiki:smart-objects).

## Walk through the draft as a player

Choose **Builder tools → Test as player**. Select a campaign **Test actor** when the behavior depends on a character, adjust **Vision radius (cells)**, then click or use arrow keys to move the test pawn. Check wall collisions and visibility, and choose **Interact** near an object. Crossing its activation area rehearses enter/exit events.

The detached map applies the test results to a separate copy. **Reset test** discards those results; closing preserves the authored draft and the live scene. The server rolls back behavior changes and sends no sounds, messages or camera effects to players. Timers do not advance, and this generic rehearsal does not simulate RPG rules or replace checking a real player's permissions. Generate/update the scene and test an actual player account before activating it for the group.

## Useful controls

**V** selects; **F** returns to floor painting; **E** removes an entire object. Area floor erasing is a separate tool. **Ctrl+Z** undoes, **Ctrl+Shift+Z/Ctrl+Y** redoes, **Space + drag** pans, the wheel zooms and **0** fits the map. **[ / ]** adjusts the brush. With the floor brush active, **Shift + left drag** changes its size without painting; Escape cancels that adjustment.

## Bring tabletop edits back into the project

1. Edit a generated element in the game, then reopen its project, return to the Builder tab or request **Update scene**. Compatible manual changes to names, geometry, artwork, lights, effects and Blueprints are imported at those points.
2. Inspect the imported result. Deleted generated objects disappear from the project; split wall spans remain independently editable. Manually added scene objects stay separate from the editable source.
3. Continue editing and wait for the saved status. Changes to different properties merge with pending local work. Undoing your local edit preserves imported game changes.
4. If both sides changed the same property differently, synchronization stops with your local draft preserved. Choose **Reload saved project** to adopt the server version or **Save a copy** to retain your work as a new project. Unsupported object-type changes or geometry also stop with a diagnostic; do not force an older revision over the scene.
5. Review and choose **Update scene**. It requires current project and scene revisions and remains a GM operation. Synchronizing or saving does not execute behaviors or change the player broadcast.

Creating or updating a scene opens the GM's **Images** layer. Objects remain independent scene images. Updating preserves scene-only tokens, images, lights, effects, drawings and fog, plus the scene's name, folder, visibility, broadcast and environment. Keep map dimensions and cell size unchanged when manual scene content exists. Live door state is preserved; lights, effects and other runtime settings retain their live values when their authored defaults are unchanged. Deliberately changing an authored default applies it on update. Automated **Move/Rotate** actions leave source geometry unchanged, so an update reapplies authored positions and angles.

## Save, recover and respect limits

Autosave records completed edits after a short pause; the header shows waiting, saving or saved. **Ctrl+S** synchronizes immediately. Returning to the game waits for pending saves; a failure keeps the editor open for retry or explicit discard. A lost response retries the same operation rather than creating another write. A revision conflict pauses saving and keeps the draft: use the explicit reload/copy choices above. **Discard changes** removes only unacknowledged work. If the initial project or library load fails, use **Retry**; editing stays blocked so an empty replacement is not created.

In 0.4.1 the defaults are 64 layers, 8,000 combined project objects, 1,024 classified images and a 4,000,000-byte project document. Floors, walls, doors, decorations, lights, particles, shaders and regions all count toward those 8,000 objects. Scene generation has a separate 20,000-native-object budget, including split wall segments and managed surfaces; this is not an extra allowance for effects. Dimensions are 1–400 cells and 16–256 pixels per cell, sharing a 64,000,000-pixel raster budget. The owner can adjust limits in **Settings → Map Builder**; the server enforces the active limits and separate contour/brush budgets. Image uploads allow 25 MB and 40 million decoded pixels. The individual maximums cannot all be used simultaneously. Universal VTT has its own smaller interchange limits.

Wall edits, floor painting, duplication, saved object placement and layer operations use the installation's configured limits; an operation that exceeds them leaves the existing map intact. Capacity, generation, saving and scene operations show translated status and actionable errors.

A browser draft is recovery help, not a backup. **Remove asset** deletes the campaign resource and may affect other maps; Undo cannot restore the deleted file. Players and streamers cannot edit Builder projects; test player interaction separately from GM editing.
`),
    text('Map Builder: do projeto à cena jogável', 'Construa um mapa editável, organize assets e publique mudanças preservando o projeto.', `
## Projeto, prévia e cena

Somente um mestre atual da campanha pode editar projetos. Abra **Cenas → Nova cena → Map Builder**. Entrar preserva a transmissão atual dos jogadores. O projeto guarda o trabalho editável; a geração produz a cena nativa usada na partida.

| Ação | O que altera |
| --- | --- |
| Salvamento automático / Ctrl+S | Projeto editável |
| Prévia | Visão temporária incluindo todas as camadas |
| Gerar cena | Nova cena nativa privada |
| Atualizar cena | A mesma cena nativa vinculada |
| Ativar para jogadores | Visibilidade e transmissão |

## Abra uma cena existente ou mapa Universal VTT

Use **Editar com MapBuilder** no menu da cena para abrir o projeto vinculado à cena atual ou adotar sua geometria nativa compatível. A adoção e **Importar Universal VTT** compartilham o adaptador nativo de cenas. Importar pelo Builder cria cena vinculada e projeto editável; pelo diretório cria apenas a cena, adotável depois. O fundo achatado continua uma imagem: pinceladas e camadas de arte originais não podem ser reconstruídas. Confira os avisos e teste grade, portas e luzes antes de ativar para jogadores. Veja [Universal VTT](wiki:universal-vtt).

## Gere um mapa ou peça ao assistente

Na 0.4.1, **Mapas Procedurais** cria doze tipos de mapas editáveis. Escolha recursos opcionais, entrada externa e cobertura de água antes de aplicar a prévia; siga [Mapas procedurais](wiki:procedural-maps). Com IA configurada, **Menu do Builder → Assistente do mestre** envia o projeto salvo e a seleção atual; veja [Assistente do mestre e ComfyUI](wiki:gm-assistant). Trabalho manual e assistido usam os mesmos objetos e validação nativos.

## Construa a primeira sala

1. Nomeie o projeto no cabeçalho. Defina dimensões, célula e fundo em **☰ → Configurações do mapa**.
2. Escolha **Tiles** para materiais orientados à grade ou **Pintura** para terreno suave. Configure o pincel no painel **Opções**.
3. Importe imagens autorizadas em **Biblioteca → Gerenciar assets → Importar assets**, classificando-as como chão, parede, porta ou objeto. Famílias e coleções organizam materiais reutilizáveis.
4. Pinte o chão, trace paredes e portas e adicione objetos, luzes ou efeitos. Uma porta é um segmento independente; enviar um mapa não detecta suas paredes.
5. Use **Camadas** para selecionar, nomear, bloquear ou ocultar camadas de edição. Use **Seleção** para propriedades do elemento selecionado.
6. Aguarde o estado salvo e confira a **Prévia**. Camadas ocultas do editor continuam na prévia e geração.
7. Escolha **Gerar cena**. Depois reabra por **Projetos salvos** ou **Editar com MapBuilder** na cena vinculada e use **Atualizar cena**.
8. Ative a cena para jogadores quando estiver pronta.

## Desenhe uma sala e ajuste seu conteúdo

Escolha **Sala**, um formato e materiais separados de chão e parede. Arraste para criar retângulo, círculo, oval, triângulo, hexágono ou octógono. O círculo usa a menor dimensão do arraste; as paredes fecham o chão editável. A espessura da parede é ajustável. Escape cancela a prévia; a sala inteira ocupa uma etapa de desfazer. A ferramenta também funciona em Pintura e respeita camadas bloqueadas.

Escolha um objeto e use o controle proporcional de tamanho ou **Shift + arraste** para ajustar os próximos posicionamentos. **Spray de objetos** espalha uma quantidade configurável com espaçamento mínimo, respeitando limites do mapa, encaixe e camadas. Cada passada concluída ocupa uma etapa de desfazer.

## Mantenha biblioteca e controles à mão

No desktop, ajustes ficam à esquerda e a biblioteca à direita. **Opções avançadas** agrupa ajustes menos frequentes; a barra compacta no canvas e campos numéricos ficam sincronizados. Recolha os painéis de opções e biblioteca separadamente. **Somente o mapa (Tab)** esconde os controles; Tab, Escape ou **Voltar ao editor** restaura os painéis anteriores. Em campos, botões, links e modais, Tab mantém a navegação normal pelo teclado.

Use **Favoritos**, **Usados recentemente**, busca e filtro de coleção preservado para localizar imagens. As recentes acompanham posicionamentos concluídos. Escolha miniaturas pequenas, médias ou grandes; passar o ponteiro ou dar foco pelo teclado abre uma prévia maior. Preferências ficam neste navegador, por perfil e campanha. **Gerenciar assets** reúne importação, pacotes incluídos, pacotes de módulos e configurações da biblioteca.

Edite **Tamanho inicial (células)** de uma imagem para próximos pincéis de chão e posicionamentos de objetos. O valor descreve o maior lado do objeto e preserva proporções; não redimensiona objetos existentes. Em branco, mantém as dimensões atuais do pincel. Paredes e portas usam as extremidades desenhadas. Famílias respeitam a coleção atual, e seus membros mantêm proporções e tamanhos iniciais relativos.

## Instale arte opcional com créditos

**Biblioteca → Gerenciar assets → Instalar pacotes incluídos** oferece 985 imagens originais vistas de cima, em 22 grupos de 18 fontes. Navegue por busca, coleção e tipo; confira nomes e prévias antes de instalar. Filtros restringem a prévia; a instalação copia o grupo inteiro. Progresso e nova tentativa preservam imagens concluídas, e **Abrir na biblioteca** seleciona a coleção instalada. Confira autores, fontes e licenças no instalador e nos [avisos offline](https://github.com/Gravewright/gravewright/blob/v0.4.1/THIRD_PARTY_NOTICES.pt-BR.md).

A maioria usa CC0; Warlock's Gauntlet usa CC BY 3.0 e Omnihunter usa CC BY-SA 3.0. A seleção inclui pedra, rocha, neve, madeira com musgo, grama, areia, gelo, lava, barcos, folhagens e tocos vistos de cima. Imagens oblíquas/isométricas e assets do 2-Minute Tabletop não estão incluídos.

**Instalar pacotes de módulos** lista pacotes compatíveis dos módulos de imagens ativos. A importação copia imagens validadas de chão, parede, porta e objetos para a campanha com créditos. Essas cópias continuam disponíveis após desinstalar o módulo. Desenvolvedores usam os [contratos públicos](docs:modules), incluindo **mapBuilder.assetPacks** e **importAssetPack**.

## Importe uma imagem pronta

Escolha **Biblioteca → Gerenciar assets → Importar assets → Importar mapa pronto**, selecione upload ou imagem da campanha e informe dimensões em células e tamanho da célula. Isso cria o fundo sob seus acréscimos. Não reconstrói objetos originais da imagem. Trocar o fundo preserva coordenadas; dimensões que excluiriam objetos são recusadas.

## Edite propriedades, aparência e comportamento

Selecione o elemento e clique com o botão direito, pressione **Shift+F10** ou use a tecla de menu de contexto. Em telas de toque, abra **Seleção → Opções do objeto**. O mesmo menu oferece **Propriedades**, **Aparência** e **Comportamento**, além do editor nativo, **Editar nós**, componentes de tocha ou filtros de presença quando suportados pelo elemento. **Duplicar**, **Girar** e **Excluir** também estão disponíveis.

Use Propriedades para nome e ajustes suportados, Aparência para imagens e configuração visual, e Comportamento para a interação. Pressione Enter ou saia do campo de nome para aplicar; Escape descarta a edição pendente daquele campo. Nomes de até 120 caracteres preservam identidade e conexões dos nós. Alterações aplicadas são salvas automaticamente e podem ser desfeitas. Objetos e Objetos vazios também oferecem **Modelos prontos**; veja os 14 modelos e seus nós editáveis em [Objetos Inteligentes](wiki:smart-objects).

Edições válidas de grafos também são salvas automaticamente. **Fechar** ou **Escape** aguarda alterações válidas pendentes; campos inválidos permanecem abertos para correção. Salvar a configuração não aciona o mecanismo. Use **Gerar cena** ou **Atualizar cena** explicitamente para publicar mudanças do projeto.

## Organize grupos e salve objetos reutilizáveis

Selecione objetos com Shift-clique ou um retângulo de seleção e abra **Ferramentas do Builder** no cabeçalho.

1. Informe um **Nome do grupo** e escolha **Agrupar seleção em uma camada**. Use as camadas do projeto para mover, ocultar, bloquear ou selecionar o grupo.
2. Em **Alinhar e distribuir**, alinhe bordas ou centros. Selecione pelo menos três objetos para distribuir com intervalos iguais. Informe um ângulo e escolha **Girar seleção** para girar o grupo junto. Camadas bloqueadas, limites inválidos ou portas sobrepostas preservam a seleção.
3. Em **Meus objetos**, informe um **Nome do modelo** e escolha **Salvar seleção em Meus objetos**. O modelo inclui imagens, componentes vinculados, áreas de ativação e grafos de Objetos Inteligentes.
4. Neste ou em outro projeto da mesma campanha, escolha **Posicionar** no modelo salvo e clique no mapa. Escape cancela o posicionamento. As cópias recebem novas identidades e refazem suas conexões internas; mantenha referências dentro da seleção ou vinculadas a recursos da campanha.

Excluir um modelo salvo preserva as cópias já colocadas nos mapas. A biblioteca aceita até 128 modelos, com até 100 objetos selecionados por modelo, e pertence a esta campanha.

## Pinte objetos e confira as áreas de ativação

Escolha **Objetos** na biblioteca e selecione uma imagem enviada ou família. Em **Ferramentas do Builder → Pincel de objetos**, habilite **Pintar vários objetos** e ajuste espaçamento em células e variações de tamanho/rotação. Arraste no mapa para colocar objetos repetidos. Cada traço concluído corresponde a uma etapa de Desfazer; os limites normais do projeto continuam valendo.

Habilite **Mostrar todas as áreas de ativação dos objetos** para comparar círculos nomeados e retângulos de regiões sem selecionar cada objeto. A visão geral respeita visibilidade e isolamento de camadas e não aparece na Prévia nem nas cenas geradas. Configure o raio real e o comportamento de entrada/saída em [Objetos Inteligentes](wiki:smart-objects).

## Percorra o rascunho como jogador

Escolha **Ferramentas do Builder → Testar como jogador**. Selecione um **Ator de teste** da campanha quando o comportamento depender de personagem, ajuste o **Raio de visão (células)** e clique ou use as setas para mover o marcador. Confira colisões com paredes e visibilidade e escolha **Interagir** perto de um objeto. Cruzar sua área de ativação ensaia eventos de entrada/saída.

O mapa separado aplica resultados a uma cópia temporária. **Reiniciar teste** descarta os resultados; fechar preserva o rascunho autoral e a cena em uso. O servidor reverte mudanças de comportamento e não envia sons, mensagens nem efeitos de câmera aos jogadores. Temporizadores não avançam, e esse ensaio genérico não simula regras de RPG nem substitui a conferência das permissões de um jogador real. Gere/atualize a cena e teste uma conta real antes de ativá-la para o grupo.

## Controles úteis

**V** seleciona; **F** retorna à pintura de chão; **E** remove um objeto inteiro. A borracha de área do chão é separada. **Ctrl+Z** desfaz, **Ctrl+Shift+Z/Ctrl+Y** refaz, **Espaço + arrastar** move a câmera, a roda ajusta zoom e **0** enquadra o mapa. **[ / ]** ajusta o pincel. Com o pincel de chão ativo, **Shift + arrastar com botão esquerdo** muda seu tamanho sem pintar; Escape cancela o ajuste.

## Traga edições da mesa de volta ao projeto

1. Edite um elemento gerado no jogo e reabra o projeto, volte à aba do Builder ou solicite **Atualizar cena**. Mudanças manuais compatíveis de nomes, geometria, imagens, luzes, efeitos e Blueprints são importadas nesses momentos.
2. Confira o resultado importado. Objetos gerados excluídos desaparecem do projeto; trechos de parede divididos continuam editáveis separadamente. Objetos adicionados manualmente à cena ficam separados do projeto.
3. Continue a edição e aguarde o estado salvo. Mudanças em propriedades diferentes se combinam com trabalho local pendente. Desfazer sua edição local preserva as mudanças importadas do jogo.
4. Se os dois lados alterarem a mesma propriedade de formas diferentes, a sincronização para e preserva seu rascunho local. Escolha **Recarregar projeto salvo** para adotar o servidor ou **Salvar uma cópia** para manter o trabalho num novo projeto. Trocas de tipo de objeto ou geometria não suportada também param com diagnóstico; não force uma revisão antiga sobre a cena.
5. Confira e escolha **Atualizar cena**. A ação exige revisões atuais do projeto e da cena e continua exclusiva do mestre. Sincronizar ou salvar não executa comportamentos nem muda a transmissão dos jogadores.

Criar ou atualizar a cena abre a camada **Imagens** do mestre. Os objetos continuam como imagens independentes. Atualizar preserva tokens, imagens, luzes, efeitos, desenhos e neblina exclusivos da cena, além de nome, pasta, visibilidade, transmissão e ambiente. Mantenha dimensões e tamanho da célula quando houver conteúdo manual na cena. O estado das portas ao vivo é preservado; luzes, efeitos e outros ajustes de execução mantêm seus valores enquanto os padrões autorais não mudarem. Alterar intencionalmente um padrão no projeto o aplica ao atualizar. Ações automatizadas de **Mover/Girar** mantêm a geometria-fonte; atualizar reaplica posições e ângulos autorais.

## Salve, recupere e respeite os limites

O autosave registra edições concluídas após uma pausa curta; o cabeçalho mostra alterações aguardando, salvando ou salvas. **Ctrl+S** sincroniza imediatamente. Voltar ao jogo aguarda salvamentos pendentes; uma falha mantém o editor aberto para tentar novamente ou descartar explicitamente. Perder uma resposta repete a mesma operação sem criar outra escrita. Conflitos de revisão pausam o salvamento e preservam o rascunho: use as opções explícitas de recarregar/copiar acima. **Descartar alterações** remove somente trabalho não confirmado. Se o carregamento inicial do projeto ou biblioteca falhar, use **Tentar novamente**; a edição fica bloqueada para não criar uma substituição vazia.

Na 0.4.1, os padrões são 64 camadas, 8.000 objetos combinados no projeto, 1.024 imagens classificadas e documento de 4.000.000 bytes. Pisos, paredes, portas, decorações, luzes, partículas, shaders e regiões entram juntos nos 8.000 objetos. A geração da cena tem um limite separado de 20.000 objetos nativos, incluindo segmentos de parede e superfícies gerenciadas; não é uma cota extra para efeitos. Dimensões de 1–400 células e células de 16–256 pixels compartilham o limite de 64.000.000 pixels do raster. O proprietário pode ajustar limites em **Configurações → Map Builder**; o servidor aplica os valores ativos e limites separados de contornos/pincel. Uploads aceitam 25 MB e 40 milhões de pixels decodificados. Não é possível usar todos os máximos simultaneamente. Universal VTT mantém limites próprios menores para intercâmbio.

Edição de paredes, pintura de chão, duplicação, objetos salvos e camadas usam os limites da instalação; excedê-los preserva o mapa existente. Capacidade, geração, salvamento e operações de cena mostram estados traduzidos e erros úteis.

O rascunho do navegador ajuda na recuperação, mas não é backup. **Remover asset** exclui o recurso da campanha e pode afetar outros mapas; Desfazer não recupera o arquivo. Jogadores e streamers não podem editar projetos; teste a interação de jogadores separadamente da edição como mestre.
`), ['procedural-maps', 'gm-assistant', 'smart-objects', 'scenes', 'universal-vtt'], ['builder']),

  article('smart-objects', 'builder', [...builderGuide, ...releaseNotes, 'gravewright/maps/blueprint_runtime.py', 'gravewright/maps/builder.py'],
    text('Smart Objects: models, nodes and safe playtests', 'Start with an interactive model, customize its logic and test behavior before applying it to the game.', `
## Start with an event

Doors, objects, levers, torches, Empty Objects and presence regions share a visual blueprint editor. Select a starting event, connect its output to a node and configure explicit actions. An empty authored interaction graph does nothing: no implicit toggle is added.

Doors offer **On interact** and **On destroy**. Objects also support **On area enter/exit**; regions offer area entry/exit and destruction. Named signals provide **On signal**. An event starts execution; it does not compare a state or choose an image by itself. Legacy state-specific interaction/entry/exit graphs and change events are discarded rather than migrated; recreate their behavior with current events and logic nodes.

## Choose artwork that fits a door

Door images are fitted into a thin segment and rotated with it. Use overhead artwork whose ratio follows opening length divided by thickness: a one-cell opening at 0.2-cell thickness needs approximately 5:1 art. A frontal door portrait will look flattened. The manual asset editor and selected-door **Appearance** show a fitted preview; inspect it before applying. Changing the image does not change the opening or its collision. This is the same contract used by the [MCP assistant](wiki:gm-assistant).

## Turn uploaded artwork into a Smart Object

Import your image through the library, classify it as an **Object** and place it on the map. With **Selection** or **Objects** active, double-click it with the left mouse button to open its Blueprint. You can also choose **Edit nodes** in its context menu or **Smart object** in its Behavior properties. Existing artwork, geometry and any authored behavior are preserved. Build your own graph there, or use the ready-made catalog when it suits the mechanism.

## Activate effects when a token crosses an area

1. Select the object and open **Selection**.
2. Enable **Circular activation area** and set **Activation radius (cells)**. The circle is centered on the object and moves with it; its radius is independent of the image dimensions.
3. Open the Blueprint and connect **On area enter** or **On area exit** to the intended light, sound, message or other supported action. Area events need no direct click on the artwork.
4. Test a token entering, leaving and crossing the whole area. A path across the entire circle can produce both events. Use conditions if the effect should run only for the first arrival, last departure or a matching token.

The area guide is for the GM in the editor. **Builder tools → Show all object activation areas** compares several guides without selecting each object. An area defines where events may trigger; its graph defines what those events do. An empty graph performs no effect.

## Choose one of the 14 ready-made models

Select an Object or Empty Object and open **Object options → Ready-made models**, choose a model in **Behavior**, or open **Object catalog** in the node editor. These entry points share the same editable catalog.

| Model | Starting behavior |
| --- | --- |
| Interactive switch | Toggle the object and optionally a linked door |
| Chest | Open/close and show a message on its first opening |
| Secret passage | Toggle a required linked door |
| Readable book | Open an authorized journal handout for chosen recipients |
| Altar | Show a message with a five-second cooldown |
| Warning trap | Warn on token entry while armed; interact to arm/disarm |
| Bell | Notify chosen recipients with a short cooldown |
| Pressure plate | Open a linked door on entry; close when the last token leaves |
| Dice challenge | Ask selected recipients to roll explicitly |
| Quest giver | Set a bound quest active and open its journal entry |
| Quest completion | Set a bound quest completed and open its journal entry |
| Entrance sign | Show a message on first entry; interact to read it again |
| Timed switch | Activate, optionally open a door, then reset after a delay |
| Door button | Open a linked door when pressed |

Search the catalog, choose the model and supply its required door, journal/quest, recipients, message, expression or delay. **Add a sound when activated** enables a campaign sound and volume; **Use an active image** enables another Object image for the active state. Leaving either unchecked adds no corresponding override. The inactive state keeps the original image, and Empty Objects remain image-free.

Choose **Apply**, inspect the generated nodes and customize them as needed. Applying preserves the object's identity and geometry as one Undo step; closing the catalog without applying leaves it unchanged. Replacing existing authored nodes requires confirmation. The warning trap reports a warning: damage, RPG checks, item consumption and system-specific rewards belong to the RPG system package, not these generic models.

## Build a door toggle

1. Select **On interact** and connect **Check state**, configured to compare **Closed**.
2. Connect **True → Change state: Opened**.
3. Connect **False → Change state: Closed**.
4. Add **Control light**, **Play sound** or **Change image** after the appropriate action when desired.
5. Bind another target using a typed **Element reference**, **Light reference** or compatible group. Without a target connection, element actions normally address the edited element.
6. Simulate both initial states, then run a server playtest before updating the scene.

Value nodes supply typed data; they do not execute a chain by themselves. **Compare state/value**, **All conditions** and **Any condition** can feed the Boolean **Test** input of a decision. **Sequence** runs its branches in order; **Choose path** selects a typed case; **Random** selects a weighted branch.

## Change a native shader from a behavior

First add the shader to the map, either independently or as a torch component. Open the controlling object's Blueprint and choose **Add node → Control shader**. Select the shader from this map, choose a property and enter the intended value. Connect the interaction, area event, signal or preceding action to the node's execution input. Chain separate nodes when changing multiple properties.

Supported properties are enabled state, color, intensity, opacity, speed, scale, radius, rotation, light response and light emission. For example, connect **On area enter → Control shader**, choose **Opacity** and set **0.35**. Use a separate exit action if leaving should restore the prior appearance. A connected **Value** input must match the property: Boolean for enabled state, Text for a six-digit hex color, Number for numeric properties. A typed variable can supply that value; the server applies the native property's limits.

Torch visibility and flame state still gate the component shader. Changing its parameters while the torch is off does not ignite it; its enabled setting is retained for when the flame is visible. Rehearsal reports the shader changes without saving them. Updating a scene preserves live values for Builder parameters you left unchanged; an explicit edit to a Builder parameter applies that authored value. See the [node reference](docs:map-builder) for bounds and target behavior.

## Remember a puzzle with variables and signals

Use **Get variable/Set variable** with a case-sensitive name, scope **This element** or **Scene**, and type Boolean, Number or Text. For example, set scene Boolean **PuzzleSolved** to True, then emit the named signal **PuzzleSolved**. A receiving **On signal** graph reads that variable and opens its passage.

Each event reads an initial state/variable snapshot. A later read inside that same event still sees the initial value; the next queued receiving event sees the assignment. A signal alone does not open a door, carries no custom payload and remains inside the scene. Configure the receiver's action explicitly. GM **Automation → Variables** inspects memory; resetting a variable removes that entry without running a graph.

Area events run for eligible token crossings. A token crossing the entire area can cause entry and exit in one accepted move. Use event context and conditions when you want only the first arrival or last departure to matter. **Interact with object** explicitly runs a target's interaction behavior; **Change state** alone does not run another graph or its image/sound actions.

## Request a roll or advance a quest

For **Request dice roll**, choose the native expression, optional label, recipients and result visibility. The server checks membership and scene access before delivering each request. The recipient must press **Roll**; streamers cannot receive an actionable prompt. Retrying or opening another tab reuses the recipient's logical roll. The graph continues without waiting for a result. See [Chat and dice](wiki:chat-dice) for native notation.

For **Open journal**, bind a campaign journal, quest or board and choose recipients who already have access. Opening it does not grant permission to read it. **Set quest status** binds one fixed campaign quest and desired status authored by the GM. A player can trigger that configured change through the object without gaining general journal editing rights. Check the quest's own visibility and permissions separately; see [Journals and quests](wiki:journals).

## Connect clocks, clues and mind maps

The **Control clock** and **Control clue** nodes bind a fixed campaign resource and action, respecting campaign/current-scene scope. A GM authors the effect; a player interaction delegates only that configured progress action, without general configuration rights. Unfinished clues and GM notes stay protected.

**Open mind map** opens a selected map, optionally focused on a topic, for the triggering user, players or selected recipients. Each recipient must already have access. **Control mind-map topic** completes, resets or toggles a bound topic through the native service. All four bindings require an active campaign GM; server rehearsal rolls back effects, receipts and notifications. Simulation describes the action, and delayed work checks targets again when it runs. See [clocks](wiki:clocks), [clues](wiki:clues) and [mind maps](wiki:mindmaps).

## Use time deliberately

**Delay** persists a continuation; **Timer** is a named one-shot countdown whose expiry runs the matching named signal. They survive closed browsers/server restarts, and pausing scene automation keeps pending jobs waiting. GM **Automation → Waiting** shows the queue. Behavior changes, removed targets or lost access can cancel pending work. Exports, campaign snapshots and copies omit these jobs; a full database backup includes them.

## Simulate, playtest and publish

**Simulate** is a local graph preview. **Test behavior** runs the server engine against the unsaved Builder document or a live element, showing predicted state, variable and cross-element changes. Choose an optional test actor/token for token-dependent actions. Tests use GM permissions, so also test a real player separately.

Tests roll everything back and deliver no live sounds, messages, handouts, roll prompts or camera changes. Quest changes and roll requests appear in the report without saving quest state or opening recipient windows. Delay stops at the wait; Timer scheduling is listed without advancing time or firing receivers. Verify actual timing in a controlled live scene. After successful editing, wait for autosave and choose **Generate scene/Update scene**; returning to the table alone does not apply project graphs.

## Limits and troubleshooting

Each event graph allows 32 nodes and 64 connections; a door's graphs allow 128 nodes combined. A scope stores up to 64 variables. Delay/Timer share 64 pending jobs per scene and 256 per campaign. Cycles, invalid typed connections and oversized chains are rejected.

If nothing happens, check the starting event, connected actions, targets, pause state and **Automation log**. A player-triggered chain cannot lock/unlock by default; the GM must explicitly allow player locking/unlocking on that state action. A missing target can be skipped with a diagnostic. Teleport is within the same scene; these tools do not promise cross-scene or group transport.
`),
    text('Objetos Inteligentes: modelos, nós e playtest', 'Comece com um modelo interativo, personalize sua lógica e teste o comportamento antes de aplicá-lo ao jogo.', `
## Comece por um evento

Portas, objetos, alavancas, tochas, Objetos vazios e regiões de presença compartilham o editor visual de blueprint. Escolha um evento inicial, conecte sua saída e configure ações explícitas. Um grafo autoral de interação vazio não faz nada: não existe alternância implícita.

Portas oferecem **Ao interagir** e **Ao destruir**. Objetos também têm **Ao entrar/sair da área**; regiões oferecem entrada/saída e destruição. Sinais nomeados fornecem **Ao receber sinal**. O evento inicia execução; não compara estado nem escolhe imagem sozinho. Grafos antigos de interação/entrada/saída por estado e eventos de mudança são descartados, sem migração das ações; recrie o comportamento com eventos e lógica atuais.

## Escolha uma imagem adequada à porta

A imagem da porta é ajustada a um segmento fino e gira junto com ele. Use arte vista de cima com proporção comprimento da abertura dividido pela espessura: uma abertura de uma célula com espessura de 0,2 célula pede aproximadamente 5:1. Uma porta desenhada de frente fica achatada. O editor manual de assets e **Aparência** da porta selecionada mostram uma prévia ajustada; confira antes de aplicar. Trocar a imagem não altera abertura nem colisão. O [assistente MCP](wiki:gm-assistant) usa o mesmo contrato.

## Transforme uma imagem enviada em Objeto Inteligente

Importe a imagem pela biblioteca, classifique-a como **Objeto** e coloque-a no mapa. Com **Seleção** ou **Objetos** ativo, dê dois cliques com o botão esquerdo para abrir o Blueprint. Também é possível escolher **Editar nós** no menu de contexto ou **Objeto inteligente** nas propriedades de Comportamento. A imagem, a geometria e os comportamentos autorais existentes são preservados. Monte seu próprio grafo ou use o catálogo de modelos prontos quando ele servir ao mecanismo.

## Ative efeitos quando um token cruzar uma área

1. Selecione o objeto e abra **Seleção**.
2. Habilite **Área de ativação circular** e ajuste o **Raio de ativação (células)**. O círculo fica centrado no objeto e o acompanha; seu raio é independente das dimensões da imagem.
3. Abra o Blueprint e conecte **Ao entrar na área** ou **Ao sair da área** à ação pretendida de luz, som, mensagem ou outro efeito suportado. Esses eventos não exigem clique direto na imagem.
4. Teste a entrada, a saída e a travessia completa com um token. Um trajeto que cruza todo o círculo pode produzir os dois eventos. Use condições quando o efeito deva ocorrer somente na primeira chegada, última saída ou para um token correspondente.

O guia da área é exclusivo do mestre no editor. **Ferramentas do Builder → Mostrar todas as áreas de ativação dos objetos** compara vários guias sem selecionar cada objeto. A área define onde eventos podem ocorrer; o grafo define suas ações. Um grafo vazio não produz efeito.

## Escolha um dos 14 modelos prontos

Selecione um Objeto ou Objeto vazio e abra **Opções do objeto → Modelos prontos**, escolha um modelo em **Comportamento** ou abra **Catálogo de objetos** no editor de nós. Essas entradas compartilham o mesmo catálogo editável.

| Modelo | Comportamento inicial |
| --- | --- |
| Interruptor | Alterna o objeto e, opcionalmente, uma porta vinculada |
| Baú | Abre/fecha e mostra mensagem na primeira abertura |
| Passagem secreta | Alterna uma porta vinculada obrigatória |
| Livro interativo | Abre um diário autorizado para destinatários escolhidos |
| Altar | Mostra mensagem com intervalo de cinco segundos |
| Armadilha de aviso | Avisa na entrada de token enquanto armada; interação arma/desarma |
| Sino | Notifica destinatários escolhidos com intervalo curto |
| Placa de pressão | Abre uma porta na entrada; fecha quando o último token sai |
| Desafio de dados | Solicita rolagem explícita aos destinatários escolhidos |
| Contratante | Ativa uma missão vinculada e abre seu diário |
| Conclusão de missão | Conclui uma missão vinculada e abre seu diário |
| Placa de entrada | Mostra mensagem na primeira entrada; interação permite reler |
| Interruptor temporizado | Ativa, opcionalmente abre porta e reverte após uma espera |
| Botão de porta | Abre uma porta vinculada quando pressionado |

Busque no catálogo, escolha o modelo e informe porta, diário/missão, destinatários, mensagem, expressão ou espera exigidos. **Adicionar som ao ativar** habilita um som da campanha e volume; **Usar imagem ao ativar** habilita outra imagem de Objeto para o estado ativo. Deixar uma opção desmarcada não acrescenta aquela substituição. O estado inativo mantém a imagem original, e Objetos vazios continuam sem imagem.

Escolha **Aplicar**, confira os nós gerados e personalize-os quando necessário. Aplicar preserva identidade e geometria do objeto como uma etapa de Desfazer; fechar o catálogo sem aplicar mantém o objeto intacto. Substituir nós autorais existentes exige confirmação. A armadilha apenas emite um aviso: dano, testes de RPG, consumo de itens e recompensas específicas pertencem ao pacote do sistema de RPG, fora desses modelos genéricos.

## Monte uma porta que alterna

1. Selecione **Ao interagir** e conecte **Verificar estado**, comparando com **Fechada**.
2. Ligue **Verdadeiro → Mudar estado: Aberta**.
3. Ligue **Falso → Mudar estado: Fechada**.
4. Acrescente **Controlar luz**, **Tocar som** ou **Trocar imagem** depois da ação apropriada quando desejar.
5. Para outro alvo, conecte **Referência de elemento**, **Referência de luz** ou grupo de tipo compatível. Sem conexão de alvo, ações de elemento normalmente usam o elemento editado.
6. Simule os dois estados iniciais e faça um ensaio pelo servidor antes de atualizar a cena.

Nós de valor fornecem dados tipados; não executam sozinhos uma sequência. **Comparar estado/valor**, **Todas as condições** e **Qualquer condição** podem alimentar a entrada booleana **Teste** da decisão. **Sequência** executa ramos em ordem; **Escolher caminho** seleciona um caso tipado; **Aleatório** escolhe um ramo com peso.

## Altere um shader nativo por um comportamento

Primeiro adicione o shader ao mapa, independente ou como componente de uma tocha. Abra o Blueprint do objeto controlador e escolha **Adicionar nó → Controlar shader**. Selecione o shader deste mapa, escolha uma propriedade e informe o valor desejado. Conecte a interação, evento de área, sinal ou ação anterior à entrada de execução do nó. Encadeie nós separados para alterar várias propriedades.

As propriedades suportadas são ativação, cor, intensidade, opacidade, velocidade, escala, raio, rotação, resposta e emissão de luz. Por exemplo, conecte **Ao entrar na área → Controlar shader**, escolha **Opacidade** e informe **0.35**. Use uma ação de saída separada se sair precisar restaurar a aparência. Uma entrada **Valor** conectada precisa ter o tipo da propriedade: Booleano para ativação, Texto para uma cor hexadecimal de seis dígitos e Número para propriedades numéricas. Uma variável tipada pode fornecer o valor; o servidor aplica os limites da propriedade nativa.

A visibilidade e a chama da tocha continuam controlando a exibição do shader componente. Alterar parâmetros com a tocha apagada não a acende; a configuração de ativação fica guardada para quando a chama estiver visível. O ensaio mostra as mudanças do shader sem salvá-las. Atualizar a cena preserva valores ao vivo de parâmetros que você não alterou no Builder; uma edição explícita aplica o valor autoral. Veja a [referência de nós](docs:map-builder) para limites e comportamento dos alvos.

## Memorize um enigma com variáveis e sinais

Use **Ler variável/Definir variável** com nome sensível a maiúsculas, escopo **Este elemento** ou **Cena** e tipo Booleano, Número ou Texto. Por exemplo, defina o booleano de cena **PuzzleSolved** como Verdadeiro e emita o sinal **PuzzleSolved**. Um grafo **Ao receber sinal** lê a variável e abre a passagem.

Cada evento lê um retrato inicial de estado/variáveis. Uma leitura posterior no mesmo evento ainda vê o valor inicial; o próximo evento receptor enfileirado vê a atribuição. O sinal sozinho não abre portas, não carrega payload personalizado e permanece na cena. Configure explicitamente a ação receptora. **Automação → Variáveis** permite ao mestre conferir a memória; redefinir remove a entrada sem executar um grafo.

Eventos de área respondem à travessia de tokens elegíveis. Atravessar toda a área pode causar entrada e saída no mesmo movimento aceito. Use contexto do evento e condições para responder somente à primeira chegada ou última saída. **Interagir com objeto** executa explicitamente o comportamento do alvo; **Mudar estado** sozinho não executa outro grafo nem suas ações de imagem/som.

## Solicite uma rolagem ou avance uma missão

Em **Solicitar rolagem de dados**, escolha expressão nativa, rótulo opcional, destinatários e visibilidade do resultado. O servidor confere vínculo e acesso à cena antes de entregar cada solicitação. O destinatário precisa pressionar **Rolar**; streamers não recebem janela acionável. Retentativas ou outra aba reutilizam a rolagem lógica daquele destinatário. O grafo continua sem aguardar resultado. Veja a notação nativa em [Chat e dados](wiki:chat-dice).

Em **Abrir diário**, vincule um diário, missão ou quadro da campanha e escolha destinatários que já tenham acesso. Abrir não concede permissão de leitura. **Alterar status da missão** vincula uma missão fixa da campanha e o estado desejado, configurados pelo mestre. O jogador pode acionar essa mudança pelo objeto sem receber edição geral de diários. Confira separadamente visibilidade e permissões da missão; veja [Diários e missões](wiki:journals).

## Conecte relógios, pistas e mapas mentais

**Controlar relógio** e **Controlar pista** vinculam um recurso e uma ação fixos da campanha, respeitando o escopo de campanha/cena atual. O mestre prepara o efeito; a interação do jogador delega somente aquela ação de progresso, sem configuração geral. Pistas incompletas e notas do mestre continuam protegidas.

**Abrir mapa mental** abre o mapa escolhido, opcionalmente focado num tópico, para usuário que interagiu, jogadores ou destinatários selecionados. Cada destinatário precisa ter acesso. **Controlar tópico do mapa mental** conclui, reinicia ou alterna a conclusão do tópico vinculado pelo serviço nativo. Os quatro vínculos exigem um mestre ativo na campanha; o ensaio reverte efeitos, recibos e notificações. A simulação descreve a ação e trabalhos adiados conferem os alvos novamente ao executar. Veja [relógios](wiki:clocks), [pistas](wiki:clues) e [mapas mentais](wiki:mindmaps).

## Use o tempo intencionalmente

**Delay** persiste uma continuação; **Temporizador** conta uma vez e executa o sinal nomeado correspondente ao vencer. Ambos sobrevivem a navegador fechado/reinício do servidor, e pausar a automação mantém trabalhos pendentes. **Automação → Aguardando** mostra a fila. Mudanças de comportamento, alvos removidos ou perda de acesso podem cancelar trabalhos. Exportações, snapshots e cópias de campanha os omitem; backup completo do banco os inclui.

## Simule, teste e publique

**Simular** oferece prévia local do grafo. **Testar comportamento** usa o motor do servidor sobre o documento não salvo ou elemento ao vivo, mostrando mudanças previstas de estado, variáveis e outros elementos. Escolha ator/token de teste para ações que dependem dele. O ensaio usa permissões do mestre; teste também um jogador real separadamente.

Os testes revertem tudo e não entregam sons, mensagens, materiais, solicitações de rolagem ou movimentos de câmera ao vivo. Mudanças de missão e solicitações aparecem no relatório sem salvar o estado da missão nem abrir janelas dos destinatários. Delay para na espera; o temporizador mostra agendamento sem avançar o tempo nem executar receptores. Confira tempos reais numa cena controlada. Depois da edição, aguarde autosave e use **Gerar cena/Atualizar cena**; voltar à mesa não aplica os grafos sozinho.

## Limites e solução de problemas

Cada grafo aceita 32 nós e 64 conexões; os grafos de uma porta somam até 128 nós. Um escopo guarda até 64 variáveis. Delay/Temporizador compartilham 64 trabalhos pendentes por cena e 256 por campanha. Ciclos, conexões tipadas inválidas e cadeias excessivas são recusados.

Se nada acontecer, confira evento inicial, ações conectadas, alvos, pausa e **Registro de automação**. Uma cadeia iniciada por jogador não tranca/destranca por padrão; o mestre precisa permitir isso explicitamente naquela ação de estado. Alvo ausente pode ser ignorado com diagnóstico. Teleporte ocorre na mesma cena; as ferramentas não prometem transporte entre cenas ou em grupo.
`), ['map-builder', 'tokens', 'audio', 'chat-dice', 'journals'], ['builder']),

  article('universal-vtt', 'builder', ['docs/en/universal-vtt.md', 'docs/pt-BR/universal-vtt.md', 'gravewright/maps/universal_vtt.py'],
    text('Import and export Universal VTT', 'Bring in a prepared map or transfer a native scene while understanding the format limits.', `
## Choose the right interchange

Universal VTT imports **.uvtt**, **.dd2vtt** and **.df2vtt** files with supported image, grid, walls, doors and lights. Only a campaign GM may import/export. Imported scenes start GM-only and preserve the existing player broadcast.

Choose **Import Universal VTT** inside Builder to create a linked native scene and editable project. The editor saves the current draft first and opens the imported project separately. Choose **Scenes → New scene → Import Universal VTT** when you only need a native scene; later use **Edit with MapBuilder** to adopt it. Compatible geometry and lights remain editable, while the flattened artwork stays one background image.

For a PNG/JPEG/WebP/TIFF image you want to decorate in the Builder, use **Import ready-made map** instead. An image cannot reconstruct original walls or layers.

## Import a scene

1. Choose **Scenes → New scene → Import Universal VTT**, starting inside the destination folder when appropriate.
2. Select the file and check the scene name, which must be 1–120 characters.
3. Choose **Import scene** and wait. Grid and lighting come from the file; this modal has no separate configuration for them.
4. Read the warnings after creation, then close the modal.
5. Inspect grid alignment, wall openings, door states and lighting before activating for players.

Portals become doors. Baked-in lighting may cause imported lights to start disabled. Ambient color, shadows and unsupported light features are approximated; inspect warnings rather than assuming an exact match.

## Recover an uncertain import

Validation errors create no partial scene. If the connection fails, keep the modal open with the same file/name and choose **Import scene** again: it reuses the operation identity. Changing fields or reopening starts another operation. If you already closed/refreshed, check **Scenes** before importing again to avoid a duplicate.

## Export the applied scene

First generate/update a Builder scene if your latest changes are still in its project. Right-click the native scene, choose **Export Universal VTT**, then **Prepare export**, inspect warnings and **Download Universal VTT**. The prepared download is a snapshot of that moment; reopen and prepare again after scene changes.

The background and supported visible images/surfaces are flattened into PNG. Walls, doors and enabled lights retain supported interchange data. Tokens, blueprints, variables, jobs, audio, cards, journals, particles, shaders and campaign state are not transferred. GM-only images are omitted, but secret-door geometry may remain; inspect before sharing.

## Limits

Import accepts numeric format **0.2** or **0.3**; export writes **0.2**. These interchange versions are separate from the app version. The JSON limit is 64 MiB; embedded compressed image limit is 48 MiB; raster area is at most 16,777,216 pixels or a smaller host limit. Geometry allows 5,000 native objects and 20,000 line-of-sight vertices. Import accepts embedded single-frame PNG/WebP rather than remote image URLs. Excessive geometry or missing export tiles fails the operation instead of producing a partial download. Keep the original project and a proper installation backup.
`),
    text('Importar e exportar Universal VTT', 'Traga um mapa pronto ou transfira uma cena nativa conhecendo os limites do formato.', `
## Escolha o intercâmbio adequado

Universal VTT importa **.uvtt**, **.dd2vtt** e **.df2vtt** com imagem, grade, paredes, portas e luzes suportadas. Somente mestres podem importar/exportar. A cena começa exclusiva do mestre e preserva a transmissão atual.

Escolha **Importar Universal VTT** dentro do Builder para criar uma cena nativa vinculada e um projeto editável. O editor salva o rascunho atual antes e abre o projeto importado separadamente. Escolha **Cenas → Nova cena → Importar Universal VTT** quando precisar apenas da cena nativa; depois use **Editar com MapBuilder** para adotá-la. A geometria e as luzes compatíveis continuam editáveis, e a arte achatada permanece como uma imagem de fundo.

Para uma imagem PNG/JPEG/WebP/TIFF que receberá elementos no Builder, use **Importar mapa pronto**. Uma imagem não reconstrói paredes nem camadas originais.

## Importe uma cena

1. Escolha **Cenas → Nova cena → Importar Universal VTT**, iniciando dentro da pasta de destino quando adequado.
2. Selecione o arquivo e confira o nome, que deve ter de 1 a 120 caracteres.
3. Escolha **Importar cena** e aguarde. Grade e iluminação vêm do arquivo; a janela não as configura separadamente.
4. Leia os avisos depois da criação e feche a janela.
5. Confira alinhamento da grade, aberturas, portas e iluminação antes de ativar para jogadores.

Portais viram portas. Iluminação incorporada pode deixar luzes importadas desativadas. Cor ambiente, sombras e recursos sem equivalente são aproximados; confira os avisos em vez de presumir correspondência exata.

## Recupere uma importação incerta

Erros de validação não deixam cena parcial. Se a conexão falhar, mantenha a janela aberta com os mesmos arquivo/nome e escolha **Importar cena** novamente: a operação reutiliza sua identidade. Alterar campos ou reabrir inicia outra operação. Se já fechou/atualizou, confira **Cenas** antes de importar novamente e criar duplicata.

## Exporte a cena aplicada

Primeiro gere/atualize a cena do Builder se suas mudanças ainda estiverem só no projeto. Clique com botão direito na cena nativa, escolha **Exportar Universal VTT**, depois **Preparar exportação**, confira avisos e **Baixar Universal VTT**. O download é uma cópia daquele momento; reabra e prepare novamente depois de mudanças.

Fundo e imagens/superfícies visíveis suportadas são achatados num PNG. Paredes, portas e luzes ativadas mantêm dados de intercâmbio suportados. Tokens, blueprints, variáveis, trabalhos, áudio, cartas, diários, partículas, shaders e estado da campanha não são transferidos. Imagens do mestre são omitidas, mas a geometria de portas secretas pode permanecer; confira antes de compartilhar.

## Limites

A importação aceita formato numérico **0.2** ou **0.3**; a exportação escreve **0.2**. Essas versões de intercâmbio são separadas da versão do aplicativo. O limite de JSON é 64 MiB; a imagem comprimida incorporada aceita 48 MiB; o raster tem até 16.777.216 pixels ou teto menor do host. A geometria aceita 5.000 objetos nativos e 20.000 vértices de visão. São aceitos PNG/WebP incorporados de quadro único, em vez de URLs remotas. Geometria excessiva ou tiles ausentes na exportação impedem a operação, sem gerar download parcial. Preserve projeto original e backup da instalação.
`), ['scenes', 'map-builder', 'backups-updates']),

  article('backups-updates', 'hosting', ['docs/en/deployment.md', 'docs/pt-BR/deployment.md', ...userGuide, ...releaseNotes, 'gravewright/administration/archives.py'],
    text('Backups, recovery and updates', 'Protect the installation, distinguish portable exports from backups and apply releases deliberately.', `
## Choose the right protection

| Option | Purpose | Important boundary |
| --- | --- | --- |
| Campaign export/import | Transfer portable content | May omit private history and adjust ownership |
| Campaign snapshot | Campaign recovery point | Not the entire host or module installation state |
| Full installation backup | Recover data, private media and configuration together | Requires a consistent database/file set |
| Universal VTT export | Exchange a map scene | Omits most game and automation state |

Availability depends on permissions and host options. Before restoring campaign content, preserve the current state and read the consequences shown by the interface.

In 0.3.2, selected campaign exports/copies include clocks, clues, mind maps, preparation, journal history and reusable PDF mappings. Typed references remap included targets while omitted ones stay inert; local page/chapter/topic IDs and authored text stay exact. Portable copies clear source member/editor grants rather than granting new access. Snapshots are for recovery within the same campaign. See [upgrade and recovery](docs:upgrading) for the complete pending migrations for your source version; 0.4.0 adds assistant records and table language-package activation, and 0.4.1 adds **0016_mapasset_builder_metadata** to preserve image roles, collections, families and credits.

## Make a full backup

1. Arrange a maintenance window and stop writes, including ASGI/Runner and maintenance processes.
2. Copy the configured SQLite database with associated journal/WAL files when present, private media and installed package files, optional compendiums and required configuration/trust keys.
3. Preserve **.env** privately and record the matching code version and lock file. Include recovery/updates state when preserving an installation for rollback.
4. Restore into a separate writable folder first, with paths pointing to the copy.
5. Verify login, a campaign, representative uploads and required modules before directing players there.

The default database is **data/gravewright.sqlite3**, not a root **db.sqlite3**. A database without its matching media is incomplete. Never publish backups or secrets with site/application source.

## Apply an update

The owner can open the library notification bell and choose **View update**, or go to **Administration → Updates**. Review installed/available versions and release notes, create a backup, then choose the install action when ready. Keep the graphical launcher open while download, verification, dependency preparation, backup, migration and restart complete. Table connections are interrupted during the change; the page reloads after the expected version is confirmed.

The bell is informational; it does not automatically authorize an installation. Installed release notes remain available offline. Direct ASGI deployments require their operator's update procedure rather than assuming the local Runner workflow applies.

The graphical launcher’s **Updates** button opens the same owner-only screen while the VTT is running. Source updates preserve the graphical binaries; replacing the launcher itself requires the complete platform package with the application closed. In 0.4.0, preserve **data/configuration.json** and the Runner’s legacy-settings backup as well as **.env**.

## Manual replacement and recovery

The first upgrade from a terminal-based installation, including 0.4.0, requires the complete native package. Its old updater cannot prepare a GUI-only payload. Back up the full installation before migrating.

Stop the VTT and close the launcher. Preserve **.env**, configured data/media, local extensions and recovery state, replace application files with the verified complete native package and open its graphical launcher to prepare the installation. Updates to a reissued ZIP with the same version need manual installation because the updater compares versions.

If recovery fails, keep transaction and backup directories and inspect diagnostics. Do not delete them or restore old code over a newer migrated database. Restore matching code, database and media together.

Pending Blueprint Delay/Timer jobs are excluded from exports, snapshots and copies but included in a full database backup. A restored database may resume expired work at startup. When inspecting a recovery copy, the operator can disable its automation worker until they intentionally resume it.

## See what an update breaks

From 0.4.6 on, **Administration → Updates** lists the modules that stop working, the ones that may stop and what changes, with the tables where each module is active. The launcher shows the same list with the VTT running or stopped. When something stops working, installing asks for confirmation.
`),
    text('Backups, recuperação e atualizações', 'Proteja a instalação, diferencie exportação de backup e aplique releases intencionalmente.', `
## Escolha a proteção adequada

| Opção | Finalidade | Limite importante |
| --- | --- | --- |
| Exportar/importar campanha | Transferir conteúdo portátil | Pode omitir histórico privado e ajustar propriedade |
| Snapshot de campanha | Ponto de recuperação | Não inclui todo host ou estado de instalação de módulos |
| Backup completo | Recuperar dados, mídia privada e configuração juntos | Exige conjunto consistente de banco/arquivos |
| Exportar Universal VTT | Intercâmbio de cena de mapa | Omite grande parte do jogo e automação |

A disponibilidade depende de permissões e opções da instalação. Antes de restaurar conteúdo, preserve o estado atual e leia as consequências exibidas na interface.

Na 0.3.2, exportações/cópias selecionadas incluem relógios, pistas, mapas mentais, preparação, histórico de diários e modelos PDF reutilizáveis. Referências tipadas remapeiam destinos incluídos e deixam omitidos inertes; IDs locais de página/capítulo/tópico e texto autoral permanecem exatos. Cópias portáteis limpam concessões de membros/editores da origem, sem conceder acesso novo. Snapshots recuperam a mesma campanha. Confira todas as migrações pendentes para sua versão de origem em [atualização e recuperação](docs:upgrading); a 0.4.0 acrescenta registros do assistente e ativação de pacotes de idioma por mesa, e a 0.4.1 adiciona **0016_mapasset_builder_metadata** para preservar tipos, coleções, famílias e créditos das imagens.

## Faça um backup completo

1. Combine uma manutenção e interrompa escritas, incluindo processos ASGI/Runner e manutenção.
2. Copie banco SQLite configurado e arquivos journal/WAL quando presentes, mídias privadas e pacotes instalados, compêndios opcionais e configurações/chaves de confiança necessárias.
3. Preserve **.env** em particular e registre versão do código e lock file correspondentes. Inclua estado de recuperação/atualizações ao preservar a instalação para rollback.
4. Restaure primeiro numa pasta gravável separada, ajustando caminhos para a cópia.
5. Verifique login, uma campanha, uploads representativos e módulos antes de direcionar jogadores.

O banco padrão é **data/gravewright.sqlite3**, não **db.sqlite3** na raiz. Um banco sem suas mídias correspondentes é incompleto. Nunca publique backups ou segredos junto do código do site/aplicativo.

## Aplique uma atualização

O proprietário pode abrir o sino da biblioteca e escolher **Ver atualização**, ou entrar em **Administração → Atualizações**. Confira versões e notas, faça backup e escolha instalar quando estiver pronto. Mantenha o launcher gráfico aberto durante download, verificação, dependências, backup, migrações e reinício. Conexões da mesa são interrompidas; a página recarrega depois de confirmar a versão esperada.

O sino informa; não autoriza instalação automaticamente. Notas da versão instalada continuam disponíveis offline. Hospedagem ASGI direta exige o procedimento do operador, sem presumir o mesmo fluxo do Runner local.

O botão **Atualizações** do launcher gráfico abre a mesma tela do proprietário enquanto o VTT está ativo. Atualizações do código-fonte preservam os binários gráficos; trocar o próprio launcher exige o pacote completo da plataforma com a aplicação fechada. Na 0.4.0, preserve também **data/configuration.json** e o backup de configurações antigas feito pelo Runner, além do **.env**.

## Substituição manual e recuperação

A primeira atualização de uma instalação por terminal, incluindo a 0.4.0, exige o pacote nativo completo. O atualizador antigo não prepara o payload exclusivo da interface gráfica. Faça backup da instalação completa antes de migrar.

Pare o VTT e feche o launcher. Preserve **.env**, dados/mídias configurados, extensões locais e estado de recuperação, substitua arquivos da aplicação pelo pacote nativo completo verificado e abra seu launcher gráfico para preparar a instalação. ZIP reemitido com a mesma versão exige instalação manual porque o atualizador compara versões.

Se a recuperação falhar, preserve diretórios de transação e backup e confira diagnósticos. Não os exclua nem restaure código antigo sobre banco já migrado. Restaure código, banco e mídias correspondentes juntos.

Trabalhos pendentes de Delay/Temporizador ficam fora de exportações, snapshots e cópias, mas entram no backup completo do banco. Um banco restaurado pode retomar trabalhos vencidos ao iniciar. Ao inspecionar uma cópia de recuperação, o operador pode desabilitar seu executor de automação até retomar intencionalmente.

## Veja o que uma atualização quebra

A partir da 0.4.6, **Administração → Atualizações** lista os módulos que param de funcionar, os que podem parar e o que muda, com as mesas em que cada módulo está ativo. O launcher mostra a mesma lista com o VTT no ar ou parado. Quando algo para de funcionar, a instalação pede confirmação.
`), ['installation', 'compendiums', 'smart-objects']),
  {
  "slug": "procedural-maps",
  "group": "builder",
  "sourcePaths": [
    "docs/en/map-builder.md",
    "docs/pt-BR/map-builder.md",
    "docs/releases/0.4.1.md"
  ],
  "related": [
    "map-builder",
    "smart-objects",
    "gm-assistant"
  ],
  "en": {
    "title": "Generate a procedural map",
    "summary": "Choose optional features, entrances and water coverage, preview the result and keep editing it by hand.",
    "body": `## Choose the kind of place

As campaign GM, open a Map Builder project and choose **Procedural maps** in its header. The twelve types are Dungeon, Cave, Hybrid, Castle, Temple, Catacombs, Labyrinth, Ruins, Forest, City, World map and Puzzle dungeon. Choose a variant to change its terrain and palette. Only controls used by that type are enabled. The same seed and settings reproduce the same layout.

1. Set dimensions in cells. Where the type uses rooms, choose from 1 through the supported capacity; changing dimensions, type or variant recalculates that range. Extra connections respect the chosen count. World maps do not ask for rooms or corridors. Compact castles and temples use a centered footprint.
2. Choose doors, traps and lighting where supported. **No lights** also suppresses lights from lava and placed objects.
3. Review **Materials**. Only the base floor/ground is mandatory. Every other surface and object can be unchecked; removing walls removes their collision too.
4. For an object, check its slot and select an image, an asset family or **Upload image**. Objects start unchecked and require artwork; they do not appear just because a tree/chest slot exists. An asset family varies images across placements.
5. Use **Base floor only** for a minimal layout: it unchecks optional slots and disables lights, traps and puzzle mechanisms.

## Shape the terrain and materials

Dungeons mix circular, oval and other room outlines, with entrances joined to corridor sides. Caves vary chamber sizes and curve tunnels diagonally; liquid and banks follow the floor, walls and rock islands. Cities connect doors, circular squares and piers with winding streets, varied buildings, overhead roof planes and ridges. Water stays clear of piers. Forest ground covers the full grid while tree crowns leave trails and clearings open.

Choose **Background color** to override the theme. **Asset collection** restricts material and family choices to one project collection without substituting images from elsewhere. Images uploaded through this form join that collection and become the chosen material. Initial image sizes also apply to procedural objects while preserving proportions and map bounds. An object that cannot fit at the supported minimum size is omitted with its attached collision/light. Review [full settings and limits](docs:map-builder) before applying.

## Add an entrance to an enclosed map

With walls enabled, choose **Exterior entrance**: Automatic, North, South, East or West. **Entrance access** extends a path, stairs or a bridge to that edge. No additional entrance keeps the existing gates. The route preserves the room layout and doors; a puzzle uses its entrance room to retain the lock sequence. If the requested side cannot fit, choose Automatic or another seed.

## Set the water area

For a variant that has water, lava, ice or sewage, **Water coverage (%)** is an integer from 0 to 100 of the whole map. Blank uses the variant default; zero removes the liquid and its glow. Unchecking the water slot omits it entirely.

Choose **Banks and beaches**, **Show shallow and deep water**, **Keep dry paths between rooms** and water crossings independently. Dry routes can reduce the available water area. Bridges keep water beneath them; shallow crossings remain wet. These surfaces do not impose movement penalties by themselves.

Check the preview’s **actual** coverage. Enclosed maps can flood only available floor; cities preserve building interiors. A world map adjusts sea level, and 100% creates ocean only. Rounding and available terrain mean a requested percentage is not always achievable.

## Preview, apply and revise

**Generate preview** displays a temporary result without saving it, with editing paused. **Settings** reopens the options, **Generate another** changes the seed, and **Discard** restores the current project.

**Apply** replaces the project content in one undoable step. It retains the project name and image library, but replaces a ready-made background and earlier layout. **Undo** restores that previous map. After applying, floors, walls, doors, objects, lights and mechanisms are ordinary editable elements on named layers. Saving does not generate a scene or activate it for players: use the [Map Builder scene workflow](wiki:map-builder).

Before play, inspect routes, doorway collisions, water coverage and lighting. Test puzzle/Smart Object behavior and rehearse as a player; generation does not supply a system’s damage or movement rules.
`
  },
  "pt": {
    "title": "Gerar um mapa procedural",
    "summary": "Escolha recursos opcionais, entradas e cobertura de água, visualize o resultado e continue editando à mão.",
    "body": `## Escolha o tipo de lugar

Como mestre, abra um projeto do Map Builder e escolha **Mapas Procedurais** no cabeçalho. Os doze tipos são Masmorra, Caverna, Híbrido, Castelo, Templo, Catacumbas, Labirinto, Ruínas, Floresta, Cidade, Mapa-múndi e Masmorra de enigmas. A variante altera terreno e paleta. Só ficam ativos os controles usados por aquele tipo. A mesma semente e configurações reproduzem o mesmo desenho.

1. Defina dimensões em células. Nos tipos com salas, escolha de 1 até a capacidade suportada; alterar dimensões, tipo ou variante recalcula essa faixa. Conexões extras respeitam a quantidade escolhida. Mapas-múndi não pedem salas ou corredores. Castelos e templos compactos usam espaço centralizado.
2. Escolha portas, armadilhas e iluminação quando disponíveis. **Sem luzes** também suprime luzes de lava e objetos colocados.
3. Confira **Materiais**. Somente o piso/chão básico é obrigatório. Qualquer outra superfície ou objeto pode ser desmarcado; remover paredes também remove sua colisão.
4. Para um objeto, marque a opção e selecione uma imagem, família de assets ou **Enviar imagem**. Objetos começam desmarcados e precisam de arte; não aparecem só porque existe uma opção árvore/baú. Uma família varia as imagens entre instâncias.
5. Use **Somente piso básico** para um desenho mínimo: desmarca os extras e desativa luzes, armadilhas e mecanismos de enigmas.

## Defina terreno e materiais

Masmorras misturam salas circulares, ovais e outros contornos, com entradas alinhadas às laterais dos corredores. Cavernas variam tamanhos das câmaras e curvam túneis na diagonal; líquidos e margens acompanham piso, paredes e ilhas de rocha. Cidades conectam portas, praças circulares e píeres com ruas sinuosas, construções variadas e telhados com planos e cumeeiras vistos de cima. A água preserva os píeres. O chão da floresta cobre a grade inteira, com copas deixando trilhas e clareiras livres.

Escolha **Cor de fundo** para substituir a do tema. **Coleção de assets** restringe materiais e famílias a uma coleção do projeto sem substituir imagens por outras. Imagens enviadas pelo formulário entram nessa coleção e ficam selecionadas no material. Tamanhos iniciais também valem para objetos procedurais, preservando proporções e limites do mapa. Um objeto que não couber no tamanho mínimo suportado é omitido com sua colisão/luz vinculada. Confira [configurações e limites completos](docs:map-builder) antes de aplicar.

## Adicione uma entrada ao mapa fechado

Com paredes habilitadas, escolha **Entrada externa**: Automática, Norte, Sul, Leste ou Oeste. **Acesso da entrada** estende caminho, escadas ou ponte até essa borda. Sem entrada adicional mantém os portões existentes. O trajeto preserva salas e portas; enigmas usam a sala de entrada para manter a sequência de fechaduras. Se o lado pedido não couber, escolha Automática ou outra semente.

## Defina a área de água

Numa variante com água, lava, gelo ou esgoto, **Cobertura de água (%)** aceita um inteiro de 0 a 100 do mapa inteiro. Em branco usa o padrão da variante; zero remove líquido e brilho. Desmarcar a opção de água também a omite.

Escolha **Margens e praias**, **Mostrar águas rasas e profundas**, **Manter caminhos secos entre as salas** e travessias de forma independente. Caminhos secos podem reduzir a área disponível. Pontes mantêm água embaixo; travessias rasas continuam molhadas. Essas superfícies não impõem penalidades de movimento sozinhas.

Confira a cobertura **real** informada na prévia. Mapas fechados só inundam o piso disponível; cidades preservam interiores. O mapa-múndi ajusta o nível do mar, e 100% cria somente oceano. Arredondamento e terreno disponível podem impedir a porcentagem solicitada.

## Visualize, aplique e revise

**Gerar prévia** mostra um resultado temporário sem salvá-lo, com edição pausada. **Configurações** reabre as opções, **Gerar outro** troca a semente e **Descartar** restaura o projeto atual.

**Aplicar** substitui o conteúdo do projeto numa alteração que pode ser desfeita. Mantém nome e biblioteca de imagens, mas troca o fundo pronto e o desenho anterior. **Desfazer** restaura esse mapa. Após aplicar, pisos, paredes, portas, objetos, luzes e mecanismos são elementos comuns editáveis em camadas nomeadas. Salvar não gera cena nem a ativa para jogadores: siga o [fluxo de cenas do Map Builder](wiki:map-builder).

Antes de jogar, confira caminhos, colisões das portas, água e luzes. Teste comportamentos dos enigmas/Objetos Inteligentes e ensaie como jogador; a geração não fornece regras de dano ou movimento de um sistema.
`
  }
},
  {
  "slug": "gm-assistant",
  "group": "builder",
  "sourcePaths": [
    "docs/en/mcp.md",
    "docs/pt-BR/mcp.md",
    "docs/en/launcher.md",
    "docs/pt-BR/launcher.md"
  ],
  "related": [
    "map-builder",
    "smart-objects",
    "procedural-maps",
    "permissions"
  ],
  "en": {
    "title": "Use the GM assistant and ComfyUI",
    "summary": "Connect an AI client, make verified map edits and optionally generate artwork through approved ComfyUI workflows.",
    "body": `## Configure the assistant on the VTT server

Gravewright provides campaign-scoped MCP tools; the connected client provides the AI model and its subscription or API billing. The endpoint is disabled by default. For the in-app chat, install and sign in to a supported Claude Code or Codex CLI on the computer running the VTT, set **GRAVEWRIGHT_ASSISTANT_CLI=claude,codex** (or one client) in the installation’s **.env**, and restart. Follow the [MCP reference](docs:mcp) for exact setup and optional external-client tokens; do not paste credentials into chat.

The campaign GM opens **GM assistant** from the dock (default shortcut **Ctrl+I**) or **Builder menu → GM assistant**. Players do not get editing access through this chat. Select the configured client/model; a new client starts a new conversation. No model, ComfyUI checkpoint or image-generation subscription is included in the VTT download.

## Make a map change you can inspect

1. Open the intended saved project. Select the actual elements if the request should affect only them.
2. Ask for a specific result: “Connect this lever to the exit door and test it”, “Use this stone family for the selected floors”, or “Add a warm light beside the entrance.”
3. The in-Builder chat saves the draft, attaches the current project revision and selection, and pauses editing in that tab during the request. External MCP clients must discover the project explicitly; they do not inherit the browser selection.
4. The client reads native capabilities/catalogs and previews its proposed changes. It can add floors, walls, doors, objects, lights, particles, shaders and regions, replace artwork, apply catalog Smart Objects or author connected nodes. Locked layers must first be unlocked in the Builder.
5. Inspect the reply’s actual changes and use **Open** to select affected elements. **Undo this request** reverses its edits newest first; conflicting later manual edits are refused rather than overwritten. Imported images remain in the library after map undo.

Applying an edit saves the **project**, not its live scene. When you want the linked scene changed, explicitly ask **Update scene** or use the Builder’s button. The assistant’s update tool checks project and scene revisions. Activating a scene for players is a separate step. After a conflict, refresh and reconcile the draft; do not force an old request through with a new version number.

## Check behavior and artwork

Ask the assistant to use the native catalog first, bind real targets and test the graph. It can compose custom graphs from supported node types. A behavior rehearsal predicts changes without delivering sounds/messages or movement to players; it uses GM authority, does not advance delays/timers and does not replace a real player permission test. Shader compilation still happens in the browser, so inspect the rendered effect too. RPG damage and rules belong to the system package.

New images require a capable connected client or configured ComfyUI. A text reply saying an image was made is not a library asset: generation must return real bytes, import them and obtain an asset ID before placement. For doors, request top-down overhead artwork suitable for a thin segment, not a frontal door portrait. Transparent objects need actual alpha; tiling floors need a workflow designed for seamless surfaces. These requirements apply equally to manual imports.

## Enable optional ComfyUI generation

The existing Gravewright MCP connection provides this integration; a second MCP connector is unnecessary. Run ComfyUI with the required models/nodes on an address reachable from the VTT server.

1. Set **GRAVEWRIGHT_COMFYUI_URL=http://127.0.0.1:8188** in **.env**, adapting it to your server. Empty disables generation. The adapter uses ComfyUI’s local/server HTTP API, not Comfy Cloud authentication.
2. Add operator-approved profiles under **data/comfyui/workflows/**. Start with the example linked in the [MCP reference](docs:mcp), choose an installed checkpoint, or export a custom graph using ComfyUI’s **Export (API)**.
3. The profile contains **workflow**, mapped **inputs** (prompt required; negative prompt, dimensions and seed optional) and **outputNodes**. The assistant can use approved profiles, not submit arbitrary graphs or server paths.
4. Restart the VTT after configuration. Ask it to list available workflows, generate one image, check the job, import the chosen output and apply it to your project. Import and placement are separate operations.

## Continue after a slow request

A request can time out while keeping changes already made. Read the returned change list before retrying. ComfyUI jobs continue independently: ask the assistant to list existing jobs and resume checking the saved job instead of submitting duplicates. Completed images are not imported automatically in the background. Closing chat or undoing map edits does not cancel generation; use ComfyUI to cancel its jobs. For an unknown/submitting result, inspect ComfyUI before explicitly creating a replacement. Keep its history and output files until the result has been imported.
`
  },
  "pt": {
    "title": "Usar o assistente do mestre e o ComfyUI",
    "summary": "Conecte um cliente de IA, faça alterações verificáveis no mapa e gere arte opcionalmente por workflows aprovados do ComfyUI.",
    "body": `## Configure o assistente no servidor do VTT

O Gravewright oferece ferramentas MCP restritas à campanha; o cliente conectado fornece o modelo de IA e sua assinatura ou cobrança de API. O endpoint começa desativado. Para o chat interno, instale e autentique uma CLI suportada do Claude Code ou Codex no computador que executa o VTT, defina **GRAVEWRIGHT_ASSISTANT_CLI=claude,codex** (ou um cliente) no **.env** da instalação e reinicie. Siga a [referência MCP](docs:mcp) para configuração exata e tokens opcionais de clientes externos; não cole credenciais na conversa.

O mestre abre **Assistente do mestre** pelo dock (atalho padrão **Ctrl+I**) ou **Menu do Builder → Assistente do mestre**. Jogadores não recebem acesso de edição por esse chat. Selecione cliente/modelo configurado; trocar o cliente inicia outra conversa. O download do VTT não inclui modelo, checkpoint ComfyUI nem assinatura de geração de imagens.

## Faça uma alteração que possa conferir

1. Abra o projeto salvo correto. Selecione os elementos atuais caso o pedido afete somente eles.
2. Peça um resultado concreto: “Conecte esta alavanca à porta de saída e teste”, “Use esta família de pedra nos pisos selecionados” ou “Adicione uma luz quente ao lado da entrada”.
3. O chat no Builder salva o rascunho, anexa revisão e seleção atuais e pausa a edição naquela aba durante o pedido. Clientes MCP externos precisam localizar o projeto explicitamente; não herdam a seleção do navegador.
4. O cliente lê capacidades/catálogos nativos e valida uma prévia das alterações. Pode adicionar pisos, paredes, portas, objetos, luzes, partículas, shaders e regiões, trocar imagens, aplicar Objetos Inteligentes do catálogo ou criar nodes conectados. Camadas bloqueadas devem primeiro ser desbloqueadas no Builder.
5. Confira as alterações reais na resposta e use **Abrir** para selecionar os elementos afetados. **Desfazer este pedido** reverte suas edições da mais recente para a mais antiga; alterações manuais posteriores em conflito são preservadas. Imagens importadas continuam na biblioteca após desfazer o mapa.

Aplicar uma edição salva o **projeto**, não a cena ao vivo. Quando quiser alterar a cena vinculada, peça explicitamente **Atualizar cena** ou use o botão do Builder. A ferramenta do assistente confere revisões do projeto e da cena. Ativar a cena para jogadores é outra etapa. Após conflito, atualize e concilie o rascunho; não force um pedido antigo usando um número de versão novo.

## Confira comportamento e arte

Peça ao assistente para usar primeiro o catálogo nativo, vincular alvos reais e testar o grafo. Ele pode compor grafos próprios com os tipos de nós suportados. O ensaio prevê alterações sem enviar sons/mensagens ou movimento a jogadores; usa autoridade de mestre, não avança atrasos/temporizadores e não substitui teste de permissão com jogador real. O shader ainda compila no navegador: confira também o efeito renderizado. Dano e regras de RPG pertencem ao pacote do sistema.

Imagens novas exigem cliente conectado capaz de gerá-las ou ComfyUI configurado. Dizer na resposta que uma imagem foi criada não cria um asset: é necessário gerar bytes reais, importar e obter um ID antes de posicionar. Para portas, peça arte vista de cima adequada a um segmento fino, não retrato frontal de porta. Objetos transparentes precisam de alpha real; pisos repetidos precisam de workflow próprio para textura sem emendas. Isso também vale para importações manuais.

## Habilite a geração opcional pelo ComfyUI

A conexão MCP existente do Gravewright oferece a integração; não é preciso outro conector MCP. Execute o ComfyUI com os modelos/nodes necessários num endereço acessível pelo servidor do VTT.

1. Defina **GRAVEWRIGHT_COMFYUI_URL=http://127.0.0.1:8188** no **.env**, adaptando ao servidor. Vazio desativa a geração. O adaptador usa a API HTTP local/de servidor do ComfyUI, não autenticação Comfy Cloud.
2. Adicione perfis aprovados pelo operador em **data/comfyui/workflows/**. Comece pelo exemplo ligado na [referência MCP](docs:mcp), escolha um checkpoint instalado ou exporte um grafo próprio com **Export (API)** do ComfyUI.
3. O perfil contém **workflow**, **inputs** mapeados (prompt obrigatório; prompt negativo, dimensões e semente opcionais) e **outputNodes**. O assistente usa perfis aprovados, sem enviar grafos arbitrários ou caminhos do servidor.
4. Reinicie o VTT após configurar. Peça para listar workflows, gerar uma imagem, conferir o job, importar a saída escolhida e aplicá-la ao projeto. Importar e posicionar são operações distintas.

## Continue depois de um pedido demorado

Um pedido pode exceder o prazo mantendo alterações já feitas. Leia a lista retornada antes de repetir. Jobs do ComfyUI continuam independentemente: peça para listar os existentes e retomar a consulta ao job salvo, em vez de duplicar pedidos. Imagens concluídas não são importadas automaticamente em segundo plano. Fechar o chat ou desfazer o mapa não cancela geração; use o ComfyUI para cancelar seus jobs. Num resultado desconhecido/em envio, confira o ComfyUI antes de criar outra solicitação explicitamente. Preserve histórico e saídas até importar o resultado.
`
  }
},
];
