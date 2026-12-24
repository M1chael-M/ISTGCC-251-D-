// ДАТЫ ЭКЗАМЕНОВ, ЗАЧЁТОВ И АТТЕСТАЦИЙ — меняй здесь.
// type: "examen", "colocviu" или "atestare"; date: "ДД.ММ.ГГГГ".
window.EVALUARI_DATA = {
  "ISTGCC-251": [
    { subject: "Electrotehnica aplicată", type: "examen", date: "18.01.2027", time: "09:45", teacher: "Chiciuc A", room: "10-331", note: "" },
    { subject: "Termotehnica construcțiilor", type: "examen", date: "16.12.2026", time: "09:00", teacher: "Begleţ N.", room: "9-240", note: "" },
    { subject: "Hidraulica", type: "examen", date: "24.12.2026", time: "09:00", teacher: "Șaragov I.", room: "9-134", note: "" },
    { subject: "Clădiri civile", type: "examen", date: "18.12.2026", time: "09:00", teacher: "Ciobanu N.", room: "10-129", note: "" },
    { subject: "L. străină III", type: "examen", date: "14.12.2026", time: "09:00", teacher: "Cebotari S.", room: "10-112", note: "" },
    { subject: "Rezistența materialelor", type: "examen", date: "12.01.2027", time: "11:30", teacher: "Balan V.", room: "10-123", note: "" },
    { subject: "Materiale de construcții", type: "examen", date: "20.01.2027", time: "15:00", teacher: "Proaspăt E.", room: "9-P20", note: "" },
    { subject: "Matematici speciale", type: "examen", date: "22.01.2027", time: "14:00", teacher: "Leah I.", room: "10-416", note: "" }
  ],
  "ISTGCC-251 D": [
    { subject: "Electrotehnica aplicată", type: "examen", date: "18.01.2027", time: "09:45", teacher: "Chiciuc A", room: "10-331", note: "" },
    { subject: "Termotehnica construcțiilor", type: "examen", date: "16.12.2026", time: "09:00", teacher: "Begleț N.", room: "9-240", note: "" },
    { subject: "Hidraulica", type: "examen", date: "21.12.2026", time: "10:00", teacher: "Șaragov I.", room: "9-134", note: "" },
    { subject: "Clădiri civile", type: "examen", date: "18.12.2026", time: "09:00", teacher: "Ciobanu N.", room: "10-129", note: "" },
    { subject: "L. străină III", type: "examen", date: "14.12.2026", time: "09:00", teacher: "Cebotari S.", room: "10-112", note: "" },
    { subject: "Rezistența materialelor", type: "examen", date: "12.01.2027", time: "11:30", teacher: "Balan V.", room: "10-123", note: "" },
    { subject: "Matematici speciale", type: "examen", date: "22.01.2027", time: "14:00", teacher: "Leah I.", room: "10-416", note: "" },
    { subject: "Sisteme de alimentare cu gaze I", type: "examen", date: "20.01.2027", time: "11:30", teacher: "Haiducova M.", room: "9-332", note: "" },
    { subject: "RAAC", type: "examen", date: "15.01.2027", time: "09:45", teacher: "Chetrari N.", room: "9-142", note: "" },
    { subject: "Generatoare de căldură", type: "examen", date: "23.12.2026", time: "11:00", teacher: "Andoni N.", room: "9-242", note: "" }
  ]
};

