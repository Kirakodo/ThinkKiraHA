// Zeigt die ThinkKira-Oberfläche im Menü von Home Assistant. Sie läuft in einem eigenen Rahmen, damit sich die Gestaltung von
// Home Assistant und ThinkKira nicht vermischt, und fragt über window.parent.thinkkiraHass() mit der Anmeldung dieser Seite.
class ThinkKiraPanel extends HTMLElement {
  set hass(hass) {
    this._hass = hass;
    window.thinkkiraHass = () => this._hass;
    this._zeigen();
  }
  set narrow(schmal) {
    this._schmal = schmal;
    this._zeigen();
  }
  set panel(panel) {
    this._seite = panel.config.seite;
    this._zeigen();
  }
  _zeigen() {
    if (!this._hass || !this._seite) return;
    if (!this._rahmen) {
      if (!localStorage.getItem("tk-lang")) localStorage.setItem("tk-lang", (this._hass.language || "de").startsWith("de") ? "de" : "en");
      const wurzel = this.attachShadow({ mode: "open" });
      wurzel.innerHTML = `<style>
        :host { display: flex; flex-direction: column; height: 100vh; height: 100dvh; box-sizing: border-box; padding-bottom: var(--safe-area-inset-bottom, 0px); background: #0a0e16; }
        header { display: none; align-items: center; gap: 8px; height: 48px; flex: none; padding: 0 4px; color: #e6f0ff; font: 500 18px system-ui, sans-serif; }
        :host([schmal]) header { display: flex; }
        button { width: 44px; height: 44px; border: 0; background: none; color: inherit; cursor: pointer; }
        iframe { flex: 1; width: 100%; border: 0; min-height: 0; }
      </style>
      <header><button type="button"><svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg></button>ThinkKira</header>
      <iframe title="ThinkKira"></iframe>`;
      const knopf = wurzel.querySelector("button");
      knopf.setAttribute("aria-label", this._hass.localize?.("ui.sidebar.sidebar_toggle") || "Menü");
      knopf.addEventListener("click", () => this.dispatchEvent(new CustomEvent("hass-toggle-menu", { bubbles: true, composed: true })));
      this._rahmen = wurzel.querySelector("iframe");
      this._rahmen.src = this._seite;
    }
    this.toggleAttribute("schmal", !!this._schmal);
  }
}
customElements.define("thinkkira-panel", ThinkKiraPanel);
