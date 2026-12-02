// Small UI behaviour: mobile menu, header border after scroll, price tabs, demo form guard. Content works without it.
const header = document.querySelector<HTMLElement>("[data-header]");
const menu = document.querySelector<HTMLElement>("[data-menu]");
const menuBtn = document.querySelector<HTMLButtonElement>("[data-menu-btn]");

function setMenu(open: boolean): void {
  if (!menu || !menuBtn) return;
  menu.classList.toggle("is-open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
}
menuBtn?.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
menu?.addEventListener("click", (e) => { if ((e.target as HTMLElement).closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menuBtn?.getAttribute("aria-expanded") === "true") { setMenu(false); menuBtn.focus(); }
});

if (header) {
  const onScroll = (): void => { header.classList.toggle("is-scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// Price tabs (#vartist): without scripts every table is shown with its own heading.
document.querySelectorAll<HTMLElement>("[data-tabs]").forEach((root) => {
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>("[role='tab']"));
  const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls") ?? ""));
  const bar = root.querySelector<HTMLElement>("[data-tab-bar]");
  const place = (tab: HTMLButtonElement): void => {
    if (!bar) return;
    bar.style.setProperty("--x", `${tab.offsetLeft}px`);
    bar.style.setProperty("--w", String(tab.offsetWidth));
  };
  const select = (i: number, focus = false): void => {
    tabs.forEach((t, j) => {
      const on = i === j;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      const p = panels[j];
      if (p) { p.hidden = !on; p.classList.toggle("is-shown", on); }
    });
    place(tabs[i]);
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(i));
    t.addEventListener("keydown", (e) => {
      const k = e.key;
      if (k === "ArrowRight" || k === "ArrowLeft" || k === "Home" || k === "End") {
        e.preventDefault();
        const n = k === "Home" ? 0 : k === "End" ? tabs.length - 1 : (i + (k === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
        select(n, true);
      }
    });
  });
  root.classList.add("is-ready");
  select(0);
  window.addEventListener("resize", () => { const cur = tabs.find((t) => t.getAttribute("aria-selected") === "true"); if (cur) place(cur); });
});

// Demo form: there is no online submission yet — never imitate success.
document.querySelectorAll<HTMLFormElement>("form[data-demo-form]").forEach((f) => f.addEventListener("submit", (e) => e.preventDefault()));
