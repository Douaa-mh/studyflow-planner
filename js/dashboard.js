// Dashboard widgets. Must be loaded AFTER script.js
Object.assign(T.en, {
  d_ring: "Overall progress",
  d_due: "Upcoming deadlines",
  d_sess: "Today's study plan",
  d_none: "Nothing planned yet",
});
Object.assign(T.fr, {
  d_ring: "Progression globale",
  d_due: "Prochaines échéances",
  d_sess: "Planning du jour",
  d_none: "Rien de prévu",
});
Object.assign(T.ar, {
  d_ring: "التقدم العام",
  d_due: "المواعيد القادمة",
  d_sess: "برنامج اليوم",
  d_none: "لا شيء مبرمج",
});

function miniItem(text, extra, cls) {
  const el = document.createElement("li");
  if (cls) el.className = cls;
  const a = document.createElement("span");
  a.textContent = text;
  el.append(a);
  if (extra) {
    const s = document.createElement("small");
    s.textContent = extra;
    el.append(s);
  }
  return el;
}

function renderDash() {
  const done = tasks.filter((x) => x.completed).length;
  const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
  $("ring").style.setProperty("--p", pct);
  $("ringText").textContent = pct + "%";

  const iso = new Date().toISOString().slice(0, 10);
  const due = tasks
    .filter((x) => !x.completed && x.due)
    .sort((a, b) => a.due.localeCompare(b.due))
    .slice(0, 4);
  const dl = $("dueList");
  dl.replaceChildren();
  if (!due.length) dl.append(miniItem(t("d_none"), "", "none"));
  due.forEach((x) =>
    dl.append(miniItem(x.name, x.due, x.due < iso ? "late" : ""))
  );

  const sl = $("sessList");
  sl.replaceChildren();
  if (!sessions.length) sl.append(miniItem(t("d_none"), "", "none"));
  [...sessions]
    .sort((a, b) => a.time.localeCompare(b.time))
    .slice(0, 4)
    .forEach((s) => sl.append(miniItem(s.subject, s.time)));
}

// Refresh the widgets whenever tasks or sessions are redrawn
const baseStats = updateStatistics;
updateStatistics = function () {
  baseStats();
  renderDash();
};
const baseSessions = displaySessions;
displaySessions = function () {
  baseSessions();
  renderDash();
};

applyLanguage();
