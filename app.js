(function () {
  const { t, el, url, dayIndex, save, load, bumpStreak, seededShuffle } = DD;
  const idx = dayIndex();
  const n = idx + 1;
  const puzzle = getTimelinePuzzle(idx, DD.lang);
  const items = puzzle.items.map((it, id) => ({ ...it, id }));
  const solution = items.slice().sort((a, b) => a.y - b.y).map((it) => it.id);
  const title = t("timelineName") + " " + t("number", { n });
  const app = document.getElementById("app");
  document.title = title;
  DD.shell("timeline", puzzle.title);

  const saved = load("timeline:" + idx);
  if (saved) return showResults(saved);

  const SIZE = items.length;
  let slots = Array(SIZE).fill(null);
  const locked = new Set();
  const rows = [];
  let tryNum = 1;
  const shuffled = seededShuffle(items.map((i) => i.id), idx + 7);

  render();

  function render() {
    const pool = shuffled.filter((id) => !slots.includes(id));
    const full = slots.every((s) => s !== null);

    const slotEls = slots.map((id, pos) => {
      const item = id !== null ? items[id] : null;
      return el("div", {
        class: "slot" + (item ? " filled" : "") + (locked.has(pos) ? " locked" : ""),
        onclick: () => {
          if (id === null || locked.has(pos)) return;
          slots[pos] = null;
          render();
        }
      }, el("span", { class: "num" }, pos + 1), item ? item.label : "");
    });

    app.replaceChildren(
      el("div", { class: "box" },
        el("div", { class: "meta" }, title + " · " + t("tryN", { n: tryNum })),
        el("h2", {}, puzzle.title),
        el("p", { class: "meta", style: "margin:0" }, tryNum === 1 ? t("tapToPlace") : t("greenLocked")),
        el("div", { class: "pool" }, pool.map((id) => el("button", {
          class: "chip",
          onclick: () => {
            const free = slots.findIndex((s, p) => s === null && !locked.has(p));
            if (free >= 0) { slots[free] = id; render(); }
          }
        }, items[id].label))),
        el("div", { class: "scale" }, t("oldest")),
        el("div", { class: "slots" }, slotEls),
        el("div", { class: "scale", style: "margin-top:0" }, t("newest")),
        el("button", { class: "btn btn-block", style: "margin-top:16px", disabled: !full, onclick: check }, t("submit"))
      ),
      DD.otherGames("timeline")
    );
  }

  function check() {
    const marks = slots.map((id, pos) => id === solution[pos]);
    rows.push(marks.map((ok) => (ok ? "▲" : "△")).join(""));
    marks.forEach((ok, pos) => ok && locked.add(pos));
    const won = marks.every(Boolean);
    if (won || tryNum === 2) {
      const result = { rows, won, tries: tryNum, order: slots.slice() };
      save("timeline:" + idx, result);
      bumpStreak("timeline", idx);
      return showResults(result);
    }
    tryNum = 2;
    slots = slots.map((id, pos) => (locked.has(pos) ? id : null));
    render();
  }

  function showResults(r) {
    const headline = r.won ? (r.tries === 1 ? t("perfect") : t("solved2")) : t("notThisTime");
    const shareText = [`${title} | ${puzzle.title}`, ...r.rows, DD.gameUrl("timeline"), CONFIG.hashtags[DD.lang]].join("\n");

    app.replaceChildren(
      el("div", { class: "box center" },
        el("div", { class: "meta" }, title + " · " + puzzle.title),
        el("h2", {}, headline),
        el("div", { class: "marks" }, r.rows.map((row) => el("div", {}, row))),
        el("span", { class: "tag" }, t("streak", { n: DD.streak("timeline") })),
        el("div", { class: "slots", style: "text-align:left;margin-top:14px" },
          solution.map((id, pos) => el("div", { class: "slot filled" + (r.order[pos] === id ? " locked" : " wrong") },
            el("span", { class: "num" }, pos + 1), items[id].label, el("span", { class: "year" }, items[id].y)))
        ),
        DD.shareButtons(shareText),
        el("div", { class: "share-preview" }, shareText),
        DD.countdown()
      ),
      DD.otherGames("timeline")
    );
  }
})();
