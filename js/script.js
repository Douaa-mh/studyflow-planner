// ---------- HELPERS ----------
const $ = (id) => document.getElementById(id);
const load = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};
const save = (key, value) => localStorage.setItem(key, JSON.stringify(value));

// ---------- TRANSLATIONS ----------
const T = {
  en: {
    menu: "MENU",
    nav_dash: "⌂ Dashboard",
    nav_tasks: "✓ My Tasks",
    nav_planner: "▦ Study Planner",
    nav_focus: "◷ Focus Timer",
    nav_progress: "▤ My Progress",
    slogan: "Stay focused. Keep growing.",
    title: "Dashboard",
    subtitle: "Welcome back! Ready to study?",
    welcome: "Hello, Student! 👋",
    message: "Organize your day and achieve your goals.",
    button: "View my tasks",
    s_total: "Total Tasks",
    s_total_d: "All your tasks",
    s_done: "Completed",
    s_done_d: "Tasks completed",
    s_left: "Remaining",
    s_left_d: "Tasks to do",
    s_prog: "Progress",
    s_prog_d: "Your achievement",
    tasks: "My Tasks",
    tasks_d: "Manage your daily activities. Double-click a task to edit it.",
    ph_task: "Enter a new task...",
    p_low: "Low",
    p_med: "Medium",
    p_high: "High",
    add_task: "+ Add Task",
    f_all: "All",
    f_active: "To do",
    f_done: "Done",
    f_high: "High priority",
    planner: "Study Planner",
    planner_d: "Organize your study sessions.",
    ph_subject: "Subject name...",
    add_session: "Add Session",
    focus: "Focus Timer",
    focus_d: "Pomodoro: 25 min focus, 5 min break.",
    m_focus: "Focus",
    m_break: "Break",
    start: "Start",
    pause: "Pause",
    reset: "Reset",
    progress: "My Progress",
    progress_d: "Track your achievements.",
    completion: "Task completion",
    export: "Export data",
    import: "Import data",
    del: "Delete",
    empty: "Nothing here yet.",
    completed: "completed",
    due: "Due",
    edit: "Edit task:",
    sessions: "Focus sessions today:",
    done_focus: "Focus session completed! Great job!",
    done_break: "Break is over. Back to work!",
    bad_file: "Invalid file.",
  },
  fr: {
    menu: "MENU",
    nav_dash: "⌂ Tableau de bord",
    nav_tasks: "✓ Mes tâches",
    nav_planner: "▦ Planning d'étude",
    nav_focus: "◷ Minuteur",
    nav_progress: "▤ Ma progression",
    slogan: "Reste concentré. Continue à progresser.",
    title: "Tableau de bord",
    subtitle: "Bon retour ! Prêt à étudier ?",
    welcome: "Bonjour, étudiant ! 👋",
    message: "Organisez votre journée et atteignez vos objectifs.",
    button: "Voir mes tâches",
    s_total: "Total des tâches",
    s_total_d: "Toutes vos tâches",
    s_done: "Terminées",
    s_done_d: "Tâches terminées",
    s_left: "Restantes",
    s_left_d: "Tâches à faire",
    s_prog: "Progression",
    s_prog_d: "Votre réussite",
    tasks: "Mes tâches",
    tasks_d: "Gérez vos activités. Double-clic sur une tâche pour la modifier.",
    ph_task: "Entrez une nouvelle tâche...",
    p_low: "Faible",
    p_med: "Moyenne",
    p_high: "Haute",
    add_task: "+ Ajouter",
    f_all: "Toutes",
    f_active: "À faire",
    f_done: "Terminées",
    f_high: "Priorité haute",
    planner: "Planning d'étude",
    planner_d: "Organisez vos sessions d'étude.",
    ph_subject: "Nom de la matière...",
    add_session: "Ajouter une session",
    focus: "Minuteur de concentration",
    focus_d: "Pomodoro : 25 min de travail, 5 min de pause.",
    m_focus: "Travail",
    m_break: "Pause",
    start: "Démarrer",
    pause: "Pause",
    reset: "Réinitialiser",
    progress: "Ma progression",
    progress_d: "Suivez vos réussites.",
    completion: "Avancement des tâches",
    export: "Exporter les données",
    import: "Importer des données",
    del: "Supprimer",
    empty: "Rien pour le moment.",
    completed: "terminé",
    due: "Échéance",
    edit: "Modifier la tâche :",
    sessions: "Sessions de concentration aujourd'hui :",
    done_focus: "Session terminée ! Bravo !",
    done_break: "Pause terminée. Au travail !",
    bad_file: "Fichier invalide.",
  },
  ar: {
    menu: "القائمة",
    nav_dash: "⌂ لوحة التحكم",
    nav_tasks: "✓ مهامي",
    nav_planner: "▦ جدول الدراسة",
    nav_focus: "◷ مؤقت التركيز",
    nav_progress: "▤ تقدمي",
    slogan: "ابق مركزاً. واصل التقدم.",
    title: "لوحة التحكم",
    subtitle: "مرحباً بعودتك! هل أنت مستعد للدراسة؟",
    welcome: "مرحباً أيها الطالب! 👋",
    message: "نظّم يومك وحقق أهدافك.",
    button: "عرض مهامي",
    s_total: "كل المهام",
    s_total_d: "جميع مهامك",
    s_done: "المنجزة",
    s_done_d: "مهام منجزة",
    s_left: "المتبقية",
    s_left_d: "مهام للإنجاز",
    s_prog: "التقدم",
    s_prog_d: "إنجازك",
    tasks: "مهامي",
    tasks_d: "أدر أنشطتك اليومية. انقر مرتين على مهمة لتعديلها.",
    ph_task: "أدخل مهمة جديدة...",
    p_low: "منخفضة",
    p_med: "متوسطة",
    p_high: "عالية",
    add_task: "+ إضافة",
    f_all: "الكل",
    f_active: "للإنجاز",
    f_done: "المنجزة",
    f_high: "أولوية عالية",
    planner: "جدول الدراسة",
    planner_d: "نظّم حصص دراستك.",
    ph_subject: "اسم المادة...",
    add_session: "إضافة حصة",
    focus: "مؤقت التركيز",
    focus_d: "بومودورو: 25 دقيقة تركيز، 5 دقائق راحة.",
    m_focus: "تركيز",
    m_break: "راحة",
    start: "ابدأ",
    pause: "إيقاف مؤقت",
    reset: "إعادة",
    progress: "تقدمي",
    progress_d: "تابع إنجازاتك.",
    completion: "إنجاز المهام",
    export: "تصدير البيانات",
    import: "استيراد البيانات",
    del: "حذف",
    empty: "لا شيء بعد.",
    completed: "منجز",
    due: "الموعد",
    edit: "عدّل المهمة:",
    sessions: "حصص التركيز اليوم:",
    done_focus: "انتهت حصة التركيز! أحسنت!",
    done_break: "انتهت الراحة. عد للعمل!",
    bad_file: "ملف غير صالح.",
  },
};

