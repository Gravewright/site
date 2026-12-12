// Product copy and public download identity shared by both pages.
// Publish a publicVersion change only after the matching VTT release and ZIPs are available.
export const project = 'https://github.com/Gravewright/gravewright';
export const publicVersion = '0.4.1';
export const release = `${project}/releases/tag/v${publicVersion}`;
export const download = release;
export const platformDownloads = [["Windows · x64", "windows-x64"], ["macOS · Apple Silicon", "macos-arm64"], ["macOS · Intel", "macos-x86_64"], ["Linux · x64 / AppImage", "linux-x86_64"], ["Source code", "django"]].map(([label, platform]) => [label, `${project}/releases/download/v${publicVersion}/Gravewright-${publicVersion}-${platform}.zip`]);
export const dndProject = 'https://github.com/Gravewright/dnd-srd-5e';
export const dndRelease = 'https://github.com/Gravewright/marketplace/releases/tag/gravewright.5e-srd-v0.2.2';
export const swadeProject = 'https://github.com/Gravewright/Savage-Worlds-Compatibility-Package-for-Gravewright';
export const swadeName = 'Savage Worlds Compatibility Package for Gravewright';
export const swadeVersion = '0.1.4';
export const swadeRelease = `https://github.com/Gravewright/marketplace/releases/tag/gravewright.savage-worlds-v${swadeVersion}`;
export const commands = "git clone https://github.com/Gravewright/gravewright.git\ncd gravewright\nuv sync --locked\ncp -n .env.example .env\nuv run --locked python manage.py migrate\nuv run --locked python main.py";

