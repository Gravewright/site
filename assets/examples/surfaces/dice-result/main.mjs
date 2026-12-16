// Original documentation example. License: MIT. Target: Gravewright 0.4.2, SDK 1.x.
export default {
  start({ api, styles }) {
    styles.use("styles.css");
    api.i18n.register({
      "en": {
        "Total": "Total",
        "Refresh": "Refresh",
        "Loading…": "Loading…",
        "Error: {code}": "Error: {code}",
        "Confirmed roll summary": "Confirmed roll summary"
      },
      "pt-BR": {
        "Total": "Total",
        "Refresh": "Atualizar",
        "Loading…": "Carregando…",
        "Error: {code}": "Erro: {code}",
        "Confirmed roll summary": "Resumo da rolagem confirmada"
      }
    });
  },
  register({ register }) {
    register("dice.result", { mode: "augment", mount: this.mount });
  },
  async mount({ root, context, api, storage, viewport, events, signal, onDispose }) {
    const el = (tag, text) => {
      const node = root.ownerDocument.createElement(tag);
      if (text !== undefined) node.textContent = text;
      return node;
    };
    const t = (key, params) => api.i18n.t(key, params);
    const panel = el("section"); panel.className = "gw-example";
    const heading = el("h3", t("Confirmed roll summary"));
    const output = el("pre"); output.setAttribute("role", "status");
    panel.append(heading, output); root.append(panel);
    onDispose(() => panel.remove());
    const report = error => {
      if (!signal.aborted) output.textContent = t("Error: {code}", { code: error.code ?? "unavailable" });
    };
    const rows = context.roll.batch ?? [context.roll];
    output.textContent = rows.map(row => (row.expression ?? context.roll.expression) + " · " + t("Total") + ": " + String(row.result?.total ?? row.total ?? "—")).join("\n");
  },
  stop() {
    // Mount and module lifetimes already dispose styles, catalogs and subscriptions.
  }
};
