// Product copy and public download identity shared by the page, its metadata and the guides.
// Publish a publicVersion change only after the matching VTT release and ZIPs are available.
export const project = 'https://github.com/Gravewright/gravewright';
export const publicVersion = '0.6.1';
export const release = `${project}/releases/tag/v${publicVersion}`;
export const download = release;
const packageOf = platform => `${project}/releases/download/v${publicVersion}/Gravewright-${publicVersion}-${platform}.zip`;
export const platformDownloads = [
  ['windows', 'Windows', [['x64', packageOf('windows-x64')]]],
  ['mac', 'macOS', [['Apple Silicon', packageOf('macos-arm64')], ['Intel', packageOf('macos-x86_64')]]],
  ['linux', 'Linux', [['x64', packageOf('linux-x86_64')]]],
];

export const locales = {
  en: {
    lang: 'en', file: 'index.html', otherFile: 'pt-br.html', otherLabel: 'PT-BR', suffix: '',
    title: 'Gravewright: free, open-source virtual tabletop',
    description: 'Create interactive maps, explore hexagon by hexagon and run tabletop RPG sessions with Gravewright, a free, open-source virtual tabletop hosted by you. Try it in the browser.',
    skip: 'Skip to content', home: 'Gravewright home', navigation: 'Main navigation', menu: 'Toggle navigation',
    language: 'Language: English. Switch to Brazilian Portuguese', currentLanguage: 'EN',
    documentation: 'Documentation', featuresNav: 'Features', builderNav: 'Map Builder',
    eyebrow: 'Universal VTT · Free and open source · Alpha',
    heroLines: ['Build your world.', 'Bring it to life.'],
    intro: 'A free, open-source virtual tabletop for creating interactive maps, exploring worlds, and running tabletop RPG sessions. Self-hosted. Yours to shape.',
    demo: 'Try the 0.5.2 demo', download: 'Download Alpha', docs: 'Read the documentation', github: 'View on GitHub',
    pauseEffects: 'Pause effects', resumeEffects: 'Resume effects',
    // The only Alpha warning of the site.
    alphaTitle: 'Software in active development (Alpha)',
    alpha: [
      'Gravewright is currently in Alpha and undergoes frequent changes. Features, interfaces, data structures, and compatibility between versions may change throughout development.',
      'At this stage, we do not recommend using Gravewright for long-running campaigns or campaigns that rely on stability and continuity across releases.',
      'We recommend using it for experimentation, testing, one-shots, and exploring its available tools. Always back up your data before updating.',
    ],
    alphaLink: 'Updates, backups & compatibility',
    builder: {
      label: 'Map Builder', title: 'Make your world react.',
      copy: 'Paint on squares or hexagons, import finished artwork or bring in Universal VTT geometry. Give your own artwork behaviors, activation areas and shader controls, and rehearse as a player before the scene reaches the table.',
      links: [['map-builder', 'Open the Map Builder guide'], ['universal-vtt', 'Import and export Universal VTT']],
      shots: [
        ['builder', 'Build or generate your map', 'Draw a room with floor and surrounding walls, paint terrain, or choose from twelve procedural map types. Preview the result and apply it as one undoable change.'],
        ['nodes', 'Choose a model or connect the nodes', 'Start with a behavior model or double-click uploaded artwork to edit its nodes. Connect interactions and area events to doors, lights, shaders and campaign resources.'],
        ['scene', 'Bring it to the table', 'Generate a GM-only scene or update its linked scene, with walls, doors and lights in place. Activate it for the players when you are ready.'],
      ],
    },
    table: {
      label: 'At the table', title: 'See your next session take shape.',
      copy: 'Connect map floors with openings and automatic stairs, keep combat moving and prepare the next scene on the same table. Players join in the browser, and the server sends each one only what they may see.',
      links: [['user-guide', 'Open the user guide'], ['floors', 'Floors and stairs', 'wiki']],
      shots: [
        ['hexcrawl', 'Explore hexagon by hexagon', 'Mark regions and places, reveal the map as the group explores, and count days and encounters. Put a continent, a forest and a dungeon inside the same map.'],
        ['combat', 'Run the fight', 'Turn order, resources and dice stay beside the map. Players see nothing of a creature under the fog, not even its turn.'],
        ['merchant', 'Open a shop, hide a treasure', 'Merchants buy and sell with limited money. Chests and fallen enemies hold what the group finds.'],
        ['campaign', 'Prepare the campaign', 'Journals, quests, clues, progress clocks and mind maps share the same campaign. You choose what each player can open.'],
      ],
    },
    installLabel: 'Start your campaign', installTitle: 'Your first table is a few steps away.',
    installCopy: 'Choose the complete ZIP for your operating system, extract it into a writable folder and open Gravewright. The graphical launcher prepares the installation and starts the VTT in your browser.',
    downloadsLabel: 'Platform downloads', downloadVerb: 'Download',
    platforms: { windows: 'Windows x64 application', mac: 'Choose your Mac processor', linux: 'AppImage · x86_64' },
    requirement: 'Windows x64 · Linux x64 (glibc 2.35+ / FUSE) · macOS 13.5+ · Browser with WebGL. The first preparation needs internet. Packages are unsigned; macOS packages are not notarized.',
    installLinks: { guide: 'Installation & recovery', host: 'Host for your group', notes: `What’s new in ${publicVersion}`, checksums: 'SHA-256 checksums' },
    footer: 'A universal tabletop for the worlds you create.', footerNavigation: 'Footer',
    footerLinks: { modules: 'Modules', ai: 'AI guides', contribute: 'Contribute', issues: 'Report an issue', security: 'Security', license: 'GPL-3.0-only + module permission' },
    viewFull: 'View full screenshot',
  },
  pt: {
    lang: 'pt-BR', file: 'pt-br.html', otherFile: 'index.html', otherLabel: 'EN', suffix: '.pt-BR',
    title: 'Gravewright: mesa virtual gratuita e de código aberto',
    description: 'Crie mapas interativos, explore hexágono por hexágono e conduza sessões de RPG com o Gravewright, uma mesa virtual gratuita, de código aberto e hospedada por você. Teste no navegador.',
    skip: 'Pular para o conteúdo', home: 'Página inicial do Gravewright', navigation: 'Navegação principal', menu: 'Abrir ou fechar navegação',
    language: 'Idioma: português brasileiro. Mudar para inglês', currentLanguage: 'PT-BR',
    documentation: 'Documentação', featuresNav: 'Recursos', builderNav: 'Map Builder',
    eyebrow: 'VTT universal · Gratuito e open source · Alpha',
    heroLines: ['Crie seu mundo.', 'Dê vida a ele.'],
    intro: 'Uma mesa virtual gratuita e de código aberto para criar mapas interativos, explorar mundos e realizar sessões de RPG de mesa. Hospedada por você. Do seu jeito.',
    demo: 'Experimentar a demo 0.5.2', download: 'Baixar versão Alpha', docs: 'Ler a documentação', github: 'Ver no GitHub',
    pauseEffects: 'Pausar efeitos', resumeEffects: 'Retomar efeitos',
    alphaTitle: 'Software em desenvolvimento (Alpha)',
    alpha: [
      'O Gravewright ainda está em estágio Alpha e passa por mudanças frequentes. Funcionalidades, interfaces, estruturas de dados e compatibilidade entre versões podem mudar durante o desenvolvimento.',
      'Neste momento, não recomendamos utilizar o Gravewright em campanhas de longa duração ou em campanhas que dependam de estabilidade e continuidade entre versões.',
      'Recomendamos seu uso para experimentação, testes, one-shots e exploração das ferramentas disponíveis. Mantenha backups dos seus dados antes de realizar atualizações.',
    ],
    alphaLink: 'Atualizações, backups e compatibilidade',
    builder: {
      label: 'Map Builder', title: 'Faça seu mundo reagir.',
      copy: 'Pinte em quadrados ou hexágonos, importe uma imagem pronta ou traga a geometria de um Universal VTT. Dê às suas imagens comportamentos, áreas de ativação e controle de shaders, e ensaie como jogador antes de a cena chegar à mesa.',
      links: [['map-builder', 'Abra o guia do Map Builder'], ['universal-vtt', 'Importe e exporte Universal VTT']],
      shots: [
        ['builder', 'Construa ou gere seu mapa', 'Desenhe uma sala com chão e paredes, pinte terrenos ou escolha entre doze tipos de mapas procedurais. Veja a prévia e aplique o resultado numa alteração que pode ser desfeita.'],
        ['nodes', 'Escolha um modelo ou conecte os nós', 'Comece com um modelo de comportamento ou dê dois cliques em uma imagem enviada para editar seus nós. Conecte interações e eventos de área a portas, luzes, shaders e recursos da campanha.'],
        ['scene', 'Leve para a mesa', 'Gere uma cena exclusiva do mestre ou atualize a cena vinculada, já com paredes, portas e luzes. Ative-a para os jogadores quando estiver pronto.'],
      ],
    },
    table: {
      label: 'Na mesa', title: 'Veja sua próxima sessão ganhar forma.',
      copy: 'Conecte andares com aberturas e escadas automáticas, mantenha o combate e prepare a próxima cena na mesma mesa. Os jogadores entram pelo navegador, e o servidor envia a cada um só o que ele pode ver.',
      links: [['user-guide', 'Abra o guia do usuário'], ['floors', 'Andares e escadas', 'wiki']],
      shots: [
        ['hexcrawl', 'Explore hexágono por hexágono', 'Marque regiões e lugares, revele o mapa conforme o grupo explora e conte dias e encontros. Coloque um continente, uma floresta e uma masmorra dentro do mesmo mapa.'],
        ['combat', 'Conduza o combate', 'Turnos, recursos e dados ficam ao lado do mapa. Os jogadores não veem nada de uma criatura sob a névoa, nem o turno dela.'],
        ['merchant', 'Abra uma loja, esconda um tesouro', 'Mercadores compram e vendem com dinheiro limitado. Baús e inimigos caídos guardam o que o grupo encontra.'],
        ['campaign', 'Prepare a campanha', 'Diários, missões, pistas, relógios de progresso e mapas mentais ficam na mesma campanha. Você escolhe o que cada jogador pode abrir.'],
      ],
    },
    installLabel: 'Comece sua campanha', installTitle: 'Sua primeira mesa está a poucos passos.',
    installCopy: 'Escolha o ZIP completo para seu sistema operacional, extraia numa pasta gravável e abra o Gravewright. O launcher gráfico prepara a instalação e inicia o VTT no navegador.',
    downloadsLabel: 'Downloads por plataforma', downloadVerb: 'Baixar',
    platforms: { windows: 'Aplicativo para Windows x64', mac: 'Escolha o processador do Mac', linux: 'AppImage · x86_64' },
    requirement: 'Windows x64 · Linux x64 (glibc 2.35+ / FUSE) · macOS 13.5+ · Navegador com WebGL. O primeiro preparo precisa de internet. Os pacotes não têm assinatura; no macOS, não têm notarização.',
    installLinks: { guide: 'Instalação e recuperação', host: 'Hospedar para o grupo', notes: `Novidades da ${publicVersion}`, checksums: 'Checksums SHA-256' },
    footer: 'Uma mesa virtual universal para os mundos que você cria.', footerNavigation: 'Rodapé',
    footerLinks: { modules: 'Módulos', ai: 'Guias de IA', contribute: 'Contribuir', issues: 'Relatar um problema', security: 'Segurança', license: 'GPL-3.0-only + permissão para módulos' },
    viewFull: 'Ver captura completa',
  },
};