export const locales = {
  "en": {
    "lang": "en",
    "file": "index.html",
    "otherFile": "pt-br.html",
    "otherLabel": "PT-BR",
    "docs": "en",
    "suffix": "",
    "title": "Gravewright: Free, open-source virtual tabletop · Alpha",
    "description": "Build interactive maps, generate procedural worlds and prepare RPG sessions with Gravewright, a free, open-source, self-hosted VTT in Alpha. Try the live demo.",
    "skip": "Skip to content",
    "home": "Gravewright home",
    "navigation": "Main navigation",
    "menu": "Toggle navigation",
    "nav": [
      "Map Builder",
      "What’s new",
      "Get started",
      "Community"
    ],
    "eyebrow": "Universal VTT · Free and open source · Alpha",
    "lead": "Build your world. Bring it to life.",
    "intro": "A free, open-source virtual tabletop for creating interactive maps, exploring worlds, and running tabletop RPG sessions. Self-hosted. Yours to shape.",
    "download": "Download Alpha",
    "explore": "Explore Map Builder",
    "notes": "Available release",
    "documentation": "Documentation",
    "downloadHint": "0.4.1 Alpha · Graphical launcher for Windows, Linux and macOS",
    "systemHint": "Your game, your tools · Independent systems, modules and PDF sheets",
    "panelLabel": "Everything starts at your table",
    "panelAria": "Your campaign with Gravewright",
    "pillars": [
      [
        "Bring the scene to life",
        "Set the mood with lighting, fog, audio and visual effects."
      ],
      [
        "Keep your characters close",
        "Use your game’s own sheets or bring a familiar PDF."
      ],
      [
        "Prepare the next session",
        "Manage quests, journals and campaign plans before entering the table."
      ],
      [
        "Make the table yours",
        "Host your campaigns and add the systems and modules that fit your group."
      ]
    ],
    "aboutLabel": "One table, many ways to play",
    "aboutTitle": "Prepare the story behind the map.",
    "aboutCopy": "Journals, quests, progress clocks, clues and mind maps share the same campaign records. Plan a session, organize your files and prepare what your players will discover.",
    "features": [
      [
        "Reveal the world at your pace",
        "Build scenes with walls, lighting and fog, then choose what the party sees."
      ],
      [
        "Give characters their own space",
        "Open dedicated system sheets, keep a character’s resources close and send rolls straight to chat."
      ],
      [
        "Give discoveries a home",
        "Keep journals, quests and handouts alongside the places and people they belong to."
      ],
      [
        "Stay at the table",
        "Roll dice, play audio, draw cards and follow combat without changing apps."
      ]
    ],
    "experienceLabel": "Gravewright in action · Real application footage",
    "experienceTitle": "From a seed to a playable map.",
    "experienceCopy": "Watch the retained recording of the real 0.4.0 Map Builder: exterior entrances, dungeon lights, Smart Objects, forest water coverage and undo. The download adds the 0.4.1 tools described below; this video keeps its original version. English interface with English and Portuguese captions; fictional data only.",
    "galleryTitle": "Another world to explore",
    "galleryCopy": "Expand the preserved Dragon’s Legacy battle scene.",
    "roles": [
      [
        "For the GM",
        "Have the next scene ready",
        "Prepare encounters, organize campaign notes and reveal the right scene when the party arrives."
      ],
      [
        "For the players",
        "Take your place in the story",
        "Join your GM’s hosted table through the browser, open your sheet and play together."
      ],
      [
        "For the campaign",
        "Pick up where you left off",
        "Keep your characters, places and shared discoveries together between sessions."
      ]
    ],
    "sheetsLabel": "Your characters, at hand",
    "sheetsTitle": "A sheet that fits your game.",
    "sheetsCopy": "Bring a familiar PDF with the Gravewright PDF System, even without editable form fields, or choose a compatible system with its own sheets. Connect values to token bars and saved dice actions, then use the same sheets at the table or in campaign management.",
    "sheetOptions": [
      [
        "Your own PDF",
        "Draw text, number, checkbox and multiline fields over a PDF. Double-click a field to configure token bars or a dice formula with ready-made presets."
      ],
      [
        "System sheets",
        "Installed systems can provide their own character, creature and item sheets, with the rules and automations they support."
      ]
    ],
    "releaseLabel": "The latest Alpha",
    "releaseTitle": "Shape the map. Make room for the story.",
    "releaseCopy": "Gravewright 0.4.1 expands the Map Builder with one-drag rooms, organic procedural terrain and 985 optional overhead images. A more flexible editor keeps your tools and collections close.",
    "releaseFeatures": [
      [
        "Rooms with more shape",
        "Draw rectangular, circular, oval, triangular, hexagonal or octagonal rooms with separate floor and wall materials. Resize objects proportionally or scatter them with a spaced spray."
      ],
      [
        "An editor that fits your work",
        "Collapse each panel, focus on the map with Tab, keep advanced controls out of the way and browse favorites, recent images and larger previews. Set initial image sizes and filter procedural materials by collection."
      ],
      [
        "Natural terrain, usable layouts",
        "Generate curved cave tunnels, connected city streets and forests with open trails. Capacity follows the chosen dimensions and map type; customize the background and keep the settings relevant."
      ],
      [
        "Overhead art with credits",
        "Install 985 optional images in 22 groups, with source links and licenses. Compatible image modules can add credited packs; copied artwork stays in the campaign library."
      ]
    ],
    "installLabel": "Start your campaign",
    "installTitle": "Your first table is a few steps away.",
    "installCopy": "Choose the complete ZIP for your operating system, extract it into a writable folder and open Gravewright. The graphical launcher prepares the installation and starts the VTT in your browser.",
    "steps": [
      [
        "Download your platform package",
        "Choose Windows x64, Linux x64, macOS Apple Silicon or macOS Intel. Extract the whole ZIP and keep the launcher alongside its application files."
      ],
      [
        "Open Gravewright",
        "Run Gravewright.exe, the included AppImage, or Gravewright.app. Choose Prepare and start; the first preparation needs internet access."
      ],
      [
        "Create your first table",
        "Create your administrator account in the browser and prepare your campaign. Keep the launcher open while you play; stop the VTT there when finished."
      ]
    ],
    "requirement": "Windows x64 · Linux x64 (glibc 2.35+ / FUSE) · macOS 13.5+ · Browser with WebGL",
    "localTitle": "Ready to invite your group?",
    "localCopy": "The launcher starts a table on your own computer. For players joining over your network or the internet, follow the hosting guide to configure access.",
    "deployment": "Set up a shared table",
    "runnerGuide": "Launcher and platform guides",
    "sourceLabel": "More ways to host",
    "sourceTitle": "Run Gravewright your way.",
    "sourceCopy": "Prefer a server or a source checkout? Use Python 3.14 or newer and uv. The commands below use a POSIX shell and keep your existing configuration.",
    "sourceHeader": "Terminal · source setup",
    "copy": "Copy",
    "copied": "Copied",
    "selected": "Selected",
    "copiedMessage": "Commands copied to the clipboard.",
    "selectedMessage": "Clipboard unavailable. Commands selected for manual copying.",
    "extensionsLabel": "A universal table, shaped by you",
    "extensionsTitle": "Your system. Your tools. Your way to play.",
    "extensionsCopy": "Gravewright provides the tabletop. Independent systems bring game-specific sheets and rules; modules add tools such as translations and 3D dice. Use a compatible system or mapped PDFs for your group’s game, and build your own extensions through the documented API.",
    "systemLabel": "Optional system example · Available in the Marketplace",
    "systemTitle": "DnD 5e SRD",
    "systemVersion": "0.2.2",
    "systemCopy": "DnD 5e SRD is one independent system you can install in Gravewright. It adds dedicated sheets, licensed compendiums and supported automations for the 2014 and 2024 rules.",
    "systemFacts": [
      [
        "2,535 + 647",
        "Items and monsters"
      ],
      [
        "22",
        "Compendium packs"
      ],
      [
        "2014 / 2024",
        "Selectable rules"
      ]
    ],
    "systemNote": "DnD 5e SRD 0.2.2 includes 2,535 item entries and 647 monsters in 22 packs. VTT 0.3.8 groups them by edition and supports initiative batches. This release also corrects armor, hit-point and equipment automation. Install 0.2.2 from Systems and select it in the table’s Extensions. Compatible with released VTT 0.2.3 and 0.3.7 through the existing workflows. Compendium content remains English; library imports remain GM-only.",
    "systemAction": "Explore DnD 5e SRD",
    "systemDownload": "Get version 0.2.2",
    "swadeLabel": "Optional compatibility package · Available in the Marketplace",
    "swadeDetails": "Explore sheets, item templates and automation",
    "swadeCopy": "Version 0.1.4 makes sheets more compact and names actor types Wild Card and Extra. The GM chooses the type when creating the actor; sheet setup no longer offers a type selector. The package retains its 13 empty item templates and SWADE automation.",
    "swadeFacts": [
      [
        "13",
        "Empty item templates"
      ],
      [
        "3",
        "Action-deck styles"
      ],
      [
        "en / pt-BR / es",
        "Interface languages"
      ]
    ],
    "swadeNote": "No compendiums or rulebook text are included. Install version 0.1.4 as one package from Systems and select it for your table. The GM runs its combat automation from the table. English is built in; Portuguese and Spanish use Translator. Check the package’s installation guide for host requirements; its setup currently documents VTT 0.2.3.",
    "swadeAction": "Explore the SWADE package",
    "swadeDownload": "Get version 0.1.4",
    "extensionCards": [
      [
        "Translator",
        "0.1.4",
        "Choose English, Brazilian Portuguese or Spanish for your interface. Version 0.1.4 includes the new scene, token, Builder and shader controls. The official translation API also serves compatible systems and modules.",
        "https://github.com/Gravewright/marketplace/releases/tag/gravewright.translator-v0.1.4"
      ],
      [
        "Gravewright 3D Dice",
        "0.1.1",
        "See supported rolls as 3D dice and customize their colors, text and appearance.",
        "https://github.com/Gravewright/Gravewright-3D-Dice"
      ]
    ],
    "extensionAction": "Explore the module",
    "licenseTitle": "Open source, with room for independent creators.",
    "licenseCopy": "Gravewright’s core uses GPL-3.0-only with an Independent Module Permission. Independently written modules can use any license, including a proprietary one. See the licensing policy for the full terms.",
    "api": "Explore the integration API",
    "modules": "Create a module",
    "marketplace": "Explore the Marketplace",
    "licensing": "Read the licensing policy",
    "faqLabel": "Before you start",
    "faqTitle": "A few things about your new table.",
    "faq": [
      [
        "Can I use Gravewright for a long-running campaign?",
        "We do not recommend it during Alpha. Features, interfaces, data structures and compatibility can change between releases. Use it for experimentation, testing and one-shots; always back up before updating."
      ],
      [
        "Which RPG systems can I use?",
        "Gravewright is a universal VTT. Use a compatible system extension for dedicated sheets and automations, or map PDF sheets for your group’s game. Available rules support depends on the system you install."
      ],
      [
        "Is Gravewright free?",
        "Yes. Gravewright is free and open source. You host your installation and keep control of your campaign files. Third-party modules have their own licenses and terms."
      ],
      [
        "How do players join?",
        "Players join a shared server through their browser. The Runner starts locally on Windows, Linux or macOS; use the hosting guide to make your installation available to your group."
      ],
      [
        "Can I use the interface in Portuguese or Spanish?",
        "Install Translator 0.1.4 from the Marketplace and activate its languages. Each user can choose English, Brazilian Portuguese or Spanish; Marketplace categories, tags and tag searches follow that choice. Documents and text written by your group keep their original language."
      ],
      [
        "Where are my campaigns stored?",
        "Your campaigns stay on your host. The default portable installation stores the database and uploaded media in the application folder; you can configure other locations. Stop the Runner and back up the database, media, configuration and installed extensions before an upgrade."
      ],
      [
        "Is 0.4.1 available to download?",
        "Yes. Gravewright 0.4.1 Alpha is available as complete platform ZIPs with the graphical launcher, and as a source ZIP. Back up .env, data and local extensions together before updating, preserve existing migrations and follow the upgrade guide. Migration 0016_mapasset_builder_metadata preserves imported image roles, collections, families and credits. Reload connected tabs after updating."
      ],
      [
        "What can I build with Map Builder?",
        "Paint maps, align and group objects, save reusable models and add walls, doors, lights and effects. Give uploaded objects their own Smart Object nodes and activation areas, control shader parameters and rehearse as a player. Generate a GM-only scene or update its linked scene when ready, then activate it for players separately."
      ],
      [
        "Can I import a map I already have?",
        "Yes. Import a finished image as a Builder background, then add your own objects and behaviors. Import Universal VTT in Builder to create a linked native scene and editable project, or import through Scenes and adopt it later. Supported geometry stays editable; the flattened artwork remains one background. Export uses the saved native scene, not an unpublished project draft."
      ],
      [
        "Can I play with DnD 5e SRD?",
        "DnD 5e SRD 0.2.2 includes 2,535 item entries and 647 monsters in 22 packs. VTT 0.3.8 groups them by edition and supports initiative batches. This release also corrects armor, hit-point and equipment automation. Install 0.2.2 from Systems and select it in the table’s Extensions. Compatible with released VTT 0.2.3 and 0.3.7 through the existing workflows. Compendium content remains English; library imports remain GM-only."
      ],
      [
        "How do I install the Savage Worlds compatibility package?",
        "Get version 0.1.4 from Systems and select it for your table, following the package’s installation guide and host requirements. That guide currently documents VTT 0.2.3. Sheets, item templates, assets and automation belong to the same system package; no separate rules module is required."
      ],
      [
        "Can I add my own systems and modules?",
        "Yes. Gravewright supports custom systems and modules with documented APIs. Install extensions from creators you trust; browser modules run inside the table page."
      ]
    ],
    "contributeLabel": "Built with the community",
    "contributeTitle": "Help shape the next session.",
    "contributeCopy": "Tell us how Gravewright works at your table. Share an idea, report a problem or help improve translations, accessibility and documentation. Developers can also contribute to the core or create their own modules.",
    "contribute": "Ways to contribute",
    "issues": "Share feedback",
    "security": "Security policy",
    "finalLabel": "Try the tools. Help shape their future.",
    "finalTitle": "Explore what your world can become.",
    "footer": "A universal tabletop for the worlds you create.",
    "top": "Back to top",
    "mediaSoon": "Preview coming soon",
    "image": "Image",
    "video": "Video",
    "videoFallback": "Your browser cannot play this video.",
    "videoDownload": "Download the video",
    "transcript": "Read the transcript",
    "musicCredit": "Music",
    "systemDetails": "See this optional system in action",
    "builderLabel": "Map Builder · Updated in 0.4.1",
    "builderTitle": "Make your world react.",
    "builderCopy": "Paint a map, import finished artwork or bring in Universal VTT geometry. Align and group objects, save reusable models and give your own artwork Smart Object behaviors, activation areas and shader controls. Rehearse as a player before generating or updating the linked scene; your project saves automatically as you prepare.",
    "builderSteps": [
      [
        "Build or generate your map",
        "Draw a room with floor and surrounding walls, paint terrain, or choose from twelve procedural map types. Set materials, dimensions and optional features, preview the result and apply it as one undoable change."
      ],
      [
        "Choose a model or connect the nodes",
        "Start with a behavior model or double-click uploaded artwork to edit its nodes. Connect interactions and area events to doors, lights, shaders and campaign resources, then test as a player before play."
      ],
      [
        "Bring it to the table",
        "Generate a GM-only scene or update its linked scene. Reopen the Builder or return to its tab to import compatible scene edits; activate the scene for players separately when ready."
      ]
    ],
    "builderGuide": "Open the Map Builder guide",
    "builderImportGuide": "Import and export Universal VTT",
    "builderViewFull": "View full screenshot",
    "runnerGuides": [
      [
        "Launcher",
        "launcher.md"
      ],
      [
        "Windows",
        "windows-runner.md"
      ],
      [
        "Linux",
        "linux-runner.md"
      ],
      [
        "macOS",
        "macos-runner.md"
      ]
    ],
    "releaseGuides": [
      [
        "Graphical launcher",
        "launcher"
      ],
      [
        "Procedural Map Builder",
        "map-builder"
      ],
      [
        "MCP and ComfyUI",
        "mcp"
      ],
      [
        "Upgrade and recovery",
        "upgrading"
      ]
    ],
    "releaseMediaTitle": "Inside Gravewright 0.3.2"
  },
  "pt": {
    "lang": "pt-BR",
    "file": "pt-br.html",
    "otherFile": "index.html",
    "otherLabel": "EN",
    "docs": "pt-BR",
    "suffix": ".pt-BR",
    "title": "Gravewright: Mesa virtual gratuita e de código aberto · Alpha",
    "description": "Crie mapas interativos, gere mundos procedurais e prepare sessões de RPG com o Gravewright, um VTT gratuito, de código aberto e hospedado por você, em Alpha.",
    "skip": "Pular para o conteúdo",
    "home": "Página inicial do Gravewright",
    "navigation": "Navegação principal",
    "menu": "Abrir ou fechar navegação",
    "nav": [
      "Map Builder",
      "Novidades",
      "Comece a jogar",
      "Comunidade"
    ],
    "eyebrow": "VTT universal · Gratuito e open source · Alpha",
    "lead": "Crie seu mundo. Dê vida a ele.",
    "intro": "Uma mesa virtual gratuita e de código aberto para criar mapas interativos, explorar mundos e realizar sessões de RPG de mesa. Hospedada por você. Do seu jeito.",
    "download": "Baixar versão Alpha",
    "explore": "Explore o Map Builder",
    "notes": "Versão disponível",
    "documentation": "Documentação",
    "downloadHint": "0.4.1 Alpha · Launcher gráfico para Windows, Linux e macOS",
    "systemHint": "Seu jogo, suas ferramentas · Sistemas independentes, módulos e fichas PDF",
    "panelLabel": "Tudo começa na sua mesa",
    "panelAria": "Sua campanha com o Gravewright",
    "pillars": [
      [
        "Dê vida à cena",
        "Crie a atmosfera com iluminação, névoa, áudio e efeitos visuais."
      ],
      [
        "Tenha os personagens por perto",
        "Use as fichas próprias do seu sistema ou traga um PDF conhecido."
      ],
      [
        "Prepare a próxima sessão",
        "Organize missões, diários e planos da campanha antes de entrar na mesa."
      ],
      [
        "Deixe a mesa com a sua cara",
        "Hospede suas campanhas e escolha os sistemas e módulos que combinam com seu grupo."
      ]
    ],
    "aboutLabel": "Uma mesa, muitas formas de jogar",
    "aboutTitle": "Prepare a história por trás do mapa.",
    "aboutCopy": "Diários, missões, relógios de progresso, pistas e mapas mentais compartilham os registros da campanha. Planeje a sessão, organize seus arquivos e prepare as descobertas dos jogadores.",
    "features": [
      [
        "Revele o mundo no seu ritmo",
        "Prepare cenas com paredes, iluminação e névoa e escolha o que o grupo pode ver."
      ],
      [
        "Dê espaço aos personagens",
        "Abra as fichas do sistema, tenha os recursos por perto e envie as rolagens direto para o chat."
      ],
      [
        "Dê um lugar às descobertas",
        "Mantenha diários, missões e materiais junto dos lugares e pessoas da campanha."
      ],
      [
        "Continue na mesa",
        "Role dados, toque áudio, compre cartas e acompanhe o combate sem trocar de aplicativo."
      ]
    ],
    "experienceLabel": "Gravewright em ação · Capturas reais do aplicativo",
    "experienceTitle": "Da semente a um mapa para jogar.",
    "experienceCopy": "Veja a gravação preservada do Map Builder real da 0.4.0: entradas externas, luzes, Objetos Inteligentes, água da floresta e desfazer. O download acrescenta as ferramentas da 0.4.1 descritas abaixo; este vídeo mantém sua versão original. Interface em inglês, legendas em inglês e português e dados fictícios.",
    "galleryTitle": "Outro mundo para explorar",
    "galleryCopy": "Amplie a cena de batalha preservada de The Dragon’s Legacy.",
    "roles": [
      [
        "Para o mestre",
        "Tenha a próxima cena pronta",
        "Prepare encontros, organize as anotações da campanha e revele a cena certa quando o grupo chegar."
      ],
      [
        "Para os jogadores",
        "Ocupe seu lugar na história",
        "Entre na mesa hospedada pelo mestre usando o navegador, abra sua ficha e jogue com o grupo."
      ],
      [
        "Para a campanha",
        "Continue de onde parou",
        "Mantenha personagens, lugares e descobertas compartilhadas juntos entre as sessões."
      ]
    ],
    "sheetsLabel": "Seus personagens à mão",
    "sheetsTitle": "A ficha que combina com seu jogo.",
    "sheetsCopy": "Traga um PDF conhecido com o Gravewright PDF System, mesmo sem campos editáveis, ou escolha um sistema compatível com fichas próprias. Vincule valores às barras dos tokens e a rolagens salvas e use as mesmas fichas na mesa ou no gestor da campanha.",
    "sheetOptions": [
      [
        "Seu próprio PDF",
        "Desenhe campos de texto, número, checkbox e texto multilinha sobre o PDF. Dê dois cliques em um campo para configurar barras de token ou uma fórmula de dados com exemplos prontos."
      ],
      [
        "Fichas do sistema",
        "Os sistemas instalados podem oferecer fichas próprias de personagens, criaturas e itens, com as regras e automações compatíveis."
      ]
    ],
    "releaseLabel": "A nova Alpha",
    "releaseTitle": "Dê forma ao mapa. Abra espaço para a história.",
    "releaseCopy": "O Gravewright 0.4.1 amplia o Map Builder com salas em um arraste, terrenos procedurais orgânicos e 985 imagens opcionais em vista superior. Um editor mais flexível mantém ferramentas e coleções à mão.",
    "releaseFeatures": [
      [
        "Salas com mais formas",
        "Desenhe salas retangulares, circulares, ovais, triangulares, hexagonais ou octogonais com materiais de chão e parede separados. Ajuste objetos proporcionalmente ou espalhe-os com spray e espaçamento."
      ],
      [
        "Um editor que acompanha seu trabalho",
        "Recolha cada painel, foque no mapa com Tab e agrupe ajustes avançados. Navegue por favoritos, imagens recentes e prévias maiores. Defina tamanhos iniciais e filtre materiais procedurais por coleção."
      ],
      [
        "Terrenos naturais, espaços utilizáveis",
        "Gere túneis curvos, ruas conectadas e florestas com trilhas livres. A capacidade acompanha as dimensões e o tipo de mapa; personalize o fundo com configurações próprias de cada ambiente."
      ],
      [
        "Arte vista de cima, com créditos",
        "Instale 985 imagens opcionais em 22 grupos, com fontes e licenças. Módulos compatíveis podem fornecer pacotes de imagens creditadas; as cópias ficam na biblioteca da campanha."
      ]
    ],
    "installLabel": "Comece sua campanha",
    "installTitle": "Sua primeira mesa está a poucos passos.",
    "installCopy": "Escolha o ZIP completo para seu sistema operacional, extraia numa pasta gravável e abra o Gravewright. O launcher gráfico prepara a instalação e inicia o VTT no navegador.",
    "steps": [
      [
        "Baixe o pacote da sua plataforma",
        "Escolha Windows x64, Linux x64, macOS Apple Silicon ou macOS Intel. Extraia o ZIP inteiro e mantenha o launcher junto aos arquivos da aplicação."
      ],
      [
        "Abra o Gravewright",
        "Execute Gravewright.exe, o AppImage incluído ou Gravewright.app. Escolha Preparar e iniciar; o primeiro preparo precisa de internet."
      ],
      [
        "Crie sua primeira mesa",
        "Crie a conta de administrador no navegador e prepare sua campanha. Mantenha o launcher aberto durante a sessão e pare o VTT por ele ao terminar."
      ]
    ],
    "requirement": "Windows x64 · Linux x64 (glibc 2.35+ / FUSE) · macOS 13.5+ · Navegador com WebGL",
    "localTitle": "Pronto para convidar o grupo?",
    "localCopy": "O launcher inicia a mesa no seu computador. Para jogadores pela rede ou internet, siga o guia de hospedagem para configurar o acesso.",
    "deployment": "Prepare uma mesa compartilhada",
    "runnerGuide": "Guias do launcher e das plataformas",
    "sourceLabel": "Outras formas de hospedar",
    "sourceTitle": "Execute do seu jeito.",
    "sourceCopy": "Prefere um servidor ou uma cópia do código? Use Python 3.14 ou superior e uv. Os comandos abaixo usam um shell POSIX e preservam sua configuração existente.",
    "sourceHeader": "Terminal · instalação pelo código",
    "copy": "Copiar",
    "copied": "Copiado",
    "selected": "Selecionado",
    "copiedMessage": "Comandos copiados.",
    "selectedMessage": "Área de transferência indisponível. Comandos selecionados para copiar manualmente.",
    "extensionsLabel": "Uma mesa universal, feita por você",
    "extensionsTitle": "Seu sistema. Suas ferramentas. Sua forma de jogar.",
    "extensionsCopy": "O Gravewright oferece a mesa virtual. Sistemas independentes trazem fichas e regras de cada jogo; módulos acrescentam ferramentas como traduções e dados 3D. Use um sistema compatível ou PDFs mapeados para o jogo do grupo e crie suas extensões com a API documentada.",
    "systemLabel": "Exemplo de sistema opcional · Disponível no Marketplace",
    "systemTitle": "DnD 5e SRD",
    "systemVersion": "0.2.2",
    "systemCopy": "DnD 5e SRD é um dos sistemas independentes que você pode instalar no Gravewright. Ele acrescenta fichas próprias, compêndios licenciados e automações compatíveis com as regras de 2014 e 2024.",
    "systemFacts": [
      [
        "2.535 + 647",
        "Itens e monstros"
      ],
      [
        "22",
        "Compêndios"
      ],
      [
        "2014 / 2024",
        "Regras selecionáveis"
      ]
    ],
    "systemNote": "DnD 5e SRD 0.2.2 inclui 2.535 itens e 647 monstros em 22 compêndios. O VTT 0.3.8 organiza o conteúdo por edição e oferece iniciativa em lote. A versão também corrige automações de armadura, pontos de vida e equipamentos. Instale a 0.2.2 em Sistemas e selecione-a nas Extensões da mesa. Compatível com os VTTs publicados 0.2.3 e 0.3.7 pelos fluxos existentes. Os compêndios continuam em inglês; importações para a biblioteca são exclusivas do mestre.",
    "systemAction": "Conheça o DnD 5e SRD",
    "systemDownload": "Baixar a versão 0.2.2",
    "swadeLabel": "Pacote de compatibilidade opcional · Disponível no Marketplace",
    "swadeDetails": "Conheça as fichas, os modelos de itens e as automações",
    "swadeCopy": "A versão 0.1.4 deixa as fichas mais compactas e usa os tipos Carta Selvagem e Extra. O mestre escolhe o tipo ao criar o personagem; o setup da ficha não oferece mais esse seletor. O pacote mantém seus 13 modelos vazios de itens e as automações de SWADE.",
    "swadeFacts": [
      [
        "13",
        "Modelos vazios de itens"
      ],
      [
        "3",
        "Estilos de baralho de ação"
      ],
      [
        "en / pt-BR / es",
        "Idiomas da interface"
      ]
    ],
    "swadeNote": "O pacote não inclui compêndios nem textos do livro. Instale a versão 0.1.4 como um único pacote em Sistemas e selecione-o para a mesa. O mestre conduz as automações de combate pela mesa. Inglês está disponível por padrão; português e espanhol usam o Translator. Confira os requisitos do host no guia de instalação do pacote; sua configuração ainda documenta o VTT 0.2.3.",
    "swadeAction": "Conheça o pacote SWADE",
    "swadeDownload": "Baixar a versão 0.1.4",
    "extensionCards": [
      [
        "Translator",
        "0.1.4",
        "Escolha inglês, português brasileiro ou espanhol para a interface. A versão 0.1.4 inclui os novos controles de cenas, tokens, Builder e shaders. A API oficial de tradução também atende sistemas e módulos compatíveis.",
        "https://github.com/Gravewright/marketplace/releases/tag/gravewright.translator-v0.1.4"
      ],
      [
        "Gravewright 3D Dice",
        "0.1.1",
        "Veja as rolagens compatíveis em dados 3D e personalize suas cores, textos e aparência.",
        "https://github.com/Gravewright/Gravewright-3D-Dice"
      ]
    ],
    "extensionAction": "Conheça o módulo",
    "licenseTitle": "Open source, com espaço para criadores independentes.",
    "licenseCopy": "O núcleo do Gravewright usa GPL-3.0-only com uma permissão para módulos independentes. Módulos escritos de forma independente podem usar qualquer licença, inclusive proprietária. Consulte os termos completos na política de licenciamento.",
    "api": "Conheça a API de integração",
    "modules": "Crie um módulo",
    "marketplace": "Conheça o Marketplace",
    "licensing": "Leia a política de licenciamento",
    "faqLabel": "Antes de começar",
    "faqTitle": "Conheça sua nova mesa.",
    "faq": [
      [
        "Posso usar o Gravewright em uma campanha longa?",
        "Não recomendamos esse uso durante o Alpha. Funcionalidades, interfaces, estruturas de dados e compatibilidade podem mudar entre versões. Use para experimentar, testar e realizar one-shots; faça backup antes de atualizar."
      ],
      [
        "Quais sistemas de RPG posso usar?",
        "O Gravewright é um VTT universal. Use uma extensão de sistema compatível para ter fichas e automações próprias ou mapeie fichas PDF para o jogo do grupo. O suporte às regras depende do sistema instalado."
      ],
      [
        "O Gravewright é gratuito?",
        "Sim. O Gravewright é gratuito e open source. Você hospeda sua instalação e mantém o controle dos arquivos da campanha. Módulos de terceiros têm suas próprias licenças e condições."
      ],
      [
        "Como os jogadores entram?",
        "Os jogadores acessam um servidor compartilhado pelo navegador. O Runner inicia localmente no Windows, Linux ou macOS; siga o guia de hospedagem para disponibilizar sua instalação ao grupo."
      ],
      [
        "Posso usar a interface em português ou espanhol?",
        "Instale o Translator 0.1.4 pelo Marketplace e ative seus idiomas. Cada usuário pode escolher inglês, português brasileiro ou espanhol; categorias, tags e busca por tags do Marketplace seguem essa escolha. Documentos e textos escritos pelo grupo mantêm o idioma original."
      ],
      [
        "Onde ficam minhas campanhas?",
        "As campanhas ficam no seu host. A instalação portátil padrão guarda o banco de dados e a mídia enviada na pasta do aplicativo; você pode configurar outros locais. Encerre o Runner e faça backup do banco, da mídia, das configurações e das extensões instaladas antes de atualizar."
      ],
      [
        "A 0.4.1 já está disponível para baixar?",
        "Sim. O Gravewright 0.4.1 Alpha está disponível em ZIPs completos por plataforma, com launcher gráfico, e em ZIP de código-fonte. Faça backup conjunto de .env, data e extensões locais, preserve as migrações existentes e siga o guia de atualização. A migração 0016_mapasset_builder_metadata preserva tipos, coleções, famílias e créditos das imagens importadas. Recarregue as abas conectadas após atualizar."
      ],
      [
        "O que posso criar com o Map Builder?",
        "Pinte mapas, alinhe e agrupe objetos, salve modelos reutilizáveis e adicione paredes, portas, luzes e efeitos. Dê às imagens enviadas seus próprios nós e áreas de ativação, controle parâmetros de shaders e ensaie como jogador. Gere uma cena exclusiva do mestre ou atualize a cena vinculada quando estiver pronto e ative-a para os jogadores separadamente."
      ],
      [
        "Posso importar um mapa que já tenho?",
        "Sim. Importe uma imagem pronta como fundo do Builder e adicione seus objetos e comportamentos. Importe Universal VTT no Builder para criar uma cena nativa vinculada e um projeto editável ou importe por Cenas e adote depois. A geometria compatível continua editável; a arte achatada permanece um único fundo. A exportação usa a cena nativa salva, não um rascunho não publicado do projeto."
      ],
      [
        "Posso jogar com o DnD 5e SRD?",
        "DnD 5e SRD 0.2.2 inclui 2.535 itens e 647 monstros em 22 compêndios. O VTT 0.3.8 organiza o conteúdo por edição e oferece iniciativa em lote. A versão também corrige automações de armadura, pontos de vida e equipamentos. Instale a 0.2.2 em Sistemas e selecione-a nas Extensões da mesa. Compatível com os VTTs publicados 0.2.3 e 0.3.7 pelos fluxos existentes. Os compêndios continuam em inglês; importações para a biblioteca são exclusivas do mestre."
      ],
      [
        "Como instalo o pacote de compatibilidade Savage Worlds?",
        "Obtenha a versão 0.1.4 em Sistemas e selecione-a para sua mesa, seguindo o guia de instalação e os requisitos do host do pacote. Esse guia ainda documenta o VTT 0.2.3. Fichas, modelos de itens, arquivos e automações pertencem ao mesmo pacote de sistema; não há módulo separado de regras."
      ],
      [
        "Posso adicionar meus próprios sistemas e módulos?",
        "Sim. O Gravewright aceita sistemas e módulos personalizados com APIs documentadas. Instale extensões de criadores em quem confia; módulos de navegador executam dentro da página da mesa."
      ]
    ],
    "contributeLabel": "Feito com a comunidade",
    "contributeTitle": "Ajude a preparar a próxima sessão.",
    "contributeCopy": "Conte como o Gravewright funciona na sua mesa. Compartilhe uma ideia, relate um problema ou ajude com traduções, acessibilidade e documentação. Desenvolvedores também podem contribuir com o núcleo ou criar seus próprios módulos.",
    "contribute": "Como participar",
    "issues": "Enviar feedback",
    "security": "Política de segurança",
    "finalLabel": "Experimente as ferramentas. Ajude a construir seu futuro.",
    "finalTitle": "Explore o que seu mundo pode se tornar.",
    "footer": "Uma mesa virtual universal para os mundos que você cria.",
    "top": "Voltar ao topo",
    "mediaSoon": "Prévia em breve",
    "image": "Imagem",
    "video": "Vídeo",
    "videoFallback": "Seu navegador não consegue reproduzir este vídeo.",
    "videoDownload": "Baixar o vídeo",
    "transcript": "Ler a transcrição",
    "musicCredit": "Música",
    "systemDetails": "Veja este sistema opcional em uso",
    "builderLabel": "Map Builder · Novidades da 0.4.1",
    "builderTitle": "Faça seu mundo reagir.",
    "builderCopy": "Pinte um mapa, importe uma imagem pronta ou traga a geometria de um Universal VTT. Alinhe e agrupe objetos, salve modelos reutilizáveis e dê às suas imagens comportamentos de Objetos Inteligentes, áreas de ativação e controle de shaders. Ensaie como jogador antes de gerar ou atualizar a cena vinculada; o projeto é salvo automaticamente durante a preparação.",
    "builderSteps": [
      [
        "Construa ou gere seu mapa",
        "Desenhe uma sala com chão e paredes, pinte terrenos ou escolha entre doze tipos de mapas procedurais. Defina materiais, dimensões e recursos opcionais, visualize e aplique o resultado numa alteração que pode ser desfeita."
      ],
      [
        "Escolha um modelo ou conecte os nós",
        "Comece com um modelo de comportamento ou dê dois cliques em uma imagem enviada para editar seus nós. Conecte interações e eventos de área a portas, luzes, shaders e recursos da campanha e ensaie como jogador antes de jogar."
      ],
      [
        "Leve para a mesa",
        "Gere uma cena exclusiva do mestre ou atualize a cena vinculada. Reabra o Builder ou volte à sua aba para importar edições compatíveis da cena; ative-a para os jogadores separadamente quando estiver pronto."
      ]
    ],
    "builderGuide": "Abra o guia do Map Builder",
    "builderImportGuide": "Importe e exporte Universal VTT",
    "builderViewFull": "Ver captura completa",
    "runnerGuides": [
      [
        "Launcher",
        "launcher.md"
      ],
      [
        "Windows",
        "windows-runner.md"
      ],
      [
        "Linux",
        "linux-runner.md"
      ],
      [
        "macOS",
        "macos-runner.md"
      ]
    ],
    "releaseGuides": [
      [
        "Launcher gráfico",
        "launcher"
      ],
      [
        "Map Builder procedural",
        "map-builder"
      ],
      [
        "MCP e ComfyUI",
        "mcp"
      ],
      [
        "Atualização e recuperação",
        "upgrading"
      ]
    ],
    "releaseMediaTitle": "Por dentro do Gravewright 0.3.2"
  }
};
