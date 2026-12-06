(function () {
  "use strict";

  const STORAGE_KEY = "medbio_quizbank_v1";
  const THEME_KEY = "medbio_quizbank_theme";
  const LETTERS = ["A", "B", "C", "D"];

  const DATA = window.MEDBIO_DATA || { lectures: [], upcoming: [] };
  const LECTURES = DATA.lectures || [];
  const UPCOMING = DATA.upcoming || [];

  // Build quick lookup maps
  const LECTURE_MAP = {};
  const QUESTION_MAP = {};
  LECTURES.forEach((lec) => {
    LECTURE_MAP[lec.id] = lec;
    lec.questions.forEach((q) => {
      QUESTION_MAP[q.id] = { ...q, lectureId: lec.id, lectureCode: lec.code, lectureTitle: lec.title };
    });
  });

  // ==================== PERSISTENT STATE (localStorage) ====================
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { answers: {}, bookmarks: {} };
      const parsed = JSON.parse(raw);
      return {
        answers: parsed.answers && typeof parsed.answers === "object" ? parsed.answers : {},
        bookmarks: parsed.bookmarks && typeof parsed.bookmarks === "object" ? parsed.bookmarks : {},
      };
    } catch {
      return { answers: {}, bookmarks: {} };
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn("Could not save progress to localStorage:", err);
    }
  }

  // ==================== SESSION STATE ====================
  let activeDept = "All";
  let searchQuery = "";

  // Current quiz session
  let session = {
    mode: "lecture",        // "lecture" | "lecture-mistakes" | "all-mistakes" | "bookmarks"
    lectureId: null,        // set when mode is lecture or lecture-mistakes
    title: "",
    kicker: "",
    questionIds: [],        // ordered list of qIds in this session
    sessionAnswers: {},     // used during retry modes so user can re-answer cleanly while updating master progress
    index: 0,
    shuffle: false,
    hideOptional: false,
  };

  // ==================== DOM REFS ====================
  const el = (id) => document.getElementById(id);

  const dashboardView = el("dashboardView");
  const quizView = el("quizView");
  const questionCard = el("questionCard");
  const summaryCard = el("summaryCard");

  // ==================== THEME ====================
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || "light";
    applyTheme(saved);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    el("themeIconSun").classList.toggle("hidden", theme === "dark");
    el("themeIconMoon").classList.toggle("hidden", theme === "light");
  }

  // ==================== HELPERS ====================
  function deptClass(dept) {
    const d = dept.toLowerCase();
    if (d.includes("micro")) return "dept-micro";
    if (d.includes("phys")) return "dept-phys";
    if (d.includes("gen")) return "dept-gen";
    return "dept-anat";
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getLectureStats(lec) {
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    const mistakeIds = [];
    lec.questions.forEach((q) => {
      const rec = state.answers[q.id];
      if (rec && typeof rec.selected === "number") {
        answered++;
        if (rec.correct) {
          correct++;
        } else {
          wrong++;
          mistakeIds.push(q.id);
        }
      }
    });
    return {
      total: lec.questions.length,
      answered,
      correct,
      wrong,
      mistakeIds,
      pct: lec.questions.length ? Math.round((answered / lec.questions.length) * 100) : 0,
      acc: answered ? Math.round((correct / answered) * 100) : null,
    };
  }

  function getGlobalStats() {
    let total = 0;
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    const allMistakeIds = [];

    LECTURES.forEach((lec) => {
      lec.questions.forEach((q) => {
        total++;
        const rec = state.answers[q.id];
        if (rec && typeof rec.selected === "number") {
          answered++;
          if (rec.correct) correct++;
          else {
            wrong++;
            allMistakeIds.push(q.id);
          }
        }
      });
    });

    const bookmarkIds = Object.keys(state.bookmarks).filter((id) => state.bookmarks[id] && QUESTION_MAP[id]);
    return { total, answered, correct, wrong, allMistakeIds, bookmarkIds };
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ==================== DASHBOARD RENDER ====================
  function renderDashboard() {
    dashboardView.classList.remove("hidden");
    quizView.classList.add("hidden");

    const g = getGlobalStats();
    el("statAnswered").textContent = g.answered;
    el("statTotal").textContent = g.total;
    const pct = g.total ? Math.round((g.answered / g.total) * 100) : 0;
    el("overallProgressBar").style.width = pct + "%";
    el("statPercent").textContent = `${pct}% completed across ${LECTURES.length} lectures`;

    el("statAccuracy").textContent = g.answered ? `${Math.round((g.correct / g.answered) * 100)}%` : "—";
    el("statCorrect").textContent = g.correct;
    el("statWrong").textContent = g.wrong;

    el("mistakesCountBadge").textContent = g.allMistakeIds.length;
    el("bookmarksCountBadge").textContent = g.bookmarkIds.length;

    renderDeptTabs();
    renderLectureCards();
    renderUpcoming();
  }

  function renderDeptTabs() {
    const depts = ["All", ...Array.from(new Set(LECTURES.map((l) => l.department)))];
    const container = el("deptTabs");
    container.innerHTML = "";
    depts.forEach((dept) => {
      const btn = document.createElement("button");
      btn.className = "dept-tab" + (activeDept === dept ? " active" : "");
      const count = dept === "All" ? LECTURES.length : LECTURES.filter((l) => l.department === dept).length;
      btn.textContent = `${dept} (${count})`;
      btn.addEventListener("click", () => {
        activeDept = dept;
        renderDeptTabs();
        renderLectureCards();
      });
      container.appendChild(btn);
    });
  }

  function renderLectureCards() {
    const grid = el("lectureGrid");
    const q = searchQuery.trim().toLowerCase();

    const filtered = LECTURES.filter((lec) => {
      if (activeDept !== "All" && lec.department !== activeDept) return false;
      if (!q) return true;
      return (
        lec.code.toLowerCase().includes(q) ||
        lec.title.toLowerCase().includes(q) ||
        lec.subtitle.toLowerCase().includes(q) ||
        lec.department.toLowerCase().includes(q)
      );
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="stat-card" style="grid-column:1/-1;text-align:center;padding:34px;">
        <strong>No lectures match "${escapeHtml(searchQuery)}"</strong>
        <p class="stat-meta">Try clearing the search bar or switching department tabs.</p>
      </div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((lec) => {
        const st = getLectureStats(lec);
        const accClass = st.acc === null ? "" : st.acc >= 80 ? "score-good" : st.acc >= 60 ? "score-mid" : "score-bad";
        const accLabel = st.acc === null ? "Not started" : `${st.correct}/${st.answered} correct (${st.acc}%)`;
        const primaryBtnText =
          st.answered === 0 ? "Start Quiz" : st.answered < st.total ? "Continue Quiz" : "Review Lecture";

        return `
          <article class="lecture-card">
            <div class="lec-card-top">
              <div class="lec-badges">
                <span class="lec-code">${escapeHtml(lec.code)}</span>
                <span class="dept-pill ${deptClass(lec.department)}">${escapeHtml(lec.department)}</span>
                ${lec.tag ? `<span class="tag-pill">${escapeHtml(lec.tag)}</span>` : ""}
              </div>
              <span class="lec-qcount">${st.total} Qs</span>
            </div>

            <h3 class="lec-title">${escapeHtml(lec.title)}</h3>
            <p class="lec-subtitle">${escapeHtml(lec.subtitle)}</p>

            <div class="lec-progress-row">
              <div class="lec-progress-meta">
                <span>${st.answered}/${st.total} answered (${st.pct}%)</span>
                <span class="${accClass}">${accLabel}</span>
              </div>
              <div class="progress-track sm">
                <div class="progress-fill" style="width:${st.pct}%"></div>
              </div>
            </div>

            <div class="lec-actions">
              <button class="btn btn-primary btn-sm" data-action="open" data-id="${lec.id}">${primaryBtnText}</button>
              ${
                st.wrong > 0
                  ? `<button class="btn btn-danger-outline btn-sm" data-action="mistakes" data-id="${lec.id}">Retry Mistakes (${st.wrong})</button>`
                  : ""
              }
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("button[data-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const action = btn.getAttribute("data-action");
        const id = btn.getAttribute("data-id");
        if (action === "open") startLectureQuiz(id);
        else if (action === "mistakes") startLectureMistakesQuiz(id);
      });
    });
  }

  function renderUpcoming() {
    el("upcomingCountLabel").textContent = `${UPCOMING.length} lectures coming soon (${UPCOMING.map((u) => u.code).join(", ")})`;
    el("upcomingGrid").innerHTML = UPCOMING.map(
      (u) => `
      <div class="upcoming-item">
        <strong>${escapeHtml(u.code)}: ${escapeHtml(u.title)}</strong>
        <span>${escapeHtml(u.week)} · ${escapeHtml(u.department)}${u.tag ? " · " + escapeHtml(u.tag) : ""}</span>
      </div>`
    ).join("");
  }

  // ==================== START QUIZ MODES ====================
  function startLectureQuiz(lecId, opts = {}) {
    const lec = LECTURE_MAP[lecId];
    if (!lec) return;

    const shuffle = Boolean(opts.shuffle);
    const hideOptional = Boolean(opts.hideOptional);

    let qs = lec.questions.slice();
    if (hideOptional) qs = qs.filter((q) => !q.optional);
    let ids = qs.map((q) => q.id);
    if (shuffle) ids = shuffleArray(ids);

    // Resume at first unanswered question (unless all answered or shuffled)
    let startIdx = 0;
    if (!shuffle) {
      const firstUnanswered = ids.findIndex((id) => !state.answers[id]);
      startIdx = firstUnanswered === -1 ? 0 : firstUnanswered;
    }

    session = {
      mode: "lecture",
      lectureId: lecId,
      title: lec.title,
      kicker: `${lec.code} · ${lec.department} · ${lec.week}`,
      questionIds: ids,
      sessionAnswers: {},
      index: startIdx,
      shuffle,
      hideOptional,
    };

    openQuizView();
  }

  function startLectureMistakesQuiz(lecId) {
    const lec = LECTURE_MAP[lecId];
    if (!lec) return;
    const st = getLectureStats(lec);
    if (st.mistakeIds.length === 0) {
      alert("You have no mistakes left in this lecture!");
      return;
    }

    session = {
      mode: "lecture-mistakes",
      lectureId: lecId,
      title: `${lec.title} — Mistakes Retry`,
      kicker: `${lec.code} · Retaking ${st.mistakeIds.length} Missed Question${st.mistakeIds.length > 1 ? "s" : ""}`,
      questionIds: st.mistakeIds.slice(),
      sessionAnswers: {},
      index: 0,
      shuffle: false,
      hideOptional: false,
    };

    openQuizView();
  }

  function startAllMistakesQuiz() {
    const g = getGlobalStats();
    if (g.allMistakeIds.length === 0) {
      alert("No mistakes recorded yet! Answer questions in any lecture, and missed questions will automatically collect here.");
      return;
    }

    session = {
      mode: "all-mistakes",
      lectureId: null,
      title: "All Mistakes Bank",
      kicker: `Cross-Lecture Drill · ${g.allMistakeIds.length} Missed Question${g.allMistakeIds.length > 1 ? "s" : ""}`,
      questionIds: g.allMistakeIds.slice(),
      sessionAnswers: {},
      index: 0,
      shuffle: false,
      hideOptional: false,
    };

    openQuizView();
  }

  function startBookmarksQuiz() {
    const g = getGlobalStats();
    if (g.bookmarkIds.length === 0) {
      alert("No flagged questions yet! Click the Flag button on any question to build your custom review deck.");
      return;
    }

    session = {
      mode: "bookmarks",
      lectureId: null,
      title: "Flagged Questions Review",
      kicker: `Custom Review · ${g.bookmarkIds.length} Flagged Question${g.bookmarkIds.length > 1 ? "s" : ""}`,
      questionIds: g.bookmarkIds.slice(),
      sessionAnswers: {},
      index: 0,
      shuffle: false,
      hideOptional: false,
    };

    openQuizView();
  }

  function openQuizView() {
    dashboardView.classList.add("hidden");
    quizView.classList.remove("hidden");
    questionCard.classList.remove("hidden");
    summaryCard.classList.add("hidden");

    el("quizKicker").textContent = session.kicker;
    el("quizTitle").textContent = session.title;

    // Mode banner & controls
    const isRetry = session.mode !== "lecture";
    const modeBanner = el("modeBanner");
    if (session.mode === "lecture-mistakes" || session.mode === "all-mistakes") {
      modeBanner.textContent = "Mistakes Retry Mode — Get them right to clear from mistakes!";
      modeBanner.classList.remove("hidden");
    } else if (session.mode === "bookmarks") {
      modeBanner.textContent = "Flagged Questions Mode";
      modeBanner.classList.remove("hidden");
    } else {
      modeBanner.classList.add("hidden");
    }

    el("shuffleToggle").checked = session.shuffle;

    // Show "Skip Optional Qs" toggle only if current lecture contains optional questions
    const hasOptional =
      session.mode === "lecture" &&
      LECTURE_MAP[session.lectureId].questions.some((q) => q.optional);
    el("hideOptionalWrap").classList.toggle("hidden", !hasOptional);
    el("hideOptionalToggle").checked = session.hideOptional;

    el("resetLectureBtn").classList.toggle("hidden", isRetry);

    renderQuizState();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== SESSION ANSWER ACCESSORS ====================
  // In normal "lecture" mode, answers read/write directly to persistent state.answers.
  // In retry/bookmark modes, answers start fresh in session.sessionAnswers so user can re-attempt,
  // AND every new answer immediately updates persistent state.answers (clearing mistakes once fixed!).
  function getAnswerRecord(qid) {
    if (session.mode === "lecture") return state.answers[qid] || null;
    return session.sessionAnswers[qid] || null;
  }

  function recordAnswer(qid, chosenIdx) {
    const q = QUESTION_MAP[qid];
    if (!q) return;
    const rec = {
      selected: chosenIdx,
      correct: chosenIdx === q.answer,
      timestamp: Date.now(),
    };

    // Always update device-saved master progress
    state.answers[qid] = rec;
    saveState();

    // Also record in sessionAnswers when in retry/bookmark mode
    if (session.mode !== "lecture") {
      session.sessionAnswers[qid] = rec;
    }
  }

  // ==================== RENDER ACTIVE QUESTION ====================
  function renderQuizState() {
    const total = session.questionIds.length;
    if (total === 0) {
      showSummary();
      return;
    }

    if (session.index < 0) session.index = 0;
    if (session.index >= total) session.index = total - 1;

    // Update top counters
    let answeredCount = 0;
    let correctCount = 0;
    let wrongCount = 0;
    session.questionIds.forEach((id) => {
      const rec = getAnswerRecord(id);
      if (rec) {
        answeredCount++;
        if (rec.correct) correctCount++;
        else wrongCount++;
      }
    });

    el("counterProgress").textContent = `${session.index + 1}/${total}`;
    el("counterCorrect").textContent = correctCount;
    el("counterWrong").textContent = wrongCount;
    el("counterAcc").textContent = answeredCount ? `${Math.round((correctCount / answeredCount) * 100)}%` : "0%";
    el("quizProgressFill").style.width = `${Math.round((answeredCount / total) * 100)}%`;

    // Render navigator dots
    const nav = el("qNavStrip");
    nav.innerHTML = session.questionIds
      .map((id, i) => {
        const rec = getAnswerRecord(id);
        const cls = ["q-dot"];
        if (i === session.index) cls.push("is-current");
        if (rec) cls.push(rec.correct ? "is-correct" : "is-wrong");
        if (state.bookmarks[id]) cls.push("is-flagged");
        return `<button class="${cls.join(" ")}" data-qidx="${i}" title="Question ${i + 1}">${i + 1}</button>`;
      })
      .join("");

    nav.querySelectorAll(".q-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        session.index = Number(dot.getAttribute("data-qidx"));
        questionCard.classList.remove("hidden");
        summaryCard.classList.add("hidden");
        renderQuizState();
      });
    });

    // Current question details
    const qid = session.questionIds[session.index];
    const q = QUESTION_MAP[qid];
    const rec = getAnswerRecord(qid);

    el("qNumberBadge").textContent = `Question ${session.index + 1} of ${total}`;

    // Show source lecture badge in cross-lecture modes
    const srcBadge = el("qSourceBadge");
    if (session.mode === "all-mistakes" || session.mode === "bookmarks") {
      srcBadge.textContent = `${q.lectureCode} · ${q.lectureTitle}`;
      srcBadge.classList.remove("hidden");
    } else {
      srcBadge.classList.add("hidden");
    }

    el("qOptionalBadge").classList.toggle("hidden", !q.optional);

    const noteBanner = el("studyNoteBanner");
    if (q.note) {
      noteBanner.textContent = q.note;
      noteBanner.classList.remove("hidden");
    } else {
      noteBanner.classList.add("hidden");
    }

    // Bookmark button
    const isFlagged = Boolean(state.bookmarks[qid]);
    el("flagBtn").classList.toggle("flagged", isFlagged);
    el("flagBtnText").textContent = isFlagged ? "Flagged" : "Flag";

    // Question stem
    el("qStem").textContent = q.q;

    // Options
    const optList = el("optionsList");
    optList.innerHTML = q.options
      .map((optText, idx) => {
        const classes = ["option-btn"];
        if (rec) {
          if (idx === q.answer) classes.push("opt-correct");
          else if (idx === rec.selected && !rec.correct) classes.push("opt-wrong");
          else classes.push("opt-dimmed");
        }
        return `
          <button class="${classes.join(" ")}" data-opt="${idx}" ${rec ? "disabled" : ""}>
            <span class="opt-letter">${LETTERS[idx]}</span>
            <span class="opt-text">${escapeHtml(optText)}</span>
          </button>
        `;
      })
      .join("");

    if (!rec) {
      optList.querySelectorAll(".option-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const chosen = Number(btn.getAttribute("data-opt"));
          recordAnswer(qid, chosen);
          renderQuizState();
        });
      });
    }

    // Explanation panel
    const expBox = el("explanationBox");
    if (rec) {
      expBox.classList.remove("hidden", "is-correct", "is-wrong");
      expBox.classList.add(rec.correct ? "is-correct" : "is-wrong");
      el("expVerdict").textContent = rec.correct ? "✓ Correct!" : "✕ Incorrect — Added to your Mistakes list";
      el("expKey").textContent = `Correct Answer: ${LETTERS[q.answer]}`;
      el("expBody").textContent = q.explanation || `The correct answer is ${LETTERS[q.answer]}: ${q.options[q.answer]}.`;
    } else {
      expBox.classList.add("hidden");
    }

    // Prev / Next buttons
    el("prevBtn").disabled = session.index === 0;
    const isLast = session.index === total - 1;
    el("nextBtn").textContent = isLast ? "Finish & View Results →" : "Next Question →";
  }

  // ==================== SUMMARY & MISTAKES RETAKE ====================
  function showSummary() {
    questionCard.classList.add("hidden");
    summaryCard.classList.remove("hidden");

    const total = session.questionIds.length;
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    const sessionMistakes = [];
    const unansweredIndices = [];

    session.questionIds.forEach((id, idx) => {
      const rec = getAnswerRecord(id);
      if (!rec) {
        unanswered++;
        unansweredIndices.push(idx);
      } else if (rec.correct) {
        correct++;
      } else {
        wrong++;
        sessionMistakes.push({ q: QUESTION_MAP[id], rec });
      }
    });

    const answered = correct + wrong;
    const pct = answered ? Math.round((correct / answered) * 100) : 0;

    el("summaryScorePct").textContent = `${pct}%`;
    el("summaryKicker").textContent = session.kicker;
    el("sumCorrect").textContent = correct;
    el("sumWrong").textContent = wrong;
    el("sumUnanswered").textContent = unanswered;
    el("sumTotal").textContent = total;

    if (answered === 0) {
      el("summaryHeadline").textContent = "No questions answered yet";
      el("summarySubtext").textContent = "Jump back in to start answering questions and tracking your progress.";
    } else if (wrong === 0 && unanswered === 0) {
      el("summaryHeadline").textContent = "Perfect Score! 100% Mastered";
      el("summarySubtext").textContent = "Zero mistakes remaining in this session. You nailed every single question!";
    } else if (wrong === 0) {
      el("summaryHeadline").textContent = "Zero Mistakes So Far!";
      el("summarySubtext").textContent = `You answered ${correct} correctly with ${unanswered} remaining.`;
    } else {
      el("summaryHeadline").textContent = `Session Summary: ${correct}/${answered} Correct`;
      el("summarySubtext").textContent = `You missed ${wrong} question${wrong > 1 ? "s" : ""}. Retake just your mistakes below to lock them in!`;
    }

    // Retake Mistakes Only button
    const retakeMistakesBtn = el("retakeMistakesBtn");
    if (sessionMistakes.length > 0) {
      retakeMistakesBtn.classList.remove("hidden");
      retakeMistakesBtn.textContent = `Retake Mistakes Only (${sessionMistakes.length})`;
      retakeMistakesBtn.onclick = () => {
        const mistakeIds = sessionMistakes.map((m) => m.q.id);
        session = {
          mode: session.lectureId ? "lecture-mistakes" : "all-mistakes",
          lectureId: session.lectureId,
          title: session.lectureId
            ? `${LECTURE_MAP[session.lectureId].title} — Mistakes Retry`
            : "Mistakes Retry",
          kicker: `Retaking ${mistakeIds.length} Missed Question${mistakeIds.length > 1 ? "s" : ""}`,
          questionIds: mistakeIds,
          sessionAnswers: {},
          index: 0,
          shuffle: false,
          hideOptional: false,
        };
        openQuizView();
      };
    } else {
      retakeMistakesBtn.classList.add("hidden");
    }

    // Continue Unanswered button
    const contBtn = el("continueUnansweredBtn");
    if (unansweredIndices.length > 0) {
      contBtn.classList.remove("hidden");
      contBtn.textContent = `Finish Unanswered (${unansweredIndices.length})`;
      contBtn.onclick = () => {
        session.index = unansweredIndices[0];
        questionCard.classList.remove("hidden");
        summaryCard.classList.add("hidden");
        renderQuizState();
      };
    } else {
      contBtn.classList.add("hidden");
    }

    // Retake Full Lecture button
    const retakeFullBtn = el("retakeFullBtn");
    if (session.lectureId) {
      retakeFullBtn.classList.remove("hidden");
      retakeFullBtn.onclick = () => resetCurrentLecture(true);
    } else {
      retakeFullBtn.classList.add("hidden");
    }

    // Detailed Mistakes Review List
    const reviewWrap = el("mistakesReviewWrap");
    const reviewList = el("mistakesReviewList");
    if (sessionMistakes.length > 0) {
      reviewWrap.classList.remove("hidden");
      reviewList.innerHTML = sessionMistakes
        .map(
          ({ q, rec }, i) => `
          <div class="mistake-item">
            <div class="mistake-item-q">${i + 1}. ${escapeHtml(q.q)}</div>
            <div class="mistake-item-row mistake-yours">Your answer: ${LETTERS[rec.selected]}. ${escapeHtml(q.options[rec.selected])}</div>
            <div class="mistake-item-row mistake-correct">Correct answer: ${LETTERS[q.answer]}. ${escapeHtml(q.options[q.answer])}</div>
            <div class="mistake-exp"><strong>Explanation:</strong> ${escapeHtml(q.explanation || "")}</div>
          </div>`
        )
        .join("");
    } else {
      reviewWrap.classList.add("hidden");
      reviewList.innerHTML = "";
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetCurrentLecture(skipConfirm = false) {
    if (!session.lectureId) return;
    const lec = LECTURE_MAP[session.lectureId];
    if (!skipConfirm && !confirm(`Reset all saved answers for ${lec.code}: ${lec.title}?`)) return;
    lec.questions.forEach((q) => {
      delete state.answers[q.id];
    });
    saveState();
    startLectureQuiz(session.lectureId, {
      shuffle: session.shuffle,
      hideOptional: session.hideOptional,
    });
  }

  // ==================== EVENT LISTENERS ====================
  function bindEvents() {
    el("themeToggle").addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme");
      applyTheme(cur === "dark" ? "light" : "dark");
    });

    const goHome = () => renderDashboard();
    el("homeLogo").addEventListener("click", goHome);
    el("homeLogo").addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") goHome();
    });

    el("backToDashBtn").addEventListener("click", goHome);
    el("summaryBackBtn").addEventListener("click", goHome);

    el("allMistakesCard").addEventListener("click", startAllMistakesQuiz);
    el("bookmarksCard").addEventListener("click", startBookmarksQuiz);

    el("searchInput").addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderLectureCards();
    });

    el("prevBtn").addEventListener("click", () => {
      if (session.index > 0) {
        session.index--;
        renderQuizState();
      }
    });

    el("nextBtn").addEventListener("click", () => {
      if (session.index < session.questionIds.length - 1) {
        session.index++;
        renderQuizState();
      } else {
        showSummary();
      }
    });

    el("finishEarlyBtn").addEventListener("click", showSummary);
    el("resetLectureBtn").addEventListener("click", () => resetCurrentLecture(false));

    el("flagBtn").addEventListener("click", () => {
      const qid = session.questionIds[session.index];
      if (!qid) return;
      if (state.bookmarks[qid]) delete state.bookmarks[qid];
      else state.bookmarks[qid] = true;
      saveState();
      renderQuizState();
    });

    el("shuffleToggle").addEventListener("change", (e) => {
      const wantShuffle = e.target.checked;
      if (session.mode === "lecture") {
        startLectureQuiz(session.lectureId, {
          shuffle: wantShuffle,
          hideOptional: session.hideOptional,
        });
      } else {
        session.shuffle = wantShuffle;
        if (wantShuffle) session.questionIds = shuffleArray(session.questionIds);
        session.index = 0;
        renderQuizState();
      }
    });

    el("hideOptionalToggle").addEventListener("change", (e) => {
      if (session.mode === "lecture") {
        startLectureQuiz(session.lectureId, {
          shuffle: session.shuffle,
          hideOptional: e.target.checked,
        });
      }
    });

    // Keyboard shortcuts during quiz
    document.addEventListener("keydown", (e) => {
      if (quizView.classList.contains("hidden") || !summaryCard.classList.contains("hidden")) return;
      if (!el("backupModal").classList.contains("hidden")) return;
      if (e.target && ["INPUT", "TEXTAREA"].includes(e.target.tagName)) return;

      const key = e.key.toLowerCase();
      const qid = session.questionIds[session.index];
      if (!qid) return;

      const letterIdx = { a: 0, b: 1, c: 2, d: 3, "1": 0, "2": 1, "3": 2, "4": 3 }[key];
      if (letterIdx !== undefined && !getAnswerRecord(qid)) {
        recordAnswer(qid, letterIdx);
        renderQuizState();
      } else if (e.key === "ArrowRight" || e.key === "Enter") {
        e.preventDefault();
        el("nextBtn").click();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        el("prevBtn").click();
      } else if (key === "f") {
        el("flagBtn").click();
      }
    });

    // Backup modal
    const modal = el("backupModal");
    const feedback = el("backupFeedback");
    el("backupBtn").addEventListener("click", () => {
      feedback.classList.add("hidden");
      modal.classList.remove("hidden");
    });
    el("closeModalBtn").addEventListener("click", () => modal.classList.add("hidden"));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.add("hidden");
    });

    el("exportProgressBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `medbio-progress-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      feedback.textContent = "Backup file downloaded!";
      feedback.classList.remove("hidden");
    });

    el("importProgressInput").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed || typeof parsed !== "object") throw new Error("Invalid file");
          state = {
            answers: parsed.answers && typeof parsed.answers === "object" ? parsed.answers : {},
            bookmarks: parsed.bookmarks && typeof parsed.bookmarks === "object" ? parsed.bookmarks : {},
          };
          saveState();
          renderDashboard();
          feedback.textContent = "Progress restored successfully!";
          feedback.classList.remove("hidden");
        } catch {
          alert("Could not read that backup file. Please select a valid .json progress backup.");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    el("wipeAllProgressBtn").addEventListener("click", () => {
      if (!confirm("Erase ALL saved quiz progress and bookmarks on this device? This cannot be undone.")) return;
      state = { answers: {}, bookmarks: {} };
      saveState();
      renderDashboard();
      feedback.textContent = "All local progress cleared.";
      feedback.classList.remove("hidden");
    });
  }

  // ==================== INIT ====================
  initTheme();
  bindEvents();
  renderDashboard();
})();
