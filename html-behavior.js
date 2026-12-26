// Optional progressive enhancement for the static examples only.
(() => {
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b?.closest(".ul-kit")) return;
    const modal = b.nextElementSibling;
    if (modal?.matches("dialog.ul-modal")) modal.showModal();
    if (b.matches(".ul-modal footer button")) b.closest("dialog").close();
    if (b.matches(".ul-tabs [role=tab]"))
      for (const t of b.parentElement.children) {
        const on = t === b;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      }
    if (b.matches(".ul-table th button")) {
      const th = b.parentElement,
        table = th.closest("table"),
        body = table.tBodies[0],
        j = th.cellIndex,
        asc = th.getAttribute("aria-sort") !== "ascending";
      for (const h of th.parentElement.cells)
        h.setAttribute("aria-sort", "none");
      th.setAttribute("aria-sort", asc ? "ascending" : "descending");
      for (const h of th.parentElement.cells) {
        const mark = h.querySelector("[aria-hidden]");
        if (mark) mark.textContent = h === th ? (asc ? "↑" : "↓") : "↕";
      }
      const rows = Array.from(body.rows);
      const value = (row) => row.cells[j].textContent;
      const numeric = rows.every(
        (row) =>
          value(row).trim() !== "" && Number.isFinite(Number(value(row))),
      );
      rows.sort((a, b) => {
        const x = value(a),
          y = value(b);
        return (
          (asc ? 1 : -1) *
          (numeric
            ? Number(x) - Number(y)
            : x.localeCompare(y, undefined, { numeric: true }))
        );
      });
      body.append(...rows);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (!e.target.matches(".ul-kit .ul-tabs [role=tab]")) return;
    const tabs = [...e.target.parentElement.children],
      i = tabs.indexOf(e.target),
      t = {
        Home: tabs[0],
        End: tabs.at(-1),
        ArrowLeft: tabs.at(i - 1),
        ArrowRight: tabs[(i + 1) % tabs.length],
      }[e.key];
    if (t instanceof HTMLElement) {
      e.preventDefault();
      t.focus();
      t.click();
    }
  });
  document.addEventListener("input", (e) => {
    const box = e.target.closest("[data-ul-search]");
    if (!box) return;
    let count = 0;
    for (const li of box.querySelectorAll("li")) {
      li.hidden = !li.textContent
        .toLowerCase()
        .includes(e.target.value.trim().toLowerCase());
      if (!li.hidden) count++;
    }
    box.querySelector("[role=status]").textContent = count + " results";
  });
})();
// Slider value, menu outside-click and toast dismissal for the static fragments.
(() => {
  document.addEventListener("input", (e) => {
    const box = e.target.closest(".ul-kit [data-ul-slider]");
    if (!box) return;
    const out = box.querySelector("output");
    out.textContent = e.target.value + (out.dataset.unit || "");
  });
  document.addEventListener("click", (e) => {
    for (const menu of document.querySelectorAll(".ul-kit .ul-menu[open]"))
      if (!menu.contains(e.target)) menu.open = false;
    const b = e.target.closest(".ul-kit .ul-toast > button");
    if (b) b.parentElement.hidden = true;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const menu = e.target.closest?.(".ul-kit .ul-menu[open]");
    if (menu) {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  });
})();