let lang = load("studyflow_lang", "en");
const t = (key) => (T[lang] && T[lang][key]) || T.en[key] || key;

function applyLanguage() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  $("language").value = lang;
  document
    .querySelectorAll("[data-i18n]")
    .forEach((el) => (el.textContent = t(el.dataset.i18n)));
  document
    .querySelectorAll("[data-i18n-ph]")
    .forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
  displayTasks();
  displaySessions();
  updateStatistics();
  updateTimerDisplay();
}

$("language").addEventListener("change", (e) => {
  lang = e.target.value;
  save("studyflow_lang", lang);
  applyLanguage();
});

// ---------- THEME ----------
let theme = load(
  "studyflow_theme",
  matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
);
function applyTheme() {
  document.documentElement.dataset.theme = theme;
  $("themeBtn").textContent = theme === "dark" ? "☀️" : "🌙";
}
$("themeBtn").addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  save("studyflow_theme", theme);
  applyTheme();
});

// ---------- TASKS ----------
let tasks = load("studyflow_tasks", []).map((x) => ({
  id: x.id ?? crypto.randomUUID(),
  due: "",
  ...x,
}));
let filter = "all";

function visibleTasks() {
  return tasks.filter((x) =>
    filter === "active"
      ? !x.completed
      : filter === "done"
      ? x.completed
      : filter === "high"
      ? x.priority === "High"
      : true
  );
}

