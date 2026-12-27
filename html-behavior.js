// Optional progressive enhancement for the static examples only.
(() => {
  document.addEventListener("focusout", ({target}) => {
    if (!target.matches(".ul-kit input[data-ul-mask]")) return;
    if (!target.value || !target.validity.valid) return;
    const digits = target.value.replaceAll("-", "");
    let start = 0;
    target.value = target.dataset.ulMask.split(",").map(n => {
      const end = start + Number(n);
      const group = digits.slice(start, end);
      start = end;
      return group;
    }).join("-");
  });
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
    if (b.matches(".ul-table th button:not([data-ul-grid-sort])")) {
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
    // composedPath still holds the clicked node after a month is redrawn.
    for (const pop of document.querySelectorAll(".ul-kit .ul-popover[open]"))
      if (!e.composedPath().includes(pop)) pop.open = false;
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
      if (box.matches(".ul-range")) return pickRange(box, day);
      box.querySelector("input").value = day.dataset.date;
      for (const b of day.closest("table").querySelectorAll("button"))
        b.setAttribute("aria-pressed", String(b === day));
      const pop = day.closest("details");
      pop.open = false;
      pop.querySelector("summary").focus();
    }
  });
  function pickRange(box, day) {
    const [a, b] = box.querySelectorAll("input"),
      d = day.dataset.date,
      done = a.value && !b.value;
    if (!done) [a.value, b.value] = [d, ""];
    else [a.value, b.value] = d < a.value ? [d, a.value] : [a.value, d];
    renderMonth(day.closest(".ul-cal"), d, !done);
    if (!done) return;
    const pop = box.querySelector("details");
    pop.open = false;
    pop.querySelector("summary").focus();
  }
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  function renderMonth(cal, focusDate, moveFocus) {
    const f = new Date(focusDate + "T00:00:00Z"),
      y = f.getUTCFullYear(),
      m = f.getUTCMonth(),
      title = `${MONTHS[m]} ${y}`,
      [value, end] = [...cal.closest(".ul-date").querySelectorAll("input")].map((x) => x.value),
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
      b.setAttribute("aria-pressed", String(iso === value || iso === end));
      if (value && end && iso > value && iso < end) cell.dataset.between = "";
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
// Menus, toggles, form helpers, data grid, chat and agent parts for the static
// fragments. The React components carry the same behaviour.
(() => {
  const $ = (el, q) => el.querySelector(q),
    $$ = (el, q) => [...el.querySelectorAll(q)],
    within = (e, q) => e.target.closest?.(".ul-kit " + q),
    items = '[role^="menuitem"]:not([aria-disabled="true"], summary)';
  const shut = (d, focus) => {
    d.open = false;
    if (focus) $(d, "summary").focus();
  };
  const hideContext = (box, focus) => {
    $(box, ".ul-context-at").hidden = true;
    if (focus) box.focus();
  };
  const step = (e, all, back, forward) => {
    const i = all.indexOf(document.activeElement),
      to = { [forward]: all[(i + 1) % all.length], [back]: all.at(i < 1 ? -1 : i - 1), Home: all[0], End: all.at(-1) }[e.key];
    if (!(to instanceof HTMLElement)) return false;
    e.preventDefault();
    to.focus();
    return true;
  };
  const toolParts = (bar) =>
    $$(bar, "button:not(:disabled), a[href], select, summary").filter((x) => !x.closest("[role=menu]"));
  const settle = (bar, current) => {
    const all = toolParts(bar);
    for (const x of all) x.tabIndex = x === (all.includes(current) ? current : all[0]) ? 0 : -1;
  };

  // Data grid: filter, sort, select and page over the rows already in the table.
  const grid = (box) => {
    const size = +box.dataset.pageSize,
      q = $(box, "input[type=search]").value.trim().toLowerCase(),
      rows = $$(box, "tbody tr"),
      found = rows.filter((r) => [...r.cells].map((c) => c.textContent).join(" ").toLowerCase().includes(q)),
      pages = Math.max(1, Math.ceil(found.length / size)),
      at = Math.min(+box.dataset.page || 0, pages - 1),
      visible = found.slice(at * size, (at + 1) * size);
    box.dataset.page = at;
    for (const r of rows) r.hidden = !visible.includes(r);
    $(box, ".ul-grid-none").hidden = found.length > 0;
    $(box, ".ul-row [role=status]").textContent = `${found.length} rows, page ${at + 1} of ${pages}`;
    const [previous, next] = $$(box, ".ul-row button");
    previous.disabled = at === 0;
    next.disabled = at >= pages - 1;
    const all = $(box, "thead input");
    if (!all) return;
    const picked = rows.filter((r) => $(r, "input").checked);
    for (const r of rows) r.toggleAttribute("data-selected", picked.includes(r));
    all.checked = visible.length > 0 && visible.every((r) => picked.includes(r));
    $(box, ".ul-grid-actions").hidden = !picked.length;
    $(box, ".ul-grid-actions [role=status]").textContent = picked.length + " selected";
  };
  const sortGrid = (b) => {
    const th = b.closest("th"),
      up = th.getAttribute("aria-sort") !== "ascending",
      body = $(th.closest("table"), "tbody"),
      text = (r) => r.cells[th.cellIndex].textContent;
    for (const h of $$(th.parentElement, "th[aria-sort]")) {
      h.setAttribute("aria-sort", h !== th ? "none" : up ? "ascending" : "descending");
      $(h, "[aria-hidden]").textContent = h !== th ? "↕" : up ? "↑" : "↓";
    }
    body.append(
      ...[...body.rows].sort(
        (x, y) =>
          (up ? 1 : -1) *
          (th.hasAttribute("data-numeric") ? text(x) - text(y) : text(x).localeCompare(text(y), "en", { numeric: true })),
      ),
    );
  };

  const multi = (box) => {
    const on = $$(box, ".ul-multi-list input:checked").map((x) => x.value),
      count = $(box, "[data-placeholder]");
    count.textContent = on.length ? on.length + " selected" : count.dataset.placeholder;
    $(box, "ul").replaceChildren(
      ...on.map((v) => {
        const li = document.createElement("li"),
          b = document.createElement("button"),
          x = document.createElement("span");
        b.type = "button";
        b.dataset.value = v;
        b.setAttribute("aria-label", "Remove " + v);
        x.setAttribute("aria-hidden", "true");
        x.textContent = "×";
        b.append(x);
        li.append(v, b);
        return li;
      }),
    );
  };
  const question = (form, to) => {
    const sets = $$(form, "fieldset"),
      [next, submit] = form.dataset.ulNext.split("|");
    sets.forEach((f, i) => (f.hidden = i !== to));
    $(form, "output").textContent = `Question ${to + 1} of ${sets.length}`;
    $(form, "[role=alert]").textContent = "";
    $(form, "[type=button]").disabled = to === 0;
    $(form, "[type=submit]").textContent = to < sets.length - 1 ? next : submit;
    $(sets[to], "legend").focus();
  };
  const slide = (box, move) => {
    const list = $(box, "ul"),
      to = Math.min(list.children.length - 1, Math.max(0, (+box.dataset.at || 0) + move));
    box.dataset.at = to;
    list.scrollTo({ left: list.children[to].offsetLeft - list.offsetLeft });
    $(box, "[role=status]").textContent = `${to + 1} of ${list.children.length}`;
    const [previous, next] = $$(box, ".ul-group button");
    previous.disabled = to === 0;
    next.disabled = to === list.children.length - 1;
  };
  const resize = (bar, size) => {
    const v = Math.round(Math.min(+bar.ariaValueMax, Math.max(+bar.ariaValueMin, size)));
    bar.ariaValueNow = v;
    bar.parentElement.style.gridTemplateColumns = `minmax(0, ${v}fr) auto minmax(0, ${100 - v}fr)`;
  };

  document.addEventListener("click", async (e) => {
    for (const box of document.querySelectorAll(".ul-kit [data-ul-dismiss]"))
      for (const d of [box, ...$$(box, "details")]) {
        const area = d.matches(".ul-nav-small") ? box : d;
        if (d.open && !e.composedPath().includes(area)) d.open = false;
      }
    for (const box of document.querySelectorAll(".ul-kit .ul-context"))
      if (!$(box, ".ul-context-at").contains(e.target)) hideContext(box);
    const entry = within(e, ".ul-actions > *");
    if (entry && entry.getAttribute("aria-disabled") !== "true" && !entry.matches("hr")) {
      if (entry.hasAttribute("aria-checked")) entry.setAttribute("aria-checked", String(entry.getAttribute("aria-checked") !== "true"));
      const d = entry.closest("details");
      if (d) shut(d, true);
      else hideContext(entry.closest(".ul-context"), true);
    }
    const b = within(e, "button");
    if (!b) return;
    if (b.matches(".ul-toggle")) b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true"));
    if (b.matches(".ul-banner button")) b.closest(".ul-banner").hidden = true;
    if (b.matches(".ul-file > button")) b.parentElement.remove();
    if (b.dataset.ulReveal) {
      const [show, hide] = b.dataset.ulReveal.split("|"),
        input = $(b.closest(".ul-input-group"), "input"),
        open = input.type === "password";
      input.type = open ? "text" : "password";
      b.setAttribute("aria-label", b.getAttribute("aria-label").replace(open ? show : hide, open ? hide : show));
      b.textContent = open ? hide : show;
    }
    if (b.dataset.ulCopy) {
      const [copy, copied] = b.dataset.ulCopy.split("|"),
        label = $(b, "span");
      try {
        await navigator.clipboard.writeText($(b.closest("figure"), "code").textContent.replace(/\n$/, ""));
        label.textContent = copied;
        setTimeout(() => (label.textContent = copy), 2000);
      } catch {
        // Clipboard access denied: leave the label unchanged.
      }
    }
    const picked = b.closest(".ul-multi > ul");
    if (picked) {
      const box = picked.parentElement;
      $$(box, "input:checked").find((x) => x.value === b.dataset.value).checked = false;
      multi(box);
      $(box, "summary").focus();
    }
    const table = b.closest(".ul-grid-table");
    if (table) {
      if (b.hasAttribute("data-ul-grid-sort")) sortGrid(b);
      const move = $$(table, ".ul-row button").indexOf(b);
      if (move >= 0) table.dataset.page = (+table.dataset.page || 0) + (move ? 1 : -1);
      grid(table);
    }
    if (b.matches(".ul-carousel .ul-group button")) slide(b.closest(".ul-carousel"), b.previousElementSibling ? 1 : -1);
    const approval = b.closest(".ul-approval > footer")?.parentElement;
    if (approval) {
      $(approval, "[role=status]").textContent = approval.dataset.ulOutcomes.split("|")[b.previousElementSibling ? 1 : 0];
      b.parentElement.hidden = true;
    }
    if (b.matches(".ul-questions [type=button]")) {
      const form = b.closest("form");
      question(form, $$(form, "fieldset").findIndex((f) => !f.hidden) - 1);
    }
    if (b.matches(".ul-chat-latest")) {
      const log = $(b.parentElement, ".ul-chat-log");
      log.scrollTo({ top: log.scrollHeight });
    }
  });

  document.addEventListener("submit", (e) => {
    const form = within(e, ".ul-questions");
    if (!form) return;
    const sets = $$(form, "fieldset"),
      at = sets.findIndex((f) => !f.hidden);
    if (!sets[at].hasAttribute("data-optional") && !$(sets[at], ":checked")) {
      e.preventDefault();
      $(form, "[role=alert]").textContent = form.dataset.ulRequired;
    } else if (at < sets.length - 1) {
      e.preventDefault();
      question(form, at + 1);
    } else {
      // Finished: hand the answers over instead of reloading the page.
      e.preventDefault();
      form.dispatchEvent(
        new CustomEvent("ul-answers", { bubbles: true, detail: sets.map((f) => $$(f, ":checked").map((x) => x.value)) }),
      );
    }
  });

  document.addEventListener("input", (e) => {
    const t = e.target;
    if (within(e, ".ul-grid-table input[type=search]")) {
      const box = t.closest(".ul-grid-table");
      box.dataset.page = 0;
      grid(box);
    }
    if (within(e, ".ul-otp input")) {
      t.value = t.value.replace(/\D/g, "").slice(0, +t.dataset.length);
      $$(t.parentElement, "b").forEach((b, i, all) => {
        b.textContent = t.value[i] ?? "";
        b.toggleAttribute("data-next", i === Math.min(t.value.length, all.length - 1));
      });
    }
    const multiBox = within(e, ".ul-multi input[type=search]")?.closest(".ul-multi");
    if (multiBox) {
      const all = $$(multiBox, ".ul-multi-list label");
      for (const l of all) l.hidden = !l.textContent.toLowerCase().includes(t.value.trim().toLowerCase());
      $(multiBox, ".ul-multi-list p").hidden = all.some((l) => !l.hidden);
    }
    const count = t.matches?.(".ul-kit textarea") && $(t.parentElement, "[data-ul-count]");
    if (count) count.textContent = `${count.dataset.ulCount - t.value.length} characters left`;
  });

  document.addEventListener("change", (e) => {
    const t = e.target,
      checks = within(e, ".ul-checks");
    if (checks) {
      const all = $(checks, "[data-ul-all]"),
        rest = $$(checks, "input:not([data-ul-all])");
      if (t === all) for (const x of rest) x.checked = all.checked;
      if (all) {
        const on = rest.filter((x) => x.checked).length;
        all.checked = on === rest.length;
        all.indeterminate = on > 0 && on < rest.length;
      }
    }
    if (within(e, ".ul-multi-list input")) multi(t.closest(".ul-multi"));
    const table = within(e, ".ul-grid-table input[type=checkbox]")?.closest(".ul-grid-table");
    if (table) {
      if (t.closest("thead")) for (const r of $$(table, "tbody tr:not([hidden])")) $(r, "input").checked = t.checked;
      grid(table);
    }
    if (within(e, "[data-ul-themes] input"))
      t.closest(".ul-kit").dataset.theme =
        t.value === "system" ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : t.value;
  });

  // Focus the first command when a menu opens, and keep one menu open per bar.
  document.addEventListener(
    "toggle",
    (e) => {
      const d = e.target;
      if (!d.open || !d.matches?.(".ul-kit :is(.ul-action-menu, .ul-nav li > details)")) return;
      for (const other of $$(d.closest(".ul-menubar, .ul-nav nav") ?? d, "details")) if (other !== d) other.open = false;
      if (d.matches(".ul-action-menu")) $(d, items)?.focus();
    },
    true,
  );
  document.addEventListener("contextmenu", (e) => {
    const box = within(e, ".ul-context");
    if (!box) return;
    e.preventDefault();
    const r = box.getBoundingClientRect(),
      at = $(box, ".ul-context-at"),
      mouse = e.button === 2;
    at.style.left = (mouse ? Math.max(0, Math.min(e.clientX - r.left, r.width - 224)) : 16) + "px";
    at.style.top = (mouse ? Math.max(0, e.clientY - r.top) : 16) + "px";
    at.hidden = false;
    $(at, items)?.focus();
  });

  document.addEventListener("keydown", (e) => {
    const t = e.target;
    if (e.key === "Escape") {
      for (const box of document.querySelectorAll(".ul-kit [data-ul-dismiss]"))
        for (const d of [box, ...$$(box, "details")]) if (d.open) shut(d, d.contains(document.activeElement));
      const area = within(e, ".ul-context");
      if (area && !$(area, ".ul-context-at").hidden) hideContext(area, true);
      const card = within(e, ".ul-hover");
      if (card) card.dataset.dismissed = "";
      return;
    }
    const bar = within(e, ".ul-menubar"),
      move = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (bar && move) {
      const all = $$(bar, "details"),
        i = all.findIndex((d) => d.contains(t)),
        next = all[(i + move + all.length) % all.length],
        open = all[i].open;
      e.preventDefault();
      all[i].open = false;
      $(next, "summary").focus();
      if (open) next.open = true;
      return;
    }
    const menu = within(e, "[role=menu]");
    if (menu) {
      const all = $$(menu, items);
      if (!step(e, all, "ArrowUp", "ArrowDown") && /^\S$/.test(e.key) && !e.ctrlKey && !e.metaKey) {
        const i = all.indexOf(document.activeElement);
        [...all.slice(i + 1), ...all.slice(0, i + 1)]
          .find((x) => x.textContent.trim().toLowerCase().startsWith(e.key.toLowerCase()))
          ?.focus();
      }
      return;
    }
    const tools = within(e, ".ul-toolbar");
    if (tools && !t.matches("select, input")) step(e, toolParts(tools), "ArrowLeft", "ArrowRight");
    if (within(e, ".ul-split > [role=separator]")) {
      const v = +t.ariaValueNow,
        to = { ArrowLeft: v - 5, ArrowRight: v + 5, Home: +t.ariaValueMin, End: +t.ariaValueMax }[e.key];
      if (to !== undefined) {
        e.preventDefault();
        resize(t, to);
      }
    }
  });
  document.addEventListener("focusin", (e) => {
    const bar = within(e, ".ul-toolbar");
    if (bar) settle(bar, e.target);
  });
  for (const type of ["mouseout", "focusout"])
    document.addEventListener(type, (e) => {
      const card = within(e, ".ul-hover");
      if (card && !card.contains(e.relatedTarget)) delete card.dataset.dismissed;
    });
  document.addEventListener("pointerdown", (e) => {
    if (within(e, ".ul-split > [role=separator]")) e.target.setPointerCapture(e.pointerId);
  });
  document.addEventListener("pointermove", (e) => {
    if (!within(e, ".ul-split > [role=separator]") || !e.target.hasPointerCapture(e.pointerId)) return;
    const r = e.target.parentElement.getBoundingClientRect();
    resize(e.target, ((e.clientX - r.left) / r.width) * 100);
  });

  // Chat: follow new content unless the reader scrolled up.
  document.addEventListener(
    "scroll",
    (e) => {
      const log = e.target;
      if (!log.matches?.(".ul-kit .ul-chat-log")) return;
      const away = log.scrollHeight - log.scrollTop - log.clientHeight >= 32;
      log.toggleAttribute("data-away", away);
      $(log.parentElement, ".ul-chat-latest").hidden = !away;
    },
    true,
  );

  // Toaster: document.dispatchEvent(new CustomEvent("ul-toast", { detail: { title: "Saved" } }))
  document.addEventListener("ul-toast", (e) => {
    const box = document.querySelector(".ul-kit .ul-toaster"),
      n = e.detail;
    if (!box || !n?.title) return;
    const li = document.createElement("li"),
      text = document.createElement("div"),
      title = document.createElement("strong");
    li.className = "ul-toast";
    li.dataset.tone = n.tone ?? "neutral";
    title.textContent = n.title;
    text.append(title);
    if (n.body) text.append(Object.assign(document.createElement("div"), { textContent: n.body }));
    li.append(text);
    for (const [label, variant, run] of [
      [n.action, "secondary", n.onAction],
      [box.dataset.dismiss, "quiet"],
    ]) {
      if (!label) continue;
      const b = Object.assign(document.createElement("button"), { type: "button", className: "ul-button", textContent: label });
      b.dataset.variant = variant;
      b.addEventListener("click", () => {
        li.remove();
        run?.();
      });
      li.append(b);
    }
    const list = $(box, "ol");
    list.append(li);
    while (list.children.length > 4) list.firstElementChild.remove();
    if (n.action || n.tone === "negative") return;
    let left = +box.dataset.seconds;
    const timer = setInterval(() => {
      if (box.matches(":hover, :focus-within") || --left > 0) return;
      clearInterval(timer);
      li.remove();
    }, 1000);
  });

  const start = () => {
    for (const bar of document.querySelectorAll(".ul-kit .ul-toolbar")) settle(bar);
    for (const all of document.querySelectorAll('.ul-kit [data-ul-all="mixed"]')) all.indeterminate = true;
    for (const log of document.querySelectorAll(".ul-kit .ul-chat-log")) {
      const follow = () => {
        if (!log.hasAttribute("data-away")) log.scrollTop = log.scrollHeight;
      };
      follow();
      new MutationObserver(follow).observe(log, { childList: true, subtree: true, characterData: true });
    }
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
