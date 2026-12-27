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
// Combobox, command palette, date picker, file list, tooltip and popover for
// the static fragments. The React components carry the same behaviour.
(() => {
  const options = (box) =>
    [...box.querySelectorAll('[role="option"]')].filter(
      (o) => !o.hidden && !o.closest('[role="group"][hidden]'),
    );
  const mark = (input, list, i) => {
    const all = options(list);
    all.forEach((o, j) => o.setAttribute("aria-selected", String(j === i)));
    if (all[i]) {
      input.setAttribute("aria-activedescendant", all[i].id);
      all[i].scrollIntoView({ block: "nearest" });
    } else input.removeAttribute("aria-activedescendant");
  };
  const filter = (input, list) => {
    const q = input.value.trim().toLowerCase();
    for (const o of list.querySelectorAll('[role="option"]'))
      o.hidden = !o.textContent.toLowerCase().includes(q);
    for (const g of list.querySelectorAll('[role="group"]'))
      g.hidden = !g.querySelector('[role="option"]:not([hidden])');
    const none = list.querySelector('[role="status"]');
    if (none) none.hidden = options(list).length > 0;
    mark(input, list, 0);
    return options(list).length;
  };
  const listFor = (input) =>
    document.getElementById(input.getAttribute("aria-controls"));
  const isCombo = (el) => el?.matches?.('.ul-kit input[role="combobox"]');
  const show = (input, on) => {
    if (input.closest(".ul-command")) return;
    const list = listFor(input);
    list.hidden = !on || options(list).length === 0;
    input.setAttribute("aria-expanded", String(!list.hidden));
  };
  const choose = (input, option) => {
    const command = input.closest(".ul-command");
    if (command) return command.close();
    input.value = option.textContent;
    show(input, false);
  };
  document.addEventListener("input", (e) => {
    if (!isCombo(e.target)) return;
    filter(e.target, listFor(e.target));
    show(e.target, true);
  });
  document.addEventListener("focusin", (e) => {
    if (isCombo(e.target) && !e.target.closest(".ul-command")) {
      filter(e.target, listFor(e.target));
      show(e.target, true);
    }
  });
  document.addEventListener("focusout", (e) => {
    if (isCombo(e.target)) setTimeout(() => show(e.target, false), 120);
  });
  document.addEventListener("mousedown", (e) => {
    const o = e.target.closest('.ul-kit [role="option"]');
    if (!o) return;
    const input = document.querySelector(
      `[aria-controls="${o.closest('[role="listbox"]').id}"]`,
    );
    if (!input) return;
    e.preventDefault();
    choose(input, o);
  });
  document.addEventListener("keydown", (e) => {
    const t = e.target;
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      const dialog = document.querySelector(".ul-kit dialog.ul-command");
      if (dialog && !dialog.open) {
        e.preventDefault();
        dialog.showModal();
      }
      return;
    }
    if (isCombo(t)) {
      const list = listFor(t),
        all = options(list),
        i = all.findIndex((o) => o.getAttribute("aria-selected") === "true");
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        show(t, true);
        const n = all.length || 1;
        mark(t, list, (i + (e.key === "ArrowDown" ? 1 : n - 1) + n) % n);
      } else if (e.key === "Enter" && all[i] && (!list.hidden || t.closest(".ul-command"))) {
        e.preventDefault();
        choose(t, all[i]);
      } else if (e.key === "Escape" && !t.closest(".ul-command")) show(t, false);
      return;
    }
    if (e.key === "Escape") {
      const tip = t.closest?.(".ul-kit .ul-tip");
      if (tip) tip.dataset.dismissed = "";
      const pop = t.closest?.(".ul-kit .ul-popover[open]");
      if (pop) {
        pop.open = false;
        pop.querySelector("summary").focus();
      }
    }
    const day = t.closest?.(".ul-kit .ul-cal td button");
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (day && step) {
      e.preventDefault();
      const d = new Date(day.dataset.date + "T00:00:00Z");
      d.setUTCDate(d.getUTCDate() + step);
      renderMonth(day.closest(".ul-cal"), d.toISOString().slice(0, 10), true);
    }
  });
  document.addEventListener("mouseout", (e) => {
    const tip = e.target.closest?.(".ul-kit .ul-tip");
    if (tip && !tip.contains(e.relatedTarget)) delete tip.dataset.dismissed;
  });
  document.addEventListener("click", (e) => {
    if (e.target.closest(".ul-command-trigger")) {
      const dialog = e.target.closest(".ul-command-trigger").nextElementSibling;
      if (dialog && !dialog.open) dialog.showModal();
      const input = dialog?.querySelector("input");
      if (input) {
        input.value = "";
        filter(input, listFor(input));
      }
    }
    for (const pop of document.querySelectorAll(".ul-kit .ul-popover[open]"))
      if (!pop.contains(e.target)) pop.open = false;
    const nav = e.target.closest(".ul-kit .ul-cal-head button");
    if (nav) {
      const cal = nav.closest(".ul-cal"),
        [y, m] = cal.dataset.view.split("-").map(Number),
        next = new Date(Date.UTC(y, m - 1 + (nav === nav.parentElement.firstElementChild ? -1 : 1), 1));
      renderMonth(cal, next.toISOString().slice(0, 10), false);
    }
    const day = e.target.closest(".ul-kit .ul-cal td button");
    if (day) {
      const box = day.closest(".ul-date");
      box.querySelector("input").value = day.dataset.date;
      for (const b of day.closest("table").querySelectorAll("button"))
        b.setAttribute("aria-pressed", String(b === day));
      const pop = day.closest("details");
      pop.open = false;
      pop.querySelector("summary").focus();
    }
  });
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  function renderMonth(cal, focusDate, moveFocus) {
    const f = new Date(focusDate + "T00:00:00Z"),
      y = f.getUTCFullYear(),
      m = f.getUTCMonth(),
      title = `${MONTHS[m]} ${y}`,
      value = cal.closest(".ul-date").querySelector("input").value,
      pad = (new Date(Date.UTC(y, m, 1)).getUTCDay() + 6) % 7,
      count = new Date(Date.UTC(y, m + 1, 0)).getUTCDate(),
      body = cal.querySelector("tbody");
    cal.dataset.view = focusDate.slice(0, 7);
    cal.querySelector(".ul-cal-head strong").textContent = title;
    cal.querySelector("table").setAttribute("aria-label", title);
    body.textContent = "";
    let row;
    for (let i = 0; i < Math.ceil((pad + count) / 7) * 7; i++) {
      if (i % 7 === 0) row = body.insertRow();
      const cell = row.insertCell(),
        n = i - pad + 1;
      if (n < 1 || n > count) continue;
      const iso = new Date(Date.UTC(y, m, n)).toISOString().slice(0, 10),
        b = document.createElement("button");
      b.type = "button";
      b.dataset.date = iso;
      b.textContent = n;
      b.tabIndex = iso === focusDate ? 0 : -1;
      b.setAttribute("aria-pressed", String(iso === value));
      b.setAttribute("aria-label", `${n} ${title}`);
      cell.append(b);
    }
    if (moveFocus) body.querySelector(`[data-date="${focusDate}"]`)?.focus();
  }
  document.addEventListener("change", (e) => {
    const input = e.target.closest?.(".ul-kit .ul-drop input[type=file]");
    if (!input) return;
    const list = input.closest(".ul-upload").querySelector(".ul-files");
    list.textContent = "";
    for (const f of input.files) {
      const li = document.createElement("li"),
        name = document.createElement("span"),
        size = document.createElement("small");
      name.textContent = f.name;
      size.textContent =
        f.size < 1024 ? f.size + " B" : f.size < 1048576 ? Math.round(f.size / 1024) + " KB" : (f.size / 1048576).toFixed(1) + " MB";
      li.append(name, size);
      list.append(li);
    }
  });
})();
// Stepper buttons for the static fragments.
(() => {
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".ul-kit .ul-stepper button");
    if (!b) return;
    const box = b.parentElement,
      input = box.querySelector("input"),
      step = Number(input.step) || 1,
      min = input.min === "" ? -Infinity : Number(input.min),
      max = input.max === "" ? Infinity : Number(input.max),
      dir = b === box.lastElementChild ? 1 : -1,
      v = Math.min(max, Math.max(min, Math.round((Number(input.value) + dir * step) / step) * step));
    input.value = String(v);
    const [down, up] = box.querySelectorAll("button");
    down.disabled = v <= min;
    up.disabled = v >= max;
  });
})();
