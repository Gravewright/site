// Original documentation example. License: MIT. Target: Gravewright 0.4.5, SDK 1.x.
export default {
  start({ api, styles }) {
    styles.use("styles.css");
    api.i18n.register({
      "en": {
        "Unnamed token": "Unnamed token",
        "Visible markers": "Visible markers",
        "Can edit": "Can edit",
        "Read only": "Read only",
        "Refresh": "Refresh",
        "Loading…": "Loading…",
        "Error: {code}": "Error: {code}",
        "Token marker summary": "Token marker summary"
      },
      "pt-BR": {
        "Unnamed token": "Token sem nome",
        "Visible markers": "Marcadores visíveis",
        "Can edit": "Pode editar",
        "Read only": "Somente leitura",
        "Refresh": "Atualizar",
        "Loading…": "Carregando…",
        "Error: {code}": "Erro: {code}",
        "Token marker summary": "Resumo dos marcadores do token"
      }
    });
  },
  register({ register }) {
    register("token.conditions", { mode: "augment", mount: this.mount });
  },
  async mount({ root, context, api, storage, viewport, events, signal, onDispose }) {
    const el = (tag, text) => {
      const node = root.ownerDocument.createElement(tag);
      if (text !== undefined) node.textContent = text;
      return node;
    };
    const t = (key, params) => api.i18n.t(key, params);
    const panel = el("section"); panel.className = "gw-example";
    const heading = el("h3", t("Token marker summary"));
    const output = el("pre"); output.setAttribute("role", "status");
    panel.append(heading, output); root.append(panel);
    onDispose(() => panel.remove());
    const report = error => {
      if (!signal.aborted) output.textContent = t("Error: {code}", { code: error.code ?? "unavailable" });
    };
    let ticket = 0;
    const refresh = async () => {
      const current = ++ticket;
      try {
        const value = await api.tokens.get(context.tokenId, {}, { signal });
        if (signal.aborted || current !== ticket) return;
        output.textContent = `${context.token.name || t("Unnamed token")} · ${t("Visible markers")}: ${(value.conditions ?? []).length} · ${context.canEdit ? t("Can edit") : t("Read only")}`;
      } catch (error) { if (current === ticket) report(error); }
    };
    const refreshButton = el("button", t("Refresh")); refreshButton.type = "button";
    panel.append(refreshButton);
    refreshButton.addEventListener("click", () => void refresh(), { signal });
    onDispose(api.events.on("tokens.changed", () => void refresh()));

    await refresh();
  },
  stop() {
    // Mount and module lifetimes already dispose styles, catalogs and subscriptions.
  }
};
