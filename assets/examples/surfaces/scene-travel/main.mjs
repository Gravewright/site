// Original documentation example. License: MIT. Target: Gravewright 0.5.0, SDK 1.x.
export default {
  start({ api, styles }) {
    styles.use("styles.css");
    api.i18n.register({
      "en": {
        "Day {day} · {days} days traveled · {count} stretches": "Day {day} · {days} days traveled · {count} stretches",
        "Travel is off": "Travel is off",
        "Refresh": "Refresh",
        "Loading…": "Loading…",
        "Error: {code}": "Error: {code}",
        "Journey summary": "Journey summary"
      },
      "pt-BR": {
        "Day {day} · {days} days traveled · {count} stretches": "Dia {day} · {days} dias de viagem · {count} trechos",
        "Travel is off": "A viagem está desligada",
        "Refresh": "Atualizar",
        "Loading…": "Carregando…",
        "Error: {code}": "Erro: {code}",
        "Journey summary": "Resumo da jornada"
      }
    });
  },
  register({ register }) {
    register("scene.travel", { mode: "augment", mount: this.mount });
  },
  async mount({ root, context, api, storage, viewport, events, signal, onDispose }) {
    const el = (tag, text) => {
      const node = root.ownerDocument.createElement(tag);
      if (text !== undefined) node.textContent = text;
      return node;
    };
    const t = (key, params) => api.i18n.t(key, params);
    const panel = el("section"); panel.className = "gw-example";
    const heading = el("h3", t("Journey summary"));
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
        const value = await api.maps.travel({}, { signal });
        if (signal.aborted || current !== ticket) return;
        output.textContent = value.enabled ? t("Day {day} · {days} days traveled · {count} stretches", { day: value.day, days: value.log.reduce((sum, entry) => sum + (entry.days ?? 0), 0), count: value.log.length }) : t("Travel is off");
      } catch (error) { if (current === ticket) report(error); }
    };
    const refreshButton = el("button", t("Refresh")); refreshButton.type = "button";
    panel.append(refreshButton);
    refreshButton.addEventListener("click", () => void refresh(), { signal });
    onDispose(api.events.on("maps.layersChanged", () => void refresh()));

    await refresh();
  },
  stop() {
    // Mount and module lifetimes already dispose styles, catalogs and subscriptions.
  }
};