function displayTasks() {
  const list = $("taskList");
  list.replaceChildren();
  const items = visibleTasks();
  if (!items.length) {
    const p = document.createElement("div");
    p.className = "empty";
    p.textContent = t("empty");
    list.append(p);
  }
  const today = new Date().toISOString().slice(0, 10);
  items.forEach((task) => {
    const row = document.createElement("div");
    row.className = "task-item" + (task.completed ? " completed" : "");
    row.dataset.id = task.id;

    const label = document.createElement("label");
    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = task.completed;
    check.dataset.action = "toggle";
    const meta = document.createElement("div");
    meta.className = "task-meta";
    const name = document.createElement("span");
    name.className = "task-name";
    name.textContent = task.name;
    meta.append(name);
    if (task.due) {
      const due = document.createElement("span");
      due.className =
        "due" + (!task.completed && task.due < today ? " late" : "");
      due.textContent = `${t("due")}: ${task.due}`;
      meta.append(due);
    }
    label.append(check, meta);

    const actions = document.createElement("div");
    actions.className = "task-actions";
    const pr = document.createElement("span");
    pr.className = "priority " + task.priority;
    pr.textContent = t(
      { Low: "p_low", Medium: "p_med", High: "p_high" }[task.priority]
    );
    const del = document.createElement("button");
    del.className = "delete-btn";
    del.dataset.action = "delete";
    del.textContent = t("del");
    actions.append(pr, del);

    row.append(label, actions);
    list.append(row);
  });
  updateStatistics();
}

$("taskForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("taskInput").value.trim();
  if (!name) return;
  tasks.push({
    id: crypto.randomUUID(),
    name,
    priority: $("priority").value,
    due: $("dueInput").value,
    completed: false,
  });
  save("studyflow_tasks", tasks);
  $("taskInput").value = "";
  $("dueInput").value = "";
  displayTasks();
});

$("taskList").addEventListener("click", (e) => {
  const action = e.target.dataset.action;
  const id = e.target.closest(".task-item")?.dataset.id;
  if (!action || !id) return;
  if (action === "toggle") {
    const task = tasks.find((x) => x.id === id);
    task.completed = !task.completed;
  } else if (action === "delete") {
    tasks = tasks.filter((x) => x.id !== id);
  }
  save("studyflow_tasks", tasks);
  displayTasks();
});

$("taskList").addEventListener("dblclick", (e) => {
  const id = e.target.closest(".task-item")?.dataset.id;
  if (!id || e.target.dataset.action) return;
  const task = tasks.find((x) => x.id === id);
  const value = prompt(t("edit"), task.name);
  if (value && value.trim()) {
    task.name = value.trim();
    save("studyflow_tasks", tasks);
    displayTasks();
  }
});

$("filters").addEventListener("click", (e) => {
  if (!e.target.dataset.filter) return;
  filter = e.target.dataset.filter;
  document
    .querySelectorAll("#filters .chip")
    .forEach((c) => c.classList.toggle("active", c === e.target));
  displayTasks();
});

function updateStatistics() {
  const total = tasks.length;
  const done = tasks.filter((x) => x.completed).length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  $("totalTasks").textContent = total;
  $("completedTasks").textContent = done;
  $("remainingTasks").textContent = total - done;
  $("progressValue").textContent = pct + "%";
  $("progressBar").style.width = pct + "%";
  $("progressText").textContent = `${pct}% ${t("completed")}`;
}

// ---------- STUDY PLANNER ----------
let sessions = load("studyflow_sessions", []);

