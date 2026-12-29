// Release notes mirrored from the documented host revision.
export const release052 = {
  "slug": "release-0-5-2",
  "group": "start",
  "sourcePaths": [
    "docs/releases/0.5.2.md"
  ],
  "related": [
    "release-0-5-1",
    "release-0-5-0",
    "backups-updates"
  ],
  "en": {
    "title": "Gravewright 0.5.2: all changes",
    "summary": "Character sheets open over HTTP on the local network or a VPN, with no browser flag.",
    "body": "\n\n### Corrected over HTTP\n\nBrowsers remove some functions from pages opened with `http://` at any address other than `localhost`. The table depended on them, so on a local network or a VPN:\n\n- **Character sheets.** Every system stopped while starting and the window showed \"Character sheet unavailable\".\n- **Rolls and other actions** that need an identifier failed.\n- **Map Builder** could not save a project.\n- **Copy** buttons, such as the one for the invitation code, did nothing.\n\nAll of them now work, in every system and module, with no change to the packages. Whoever turned on `chrome://flags/#unsafely-treat-insecure-origin-as-secure` in Chrome for the table can turn it off.\n\nHTTP does not encrypt what travels on the network. Over the internet, without a VPN, use HTTPS. See [deployment](docs:deployment).\n\n### Updating\n\n- Only the computer that runs Gravewright needs the update. Players reload the page.\n- There are no database migrations, new dependencies or new texts to translate. Translator 0.2.0 stays current.\n- Installations on 0.4.1 or later can use the compatible update in the native application or Administration. Back up first and reload open table tabs afterwards. Installations on 0.4.0 or earlier still require the complete platform package.\n- Use the complete native Windows, Linux or matching macOS package for a new installation. The `*-django.zip` is the internal updater payload, not a standalone installer. See [upgrading and recovery](docs:upgrading).\n\n### Known limits\n\n- The limits listed in the [0.5.1 notes](wiki:release-0-5-1) remain.\n"
  },
  "pt": {
    "title": "Gravewright 0.5.2: todas as mudanças",
    "summary": "As fichas abrem por HTTP na rede local ou em uma VPN, sem flag no navegador.",
    "body": "\n\n### Corrigido em HTTP\n\nO navegador remove algumas funções das páginas abertas com `http://` em qualquer endereço diferente de `localhost`. A mesa dependia delas; por isso, em uma rede local ou VPN:\n\n- **Fichas de personagem.** Todo sistema parava ao iniciar e a janela mostrava \"Ficha de personagem indisponível\".\n- **Rolagens e outras ações** que precisam de um identificador falhavam.\n- **Map Builder** não conseguia salvar um projeto.\n- **Botões de copiar**, como o do código de convite, não faziam nada.\n\nTudo isso agora funciona, em todos os sistemas e módulos, sem mudança nos pacotes. Quem ligou `chrome://flags/#unsafely-treat-insecure-origin-as-secure` no Chrome por causa da mesa pode desligar.\n\nO HTTP não criptografa o que passa pela rede. Pela internet, sem VPN, use HTTPS. Veja [implantação](docs:deployment).\n\n### Atualização\n\n- Só o computador que roda o Gravewright precisa da atualização. Os jogadores recarregam a página.\n- Não há migrações de banco, dependências novas nem textos novos a traduzir. O Translator 0.2.0 continua atual.\n- Instalações na 0.4.1 ou posterior podem usar a atualização compatível no aplicativo nativo ou na Administração. Faça backup antes e recarregue as abas abertas da mesa depois. Instalações na 0.4.0 ou anterior ainda exigem o pacote completo da plataforma.\n- Use o pacote nativo completo de Windows, Linux ou da arquitetura correta do macOS para uma instalação nova. O `*-django.zip` é o payload interno do atualizador, não um instalador independente. Veja [atualização e recuperação](docs:upgrading).\n\n### Limites conhecidos\n\n- Continuam os limites listados nas [notas da 0.5.1](wiki:release-0-5-1).\n"
  }
};
