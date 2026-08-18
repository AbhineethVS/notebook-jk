import { MODELS, type ModelId } from "../shared/models.js";
import { getSelectedModel, setSelectedModel } from "../shared/storage.js";
import { setSessionModel } from "../shared/session.js";

const HOST_ID = "njk-picker-host";

const css = `
:host {
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
  align-self: center;
  margin: 0 4px 0 8px;
  vertical-align: middle;
  font-family: "Google Sans", "Segoe UI", system-ui, sans-serif;
}
.wrap { position: relative; display: inline-flex; align-items: center; gap: 6px; }
button.njk-toggle {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 36px;
  padding: 0 10px;
  border: 0;
  border-radius: 18px;
  background: transparent;
  color: #e3e3e3;
  font: 500 13px/1 inherit;
  cursor: pointer;
  white-space: nowrap;
}
button.njk-toggle:hover { background: rgb(255 255 255 / 8%); }
.njk-caret { font-size: 10px; opacity: 0.7; }
.njk-menu {
  display: none;
  position: absolute;
  left: 0;
  right: auto;
  bottom: calc(100% + 6px);
  min-width: 8rem;
  padding: 4px;
  border-radius: 10px;
  background: #1e1f20;
  box-shadow: 0 8px 24px rgb(0 0 0 / 45%);
  z-index: 2147483647;
}
.njk-menu.open { display: block; }
.njk-menu button {
  display: block;
  width: 100%;
  padding: 8px 10px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: #e3e3e3;
  font: 500 13px/1 inherit;
  text-align: left;
  cursor: pointer;
}
.njk-menu button[aria-selected="true"] { background: rgb(168 199 250 / 18%); }
.njk-menu button:hover { background: rgb(255 255 255 / 8%); }
.njk-status {
  font-size: 11px;
  color: #c4c7c5;
  max-width: 11rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.njk-status[data-kind="loading"] { color: #a8c7fa; }
.njk-status[data-kind="error"] { color: #f2b8b5; }
`;

function labelFor(id: ModelId): string {
  return MODELS.find((model) => model.id === id)?.label ?? "Gemini";
}

export function pickerHostId(): string {
  return HOST_ID;
}

export function setPickerStatus(message: string, kind: "idle" | "loading" | "ok" | "error"): void {
  const host = document.getElementById(HOST_ID);
  const status = host?.shadowRoot?.querySelector(".njk-status");
  if (!(status instanceof HTMLElement)) {
    return;
  }
  status.textContent = message;
  status.dataset.kind = kind;
}

export function mountPicker(host: HTMLElement): void {
  if (host.shadowRoot) {
    return;
  }

  const shadow = host.attachShadow({ mode: "open" });
  shadow.innerHTML = `
    <style>${css}</style>
    <div class="wrap">
      <button type="button" class="njk-toggle" aria-haspopup="listbox" aria-expanded="false">
        <span class="njk-label">Gemini</span>
        <span class="njk-caret" aria-hidden="true">▾</span>
      </button>
      <div class="njk-menu" role="listbox"></div>
      <span class="njk-status" data-kind="idle"></span>
    </div>
  `;

  const toggleNode = shadow.querySelector(".njk-toggle");
  const labelNode = shadow.querySelector(".njk-label");
  const menuNode = shadow.querySelector(".njk-menu");
  if (!(toggleNode instanceof HTMLButtonElement) || !(labelNode instanceof HTMLElement) || !(menuNode instanceof HTMLElement)) {
    return;
  }
  const toggleBtn: HTMLButtonElement = toggleNode;
  const labelEl: HTMLElement = labelNode;
  const menuEl: HTMLElement = menuNode;

  let selected: ModelId = "gemini";

  function renderMenu(): void {
    menuEl.replaceChildren();
    for (const model of MODELS) {
      const option = document.createElement("button");
      option.type = "button";
      option.role = "option";
      option.dataset.id = model.id;
      option.setAttribute("aria-selected", String(model.id === selected));
      option.textContent = model.label;
      menuEl.append(option);
    }
  }

  function apply(id: ModelId): void {
    selected = id;
    setSessionModel(id);
    labelEl.textContent = labelFor(id);
    renderMenu();
  }

  function setOpen(open: boolean): void {
    menuEl.classList.toggle("open", open);
    toggleBtn.setAttribute("aria-expanded", String(open));
  }

  toggleBtn.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    setOpen(!menuEl.classList.contains("open"));
  });

  menuEl.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }
    const id = target.dataset.id;
    if (id !== "gemini" && id !== "gpt") {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    apply(id);
    void setSelectedModel(id).catch(() => {
      /* extension reloaded; refresh the tab */
    });
    setOpen(false);
    console.log("[Notebook JK] model", id);
  });

  document.addEventListener(
    "click",
    (event) => {
      if (event.composedPath().includes(host)) {
        return;
      }
      setOpen(false);
    },
    true,
  );

  void getSelectedModel().then(apply).catch(() => {
    /* extension reloaded; refresh the tab */
  });
  renderMenu();
}