(() => {
  const STORAGE_KEY = "orar-cfdp-group";
  // Luni 14 septembrie 2026 = începutul săptămânii impare (referință)
  const REF_MONDAY = Date.UTC(2026, 8, 14);

  const data = window.ORAR_DATA;
  if (!data) {
    document.body.innerHTML = "<p style='padding:2rem'>Datele orarului lipsesc (data.js).</p>";
    return;
  }

  const picker = document.getElementById("picker");
  const timetable = document.getElementById("timetable");
  const groupGrid = document.getElementById("group-grid");
  const activeGroupEl = document.getElementById("active-group");
  const weekBoard = document.getElementById("week-board");
  const btnChange = document.getElementById("btn-change");
  const currentWeekLabel = document.getElementById("current-week-label");

  const viewOrar = document.getElementById("view-orar");
  const viewTeme = document.getElementById("view-teme");
  const homeworkList = document.getElementById("homework-list");
  const temeActiveGroupEl = document.getElementById("teme-active-group");

  const viewCalendar = document.getElementById("view-calendar");
  const calGroupEl = document.getElementById("cal-active-group");
  const calInput = document.getElementById("cal-input");
  const calNative = document.getElementById("cal-native");
  const calError = document.getElementById("cal-error");
  const calResult = document.getElementById("cal-result");

  const viewEval = document.getElementById("view-evaluari");
  const evalList = document.getElementById("eval-list");
  const evalGroupEl = document.getElementById("eval-active-group");

  let evalTab = "active";
  let evalType = "all";

  let selectedGroup = localStorage.getItem(STORAGE_KEY) || "";
  let weekMode = "auto";
  let homeworkTab = "active";
  let calDate = startOfDay(new Date());

  const dayNames = ["Luni", "Marți", "Miercuri", "Joi", "Vineri", "Sâmbătă", "Duminică"];
  const monthNames = [
    "ianuarie", "februarie", "martie", "aprilie", "mai", "iunie",
    "iulie", "august", "septembrie", "octombrie", "noiembrie", "decembrie",
  ];

  const programLabels = {
    "ISTGCC-251": "Anul II · zi",
    "ISTGCC-251 D": "Anul II · zi (D)",
  };

  function startOfMonday(date) {
    const d = new Date(date);
    const day = (d.getDay() + 6) % 7; // Luni = 0
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - day);
    return d;
  }

  function detectCurrentWeekType(date = new Date()) {
    const monday = startOfMonday(date);
    const mondayUtc = Date.UTC(monday.getFullYear(), monday.getMonth(), monday.getDate());
    const weeks = Math.round((mondayUtc - REF_MONDAY) / (7 * 24 * 60 * 60 * 1000));
    return weeks % 2 === 0 ? "impara" : "para";
  }

  function effectiveWeek() {
    return weekMode === "auto" ? detectCurrentWeekType() : weekMode;
  }

  function todayDayName() {
    return dayNames[(new Date().getDay() + 6) % 7];
  }

  function escapeHtml(str) {
    return String(str || "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function weekLabel(weeks) {
    if (weeks === "impara") return "Impară";
    if (weeks === "para") return "Pară";
    return "Ambele";
  }

  function matchesWeek(lesson) {
    const mode = effectiveWeek();
    if (mode === "all") return true;
    if (lesson.weeks === "both") return true;
    return lesson.weeks === mode;
  }

  function updateWeekStatus() {
    const current = detectCurrentWeekType();
    const showing = effectiveWeek();
    const currentText = weekLabel(current);
    if (weekMode === "auto" || showing === current) {
      currentWeekLabel.innerHTML = `Săptămâna curentă: <strong>${escapeHtml(currentText)}</strong>`;
    } else if (showing === "all") {
      currentWeekLabel.innerHTML = `Săptămâna curentă: <strong>${escapeHtml(currentText)}</strong> · vezi toate`;
    } else {
      currentWeekLabel.innerHTML = `Săptămâna curentă: <strong>${escapeHtml(currentText)}</strong> · afișezi ${escapeHtml(weekLabel(showing)).toLowerCase()}`;
    }
  }

  function syncWeekButtons() {
    document.querySelectorAll(".week-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.week === weekMode);
    });
  }

  function renderPicker() {
    groupGrid.innerHTML = data.groupOrder
      .map((code) => {
        const label = programLabels[code] || "Grupa";
        return `<button type="button" class="group-card" data-group="${escapeHtml(code)}" role="listitem">
          <span class="code">${escapeHtml(code)}</span>
          <span class="meta">${escapeHtml(label)}</span>
        </button>`;
      })
      .join("");
  }

  function renderLesson(lesson) {
    const type = lesson.type || "";
    const typeBadge = type
      ? `<span class="badge type-${escapeHtml(type)}">${escapeHtml(type)}</span>`
      : "";
    const weekBadge =
      lesson.weeks === "both"
        ? ""
        : `<span class="badge week-${escapeHtml(lesson.weeks)}">${weekLabel(lesson.weeks)}</span>`;

    const teacher = lesson.teacher
      ? `<span><strong>Cadru:</strong> ${escapeHtml(lesson.teacher)}</span>`
      : "";
    const room = lesson.room
      ? `<span><strong>Sala:</strong> ${escapeHtml(lesson.room)}</span>`
      : "";

    return `<article class="lesson ${escapeHtml(type)}">
      <div class="lesson-top">
        <span class="time">${escapeHtml(lesson.time)}</span>
        ${typeBadge}
        ${weekBadge}
      </div>
      <p class="subject">${escapeHtml(lesson.subject || lesson.raw)}</p>
      <div class="meta-row">${teacher}${room}</div>
    </article>`;
  }

  function renderTimetable() {
    const groupData = data.groups[selectedGroup] || {};
    activeGroupEl.textContent = selectedGroup;
    updateWeekStatus();
    syncWeekButtons();

    const today = todayDayName();
    const mode = effectiveWeek();

    weekBoard.innerHTML = data.days
      .map((day) => {
        const lessons = (groupData[day] || []).filter(matchesWeek);
        const isToday = day === today;
        const body = lessons.length
          ? lessons.map(renderLesson).join("")
          : `<p class="empty-day">Fără ore în această zi${mode !== "all" ? " (pentru săptămâna selectată)" : ""}.</p>`;
        return `<section class="day-col${isToday ? " today" : ""}">
          <h3 class="day-head">${escapeHtml(day)}${isToday ? " · azi" : ""}</h3>
          <div class="day-body">${body}</div>
        </section>`;
      })
      .join("");
  }

  function parseHomeworkDate(str) {
    const [y, m, d] = String(str || "").split("-").map(Number);
    return new Date(y || 1970, (m || 1) - 1, d || 1);
  }

  function formatHomeworkDate(str) {
    return parseHomeworkDate(str).toLocaleDateString("ro-RO", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  }

  function isHomeworkActive(item) {
    const due = parseHomeworkDate(item.date);
    due.setHours(23, 59, 59, 999);
    return due.getTime() >= Date.now();
  }

  function renderHomeworkItem(item) {
    return `<article class="lesson homework-item">
      <div class="lesson-top">
        <span class="time">${escapeHtml(formatHomeworkDate(item.date))}</span>
      </div>
      <p class="subject">${escapeHtml(item.subject)}</p>
      <div class="meta-row"><span>${escapeHtml(item.task)}</span></div>
    </article>`;
  }

  function syncHomeworkTabs() {
    document.querySelectorAll("[data-homework-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.homeworkTab === homeworkTab);
    });
  }

  function renderHomework() {
    temeActiveGroupEl.textContent = selectedGroup || "—";

    if (!selectedGroup) {
      syncHomeworkTabs();
      homeworkList.innerHTML = `<p class="empty-day">Alege întâi grupa în fila „Orar" — temele se afișează separat pentru fiecare grupă.</p>`;
      return;
    }

    const all = ((window.HOMEWORK_DATA && window.HOMEWORK_DATA[selectedGroup]) || []).filter(
      (item) => item && item.date && (item.subject || item.task)
    );
    syncHomeworkTabs();

    const items = all
      .filter((item) => isHomeworkActive(item) === (homeworkTab === "active"))
      .sort((a, b) => {
        const diff = parseHomeworkDate(a.date) - parseHomeworkDate(b.date);
        return homeworkTab === "active" ? diff : -diff;
      });

    homeworkList.innerHTML = items.length
      ? items.map(renderHomeworkItem).join("")
      : `<p class="empty-day">${
          homeworkTab === "active" ? "Nu sunt teme active momentan." : "Arhiva este goală deocamdată."
        }</p>`;
  }

  // --- Evaluări (date din evaluari.js) ---
  const evalTypes = {
    atestare: "Atestare",
    colocviu: "Colocviu",
    examen: "Examen",
  };

  const evalAliases = {
    "аттестация": "atestare",
    "зачет": "colocviu",
    "зачёт": "colocviu",
    "экзамен": "examen",
  };

  function getEvaluations() {
    const list = (window.EVALUARI_DATA && window.EVALUARI_DATA[selectedGroup]) || [];
    return list
      .filter((item) => item && item.subject)
      .map((item) => {
        const type = String(item.type || "").trim().toLowerCase();
        return { ...item, type: evalAliases[type] || type, day: parseDateInput(item.date), date: String(item.date || "").trim() };
      });
  }

  // Sortare după dată, apoi după oră. Datele greșite apar primele, ca să fie observate.
  function compareEvaluations(a, b) {
    const rank = (x) => (x.day ? x.day.getTime() : x.date ? 0 : Number.MAX_SAFE_INTEGER);
    const diff = rank(a) - rank(b);
    return diff || String(a.time || "").padStart(5, "0").localeCompare(String(b.time || "").padStart(5, "0"));
  }

  function daysLeftText(day) {
    const days = Math.round((day - startOfDay(new Date())) / (24 * 60 * 60 * 1000));
    if (days < 0) return "";
    if (days === 0) return "azi";
    if (days === 1) return "mâine";
    return days < 20 ? `peste ${days} zile` : `peste ${days} de zile`;
  }

  function renderEvaluation(item, { inCalendar = false } = {}) {
    const known = Object.prototype.hasOwnProperty.call(evalTypes, item.type);
    const typeText = known ? evalTypes[item.type] : item.type || "Evaluare";
    const typeClass = known ? ` type-${item.type}` : "";

    let dateText = item.date ? `Dată greșită: ${item.date}` : "Data urmează";
    let left = "";
    if (item.day) {
      dateText = `${dayNames[(item.day.getDay() + 6) % 7]}, ${formatDateInput(item.day)}`;
      left = daysLeftText(item.day);
    }
    const when = inCalendar ? item.time || "Ora neanunțată" : [dateText, item.time].filter(Boolean).join(" · ");

    const teacher = item.teacher
      ? `<span><strong>Cadru:</strong> ${escapeHtml(item.teacher)}</span>`
      : "";
    const room = item.room ? `<span><strong>Sala:</strong> ${escapeHtml(item.room)}</span>` : "";
    const note = item.note ? `<span>${escapeHtml(item.note)}</span>` : "";
    const link =
      !inCalendar && item.day
        ? `<button type="button" class="eval-link" data-date="${formatDateIso(item.day)}">Vezi în calendar</button>`
        : "";

    const tile = inCalendar
      ? ""
      : `<div class="eval-date" aria-hidden="true">${
          item.day
            ? `<strong>${item.day.getDate()}</strong><span>${monthNames[item.day.getMonth()].slice(0, 3)}</span>`
            : "<strong>?</strong>"
        }</div>`;

    return `<article class="lesson evaluation${typeClass}">
      ${tile}<div>
      <div class="lesson-top">
        <span class="time">${escapeHtml(when)}</span>
        <span class="badge${typeClass}">${escapeHtml(typeText)}</span>
        ${left && !inCalendar ? `<span class="badge week-impara">${escapeHtml(left)}</span>` : ""}
      </div>
      <p class="subject">${escapeHtml(item.subject)}</p>
      <div class="meta-row">${teacher}${room}${note}</div>
      ${link}
      </div>
    </article>`;
  }

  function renderEvaluations() {
    evalGroupEl.textContent = selectedGroup || "—";

    document.querySelectorAll("[data-eval-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.evalTab === evalTab);
    });
    document.querySelectorAll("[data-eval-type]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.evalType === evalType);
    });

    if (!selectedGroup) {
      evalList.innerHTML = `<p class="empty-day">Alege întâi grupa în fila „Orar" — evaluările se afișează separat pentru fiecare grupă.</p>`;
      return;
    }

    const today = startOfDay(new Date());
    const items = getEvaluations()
      .filter((item) => evalType === "all" || item.type === evalType)
      .filter((item) => (!item.day || item.day >= today) === (evalTab === "active"))
      .sort((a, b) => (evalTab === "active" ? compareEvaluations(a, b) : compareEvaluations(b, a)));

    evalList.innerHTML = items.length
      ? items.map((item) => renderEvaluation(item)).join("")
      : `<p class="empty-day">${
          evalTab === "active" ? "Nu sunt evaluări programate momentan." : "Arhiva este goală deocamdată."
        }</p>`;
  }

  function startOfDay(date) {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d;
  }

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function formatDateInput(date) {
    return `${pad2(date.getDate())}.${pad2(date.getMonth() + 1)}.${date.getFullYear()}`;
  }

  function formatDateIso(date) {
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
  }

  function isSameDay(a, b) {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  }

  // Acceptă: 05.10.2026 · 5.10.2026 · 05/10/2026 · 05-10-2026 · 05 10 2026 · 2026-10-05
  function parseDateInput(str) {
    const text = String(str || "").trim();
    let y;
    let mo;
    let d;
    let m = text.match(/^(\d{1,2})[.\/\-\s]+(\d{1,2})[.\/\-\s]+(\d{4})$/);
    if (m) {
      d = Number(m[1]);
      mo = Number(m[2]);
      y = Number(m[3]);
    } else {
      m = text.match(/^(\d{4})[.\/\-](\d{1,2})[.\/\-](\d{1,2})$/);
      if (!m) return null;
      y = Number(m[1]);
      mo = Number(m[2]);
      d = Number(m[3]);
    }
    const date = new Date(y, mo - 1, d);
    if (date.getFullYear() !== y || date.getMonth() !== mo - 1 || date.getDate() !== d) return null;
    return date;
  }

  function showCalError(message) {
    calError.textContent = message || "";
    calError.hidden = !message;
    calInput.classList.toggle("invalid", Boolean(message));
  }

  function renderCalendar() {
    calGroupEl.textContent = selectedGroup || "—";

    if (!selectedGroup) {
      calResult.innerHTML = `<p class="empty-day">Alege întâi grupa în fila „Orar" — orarul pe zi se afișează pentru grupa ta.</p>`;
      return;
    }

    const dayName = dayNames[(calDate.getDay() + 6) % 7];
    const weekType = detectCurrentWeekType(calDate);
    const isToday = isSameDay(calDate, new Date());
    const groupData = data.groups[selectedGroup] || {};
    const isWeekend = !data.days.includes(dayName);

    const lessons = (groupData[dayName] || [])
      .filter((lesson) => lesson.weeks === "both" || lesson.weeks === weekType)
      .sort((a, b) => (a.slot || 0) - (b.slot || 0));

    const dateText = `${calDate.getDate()} ${monthNames[calDate.getMonth()]} ${calDate.getFullYear()}`;
    const evals = getEvaluations()
      .filter((item) => item.day && isSameDay(item.day, calDate))
      .sort(compareEvaluations);
    const exams = evals.filter((item) => item.type === "examen");
    const evalBody = (exams.length ? exams : evals).map((item) => renderEvaluation(item, { inCalendar: true })).join("");

    const hasEval = evals.length > 0;
    const status = exams.length
      ? `Săptămâna <strong>${escapeHtml(weekLabel(weekType).toLowerCase())}</strong> · zi de examen`
      : isWeekend
      ? `Săptămâna <strong>${escapeHtml(weekLabel(weekType).toLowerCase())}</strong> · ${hasEval ? "evaluare" : "zi liberă"}`
      : `Săptămâna <strong>${escapeHtml(weekLabel(weekType).toLowerCase())}</strong> · ${lessons.length} ${lessons.length === 1 ? "oră" : "ore"}`;

    let body;
    if (exams.length || (isWeekend && evals.length)) {
      body = "";
    } else if (isWeekend) {
      body = `<p class="empty-day">Zi liberă — ${escapeHtml(dayName.toLowerCase())} nu sunt ore.</p>`;
    } else if (!lessons.length) {
      body = `<p class="empty-day">Fără ore în această zi (săptămâna ${escapeHtml(weekLabel(weekType).toLowerCase())}).</p>`;
    } else {
      body = lessons.map(renderLesson).join("");
    }

    calResult.innerHTML = `<section class="day-col${isToday ? " today" : ""}">
      <h3 class="day-head">${escapeHtml(dayName)} · ${escapeHtml(dateText)}${isToday ? " · azi" : ""}</h3>
      <div class="day-body">
        <p class="week-status">${status}</p>
        ${evalBody}
        ${body}
      </div>
    </section>`;
  }

  function setCalDate(date, { syncText = true } = {}) {
    const changed = !isSameDay(date, calDate);
    calDate = startOfDay(date);
    if (syncText) calInput.value = formatDateInput(calDate);
    calNative.value = formatDateIso(calDate);
    showCalError("");
    if (changed || syncText) renderCalendar();
  }

  function shiftCalDate(days) {
    setCalDate(new Date(calDate.getFullYear(), calDate.getMonth(), calDate.getDate() + days));
  }

  function commitCalInput() {
    const raw = calInput.value.trim();
    if (!raw) {
      showCalError("Scrie o dată, de exemplu 05.10.2026.");
      return;
    }
    const parsed = parseDateInput(raw);
    if (!parsed) {
      showCalError("Dată invalidă. Folosește formatul zz.ll.aaaa, de exemplu 05.10.2026.");
      return;
    }
    setCalDate(parsed);
  }

  const views = { orar: viewOrar, teme: viewTeme, calendar: viewCalendar, evaluari: viewEval };

  function switchView(view) {
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      const isActive = btn.dataset.view === view;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    Object.entries(views).forEach(([name, el]) => {
      const show = name === view;
      el.hidden = !show;
      el.classList.toggle("hidden", !show);
    });

    if (view === "teme") renderHomework();
    if (view === "evaluari") renderEvaluations();
    if (view === "calendar") {
      calInput.value = formatDateInput(calDate);
      calNative.value = formatDateIso(calDate);
      showCalError("");
      renderCalendar();
    }
  }

  function showPicker() {
    picker.hidden = false;
    picker.classList.remove("hidden");
    timetable.hidden = true;
    timetable.classList.add("hidden");
  }

  function showTimetable() {
    picker.hidden = true;
    picker.classList.add("hidden");
    timetable.hidden = false;
    timetable.classList.remove("hidden");
    renderTimetable();
  }

  function selectGroup(code) {
    selectedGroup = code;
    localStorage.setItem(STORAGE_KEY, code);
    showTimetable();
  }

  groupGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-group]");
    if (!btn) return;
    selectGroup(btn.dataset.group);
  });

  btnChange.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    selectedGroup = "";
    showPicker();
  });

  document.querySelectorAll(".week-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      weekMode = btn.dataset.week;
      renderTimetable();
    });
  });

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  document.querySelectorAll("[data-homework-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      homeworkTab = btn.dataset.homeworkTab;
      renderHomework();
    });
  });

  // --- Evaluări ---
  document.querySelectorAll("[data-eval-tab], [data-eval-type]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.evalTab) evalTab = btn.dataset.evalTab;
      if (btn.dataset.evalType) evalType = btn.dataset.evalType;
      renderEvaluations();
    });
  });

  evalList.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-date]");
    if (!btn) return;
    calDate = parseDateInput(btn.dataset.date);
    switchView("calendar");
  });

  // --- Calendar: scriere manuală a datei ---
  calInput.addEventListener("input", () => {
    const digitsOnly = /^\d{8}$/.test(calInput.value.trim());
    if (digitsOnly) {
      const v = calInput.value.trim();
      calInput.value = `${v.slice(0, 2)}.${v.slice(2, 4)}.${v.slice(4)}`;
    }
    const parsed = parseDateInput(calInput.value);
    if (parsed) {
      setCalDate(parsed, { syncText: false });
    } else if (calInput.classList.contains("invalid")) {
      // utilizatorul corectează textul — ascunde eroarea veche
      showCalError("");
    }
  });

  // La click/focus selectează tot textul — o dată nouă o înlocuiește direct pe cea veche
  calInput.addEventListener("focus", () => {
    setTimeout(() => calInput.select(), 0);
  });

  calInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      commitCalInput();
    }
  });

  calInput.addEventListener("change", commitCalInput);

  // --- Calendar: alegere din calendarul nativ ---
  calNative.addEventListener("click", () => {
    try {
      if (typeof calNative.showPicker === "function") calNative.showPicker();
    } catch (_) {
      /* unele browsere nu permit showPicker — rămâne comportamentul implicit */
    }
  });

  calNative.addEventListener("change", () => {
    const parsed = parseDateInput(calNative.value);
    if (parsed) setCalDate(parsed);
  });

  document.getElementById("cal-prev").addEventListener("click", () => shiftCalDate(-1));
  document.getElementById("cal-next").addEventListener("click", () => shiftCalDate(1));
  document.getElementById("cal-today").addEventListener("click", () => setCalDate(new Date()));

  renderPicker();

  if (selectedGroup && data.groups[selectedGroup]) {
    showTimetable();
  } else {
    selectedGroup = "";
    localStorage.removeItem(STORAGE_KEY);
    showPicker();
  }
})();
