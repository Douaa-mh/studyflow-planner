// Extra features. Must be loaded AFTER script.js and dashboard.js
Object.assign(T.en, {
  nav_notes: "✎ Notes",
  x_week: "Completed this week",
  x_streak: "Streak",
  x_days: "days",
  x_goal: "Daily focus goal",
  x_search: "Search tasks...",
  x_s_added: "Newest first",
  x_s_due: "Sort by deadline",
  x_s_prio: "Sort by priority",
  x_notes: "Quick notes",
  x_notes_d: "Saved automatically in your browser.",
  x_notes_ph: "Write here...",
  x_chars: "characters",
  x_sessions: "focus sessions",
  quotes: [
    "Small steps every day beat big plans someday.",
    "Focus on progress, not perfection.",
    "Start now. Adjust as you go.",
    "Your future is built in today's hours.",
  ],
});
Object.assign(T.fr, {
  nav_notes: "✎ Notes",
  x_week: "Terminées cette semaine",
  x_streak: "Série",
  x_days: "jours",
  x_goal: "Objectif de concentration du jour",
  x_search: "Rechercher une tâche...",
  x_s_added: "Plus récentes",
  x_s_due: "Trier par échéance",
  x_s_prio: "Trier par priorité",
  x_notes: "Notes rapides",
  x_notes_d: "Enregistrées automatiquement dans ton navigateur.",
  x_notes_ph: "Écris ici...",
  x_chars: "caractères",
  x_sessions: "sessions",
  quotes: [
    "Petits pas chaque jour valent mieux que grands plans un jour.",
    "Vise le progrès, pas la perfection.",
    "Commence maintenant, ajuste en route.",
    "Ton avenir se construit aujourd'hui.",
  ],
});
Object.assign(T.ar, {
  nav_notes: "✎ ملاحظات",
  x_week: "المنجز هذا الأسبوع",
  x_streak: "أيام متتالية",
  x_days: "أيام",
  x_goal: "هدف التركيز اليومي",
  x_search: "ابحث عن مهمة...",
  x_s_added: "الأحدث أولاً",
  x_s_due: "ترتيب حسب الموعد",
  x_s_prio: "ترتيب حسب الأولوية",
  x_notes: "ملاحظات سريعة",
  x_notes_d: "تُحفظ تلقائياً في متصفحك.",
  x_notes_ph: "اكتب هنا...",
  x_chars: "حرف",
  x_sessions: "حصص",
  quotes: [
    "خطوات صغيرة كل يوم أفضل من خطط كبيرة يوماً ما.",
    "ركّز على التقدم لا على الكمال.",
    "ابدأ الآن وعدّل أثناء الطريق.",
    "مستقبلك يُبنى في ساعات اليوم.",
  ],
});

const GOAL = 4;
const dayKey = (d = new Date()) =>
  new Date(d.getTime() - d.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);

// Remember the day each task was completed (for the chart and the streak)
let doneAt = load("studyflow_doneAt", {});
function syncDone() {
  let changed = false;
  tasks.forEach((x) => {
    if (x.completed && !doneAt[x.id]) {
      doneAt[x.id] = dayKey();
      changed = true;
    }
    if (!x.completed && doneAt[x.id]) {
      delete doneAt[x.id];
      changed = true;
    }
  });
  Object.keys(doneAt).forEach((id) => {
    if (!tasks.some((x) => x.id === id)) {
      delete doneAt[id];
      changed = true;
    }
  });
  if (changed) save("studyflow_doneAt", doneAt);
}

function renderGoal() {
  if (!$("goalBar")) return;
  $("goalBar").style.width = Math.min(100, (stats.count / GOAL) * 100) + "%";
  $("goalText").textContent = `${stats.count} / ${GOAL} ${t("x_sessions")}`;
}

function renderExtra() {
  syncDone();
  // weekly chart
  const chart = $("weekChart");
  chart.replaceChildren();
  const counts = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = dayKey(d);
    counts.push({
      n: Object.values(doneAt).filter((v) => v === key).length,
      label: d.toLocaleDateString(lang === "ar" ? "ar-TN" : lang, {
        weekday: "short",
      }),
    });
  }
  const max = Math.max(1, ...counts.map((c) => c.n));
  counts.forEach((c) => {
    const col = document.createElement("div");
    col.className = "bar-col";
    const bar = document.createElement("div");
    bar.className = "bar" + (c.n ? "" : " zero");
    bar.style.height = (c.n / max) * 75 + "%";
    const n = document.createElement("span");
    n.textContent = c.n;
    const label = document.createElement("span");
    label.textContent = c.label;
    col.append(n, bar, label);
    chart.append(col);
  });
  // streak
  const days = new Set(Object.values(doneAt));
  const d = new Date();
  if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1);
  let streak = 0;
  while (days.has(dayKey(d))) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  $("streak").textContent = streak;
  // quote of the day
  const q = T[lang].quotes;
  $("quote").textContent = q[Math.floor(Date.now() / 864e5) % q.length];
  renderGoal();
}

const prevStats = updateStatistics;
updateStatistics = function () {
  prevStats();
  renderExtra();
};
const prevTimer = updateTimerDisplay;
updateTimerDisplay = function () {
  prevTimer();
  renderGoal();
};

// Search and sort tasks
const baseVisible = visibleTasks;
visibleTasks = function () {
  const q = $("searchInput").value.trim().toLowerCase();
  let list = baseVisible().filter((x) => x.name.toLowerCase().includes(q));
  const sort = $("sortBy").value;
  if (sort === "due")
    list = [...list].sort((a, b) =>
      (a.due || "9999").localeCompare(b.due || "9999")
    );
  if (sort === "prio") {
    const r = { High: 0, Medium: 1, Low: 2 };
    list = [...list].sort((a, b) => r[a.priority] - r[b.priority]);
  }
  return list;
};
$("searchInput").addEventListener("input", displayTasks);
$("sortBy").addEventListener("change", displayTasks);

// Notes (autosave)
const notes = $("notesArea");
notes.value = load("studyflow_notes", "");
const countNotes = () =>
  ($("notesCount").textContent = `${notes.value.length} ${t("x_chars")}`);
notes.addEventListener("input", () => {
  save("studyflow_notes", notes.value);
  countNotes();
});

// Highlight the sidebar link of the section you are reading
const navLinks = [...document.querySelectorAll("nav a")];
const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting)
        navLinks.forEach((a) =>
          a.classList.toggle(
            "active",
            a.getAttribute("href") === "#" + e.target.id
          )
        );
    }),
  { rootMargin: "-40% 0px -55% 0px" }
);
document
  .querySelectorAll("main section[id]")
  .forEach((s) => observer.observe(s));

// Keyboard shortcuts: / search, n new task, t theme
document.addEventListener("keydown", (e) => {
  if (
    e.ctrlKey ||
    e.metaKey ||
    e.altKey ||
    /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)
  )
    return;
  if (e.key === "/") {
    e.preventDefault();
    $("searchInput").focus();
  }
  if (e.key === "n") {
    e.preventDefault();
    $("taskInput").focus();
  }
  if (e.key === "t") $("themeBtn").click();
});

// Installable app + offline
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

applyLanguage();
countNotes();