function displaySessions() {
  const list = $("plannerList");
  list.replaceChildren();
  if (!sessions.length) {
    const p = document.createElement("div");
    p.className = "empty";
    p.textContent = t("empty");
    list.append(p);
  }
  [...sessions]
    .sort((a, b) => a.time.localeCompare(b.time))
    .forEach((s) => {
      const row = document.createElement("div");
      row.className = "task-item";
      const subject = document.createElement("span");
      subject.textContent = s.subject;
      const time = document.createElement("strong");
      time.textContent = s.time;
      const btn = document.createElement("button");
      btn.className = "delete-btn";
      btn.textContent = t("del");
      btn.addEventListener("click", () => {
        sessions = sessions.filter((x) => x !== s);
        save("studyflow_sessions", sessions);
        displaySessions();
      });
      row.append(subject, time, btn);
      list.append(row);
    });
}

$("plannerForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const subject = $("subjectInput").value.trim();
  if (!subject || !$("studyTime").value) return;
  sessions.push({ subject, time: $("studyTime").value });
  save("studyflow_sessions", sessions);
  $("subjectInput").value = "";
  $("studyTime").value = "";
  displaySessions();
});

// ---------- POMODORO TIMER ----------
const DURATIONS = { focus: 25 * 60, break: 5 * 60 };
let mode = "focus";
let timeLeft = DURATIONS.focus;
let endTime = null;
let interval = null;
const today = () => new Date().toISOString().slice(0, 10);
let stats = load("studyflow_focus", { date: today(), count: 0 });
if (stats.date !== today()) stats = { date: today(), count: 0 };

function updateTimerDisplay() {
  const m = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const s = String(timeLeft % 60).padStart(2, "0");
  $("timer").textContent = `${m}:${s}`;
  document.title = interval
    ? `${m}:${s} · StudyFlow`
    : "StudyFlow | Student Planner";
  $("sessionCount").textContent = `${t("sessions")} ${stats.count}`;
}

function beep() {
  try {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    osc.connect(ctx.destination);
    osc.frequency.value = 880;
    osc.start();
    osc.stop(ctx.currentTime + 0.4);
  } catch {}
}

function stopTimer() {
  clearInterval(interval);
  interval = null;
}

function setMode(newMode) {
  stopTimer();
  mode = newMode;
  timeLeft = DURATIONS[mode];
  document
    .querySelectorAll("[data-mode]")
    .forEach((c) => c.classList.toggle("active", c.dataset.mode === mode));
  updateTimerDisplay();
}

$("startTimer").addEventListener("click", () => {
  if (interval) return;
  endTime = Date.now() + timeLeft * 1000; // no drift: always compare with real time
  interval = setInterval(() => {
    timeLeft = Math.max(0, Math.round((endTime - Date.now()) / 1000));
    updateTimerDisplay();
    if (timeLeft === 0) {
      stopTimer();
      beep();
      if (mode === "focus") {
        stats.count++;
        save("studyflow_focus", stats);
      }
      alert(mode === "focus" ? t("done_focus") : t("done_break"));
      setMode(mode === "focus" ? "break" : "focus");
    }
  }, 250);
});

$("pauseTimer").addEventListener("click", () => {
  stopTimer();
  updateTimerDisplay();
});
$("resetTimer").addEventListener("click", () => setMode(mode));
document
  .querySelectorAll("[data-mode]")
  .forEach((c) => c.addEventListener("click", () => setMode(c.dataset.mode)));

// ---------- EXPORT / IMPORT ----------
$("exportBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify({ tasks, sessions }, null, 2)], {
    type: "application/json",
  });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "studyflow-backup.json";
  a.click();
  URL.revokeObjectURL(a.href);
});

$("importBtn").addEventListener("click", () => $("importFile").click());
$("importFile").addEventListener("change", async (e) => {
  try {
    const data = JSON.parse(await e.target.files[0].text());
    if (!Array.isArray(data.tasks) || !Array.isArray(data.sessions))
      throw new Error();
    tasks = data.tasks.map((x) => ({
      id: crypto.randomUUID(),
      due: "",
      completed: false,
      priority: "Low",
      ...x,
      name: String(x.name),
    }));
    sessions = data.sessions;
    save("studyflow_tasks", tasks);
    save("studyflow_sessions", sessions);
    displayTasks();
    displaySessions();
  } catch {
    alert(t("bad_file"));
  }
  e.target.value = "";
});

// ---------- INIT ----------
applyTheme();
applyLanguage();
