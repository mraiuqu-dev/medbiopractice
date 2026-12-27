(function () {
  "use strict";
  const STORAGE_KEY = "medbio_quizbank_v1";
  const THEME_KEY = "medbio_quizbank_theme_v2";
  const NAV_KEY = "medbio_quizbank_nav_v1";
  const LETTERS = ["A", "B", "C", "D"];
  const AR_LETTERS = ["أ", "ب", "ج", "د"];
  const DRIVE_LINKS = window.DRIVE_LINKS || {};
  const SELF_LEARN = window.CPIT_SELF_LEARN || null;
  const CPIT_SAMPLE_QUESTIONS = window.CPIT_SAMPLE_QUESTIONS || null;
  const SUBJECTS = [window.SUBJECT_PHY101, window.SUBJECT_CPIT110, window.SUBJECT_ISLAMIC101].filter(Boolean);
  const SUBJECT_MAP = {}, LECTURE_MAP = {}, QUESTION_MAP = {};
  const MEDBIO_BASE = window.MEDBIO_GENERATED || { lectures: [] };
  const MEDBIO_BASE_LECTURES = MEDBIO_BASE.lectures || [];
  const MEDBIO_BASE_QUESTION_IDS = new Set(
    MEDBIO_BASE_LECTURES.flatMap(lecture => lecture.questions || []).map(question => question.id)
  );
  const MEDBIO_DOCTOR_IMPORTS = window.MEDBIO_DOCTOR_IMPORTS || [];
  const MEDBIO_IMPORTED_QUESTION_IDS = new Set();
  const MEDBIO_GENERATED = {
    ...MEDBIO_BASE,
    lectures: MEDBIO_BASE_LECTURES.map(lecture => {
      const imported = MEDBIO_DOCTOR_IMPORTS.find(group => group.lectureId === lecture.id);
      if (!imported) return lecture;
      imported.questions.forEach(question => {
        if (MEDBIO_BASE_QUESTION_IDS.has(question.id) || MEDBIO_IMPORTED_QUESTION_IDS.has(question.id)) {
          throw new Error(`Duplicate Medical Biology question ID: ${question.id}`);
        }
        MEDBIO_IMPORTED_QUESTION_IDS.add(question.id);
      });
      return { ...lecture, questions: [...(lecture.questions || []), ...imported.questions] };
    })
  };
  MEDBIO_DOCTOR_IMPORTS.forEach(group => {
    if (!MEDBIO_BASE_LECTURES.some(lecture => lecture.id === group.lectureId)) {
      throw new Error(`Unknown lecture for doctor questions: ${group.lectureId}`);
    }
  });
  const MEDBIO_MODULE_LAYOUT_VERSION = (() => {
    let hash = 2166136261;
    const ids = MEDBIO_BASE_LECTURES.flatMap(lecture => lecture.questions || []).map(question => question.id);
    for (const character of `all-lectures-v4:${ids.join("|")}`) {
      hash ^= character.charCodeAt(0);
      hash = Math.imul(hash, 16777619);
    }
    return `all-lectures-v4-${(hash >>> 0).toString(36)}`;
  })();

  SUBJECTS.forEach(s => {
    SUBJECT_MAP[s.id] = s;
    (s.lectures || []).forEach(l => {
      LECTURE_MAP[l.id] = { ...l, subjectId: s.id };
      (l.questions || []).forEach(q => {
        QUESTION_MAP[q.id] = { ...q, subjectId: s.id, lectureId: l.id, lectureCode: l.code, lectureTitle: l.title };
      });

      (MEDBIO_GENERATED.lectures || []).forEach(l => {
        (l.questions || []).forEach(q => {
          QUESTION_MAP[q.id] = { ...q, subjectId: "phy101", lectureId: l.id, lectureCode: l.code, lectureTitle: l.title };
        });
      });
    });
  });

  if (SELF_LEARN) {
    SELF_LEARN.chapters.forEach(chapter => {
      chapter.versions.forEach(version => {
        const lectureId = `${chapter.id}_${version.id}`;
        const chapterNumber = Number((chapter.code.match(/\d+/) || [])[0]);
        const sourceLecture = SUBJECT_MAP.cpit110 && SUBJECT_MAP.cpit110.lectures.find(l => l.id === `cpit_ch${chapterNumber}`);
        const sourceQuestions = sourceLecture ? sourceLecture.questions : [];
        const chapterQuestions = version.questions.slice();
        for (const q of sourceQuestions) {
          if (chapterQuestions.length >= 30) break;
          chapterQuestions.push({
            q: [q.q, q.q_ar || q.q],
            options: q.options.map((text, index) => [text, q.options_ar ? q.options_ar[index] : text]),
            answer: q.answer,
            explanation: [q.explanation || "", q.explanation_ar || q.explanation || ""],
            sourceEnglish: true
          });
        }
        if (chapterQuestions.length < 30) throw new Error(`${chapter.code} ${version.id} needs at least 30 questions.`);
        version.questionCount = chapterQuestions.length;
        const questions = chapterQuestions.map((q, index) => ({
          id: `${lectureId}_q${index + 1}`,
          num: index + 1,
          q: q.q[0],
          q_ar: q.q[1],
          options: q.options.map(option => option[0]),
          options_ar: q.options.map(option => option[1]),
          answer: q.answer,
          explanation: q.explanation[0],
          explanation_ar: q.explanation[1],
          sourceEnglish: !!q.sourceEnglish
        }));
        const lecture = {
          id: lectureId,
          code: `${chapter.code} · ${version.id === "general" ? "GENERAL" : "RECOMMENDED"}`,
          week: "Chapter Questions",
          department: "Programming Practice",
          title: `${chapter.title[0]} — ${version.title[0]}`,
          title_ar: `${chapter.title[1]} — ${version.title[1]}`,
          subtitle: version.description[0],
          subtitle_ar: version.description[1],
          questions
        };
        LECTURE_MAP[lectureId] = { ...lecture, subjectId: "cpit110" };
        questions.forEach(q => {
          QUESTION_MAP[q.id] = {
            ...q,
            subjectId: "cpit110",
            lectureId,
            lectureCode: lecture.code,
            lectureTitle: lecture.title
          };
        });
      });
    });
  }

  if (CPIT_SAMPLE_QUESTIONS) {
    const lecture = CPIT_SAMPLE_QUESTIONS;
    LECTURE_MAP[lecture.id] = { ...lecture, subjectId: "cpit110" };
    lecture.questions.forEach((q, index) => {
      const question = {
        id: q.id,
        num: index + 1,
        q: q.q[0],
        q_ar: q.q[1],
        options: q.options.map(option => option[0]),
        options_ar: q.options.map(option => option[1]),
        answer: q.answer,
        explanation: q.explanation[0],
        explanation_ar: q.explanation[1]
      };
      LECTURE_MAP[lecture.id].questions[index] = question;
      QUESTION_MAP[question.id] = {
        ...question,
        subjectId: "cpit110",
        lectureId: lecture.id,
        lectureCode: lecture.code,
        lectureTitle: lecture.title
      };
    });
  }

  if (SELF_LEARN) {
    const mixedQuestions = SELF_LEARN.chapters.flatMap(chapter => {
      const lecture = LECTURE_MAP[`${chapter.id}_recommended`];
      return lecture ? lecture.questions : [];
    });
    LECTURE_MAP.cpit_exam_style_mixed = {
      id: "cpit_exam_style_mixed",
      code: "CPIT MIXED PRACTICE",
      week: "Exam-Style Practice",
      department: "Practice",
      title: "CPIT Exam-Style Mixed Practice",
      title_ar: "تدريب CPIT مختلط بأسلوب الاختبارات",
      subtitle: "Original exam-style questions across Chapters 1–7.",
      subtitle_ar: "أسئلة تدريبية أصلية بأسلوب الاختبارات من الفصول 1–7.",
      questions: mixedQuestions,
      subjectId: "cpit110"
    };
  }

  function loadState() {
    try {
      const p = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      const moduleLayoutChanged = p.medbioModuleLayoutVersion !== MEDBIO_MODULE_LAYOUT_VERSION;
      const st = {
        answers: p.answers || {},
        bookmarks: p.bookmarks || {},
        medbioModules: p.medbioModules && typeof p.medbioModules === "object" ? p.medbioModules : {},
        medbioModuleLayoutVersion: MEDBIO_MODULE_LAYOUT_VERSION
      };
      let mig = moduleLayoutChanged;
      if (moduleLayoutChanged) {
        const oldModules = st.medbioModules;
        const migratedAnswers = {};
        const oldProgressByIndex = {};
        Object.keys(oldModules).forEach(index => {
          const progress = oldModules[index];
          if (!progress || typeof progress !== "object") return;
          const answers = progress.answers && typeof progress.answers === "object" ? progress.answers : {};
          const previousAttempts = Array.isArray(progress.previousAttempts) ? [...progress.previousAttempts] : [];
          Object.entries(answers).forEach(([id, answer]) => {
            const existing = migratedAnswers[id];
            if (!existing || (Number(answer.timestamp) || 0) > (Number(existing.timestamp) || 0)) {
              migratedAnswers[id] = answer;
            }
          });
          const hasAttempt = Object.keys(answers).length || progress.deadlineAt || progress.timedOut || progress.completed;
          if (hasAttempt) {
            previousAttempts.push({
              answers: { ...answers },
              deadlineAt: progress.deadlineAt || null,
              timedOut: !!progress.timedOut,
              completed: !!progress.completed,
              savedAt: Date.now()
            });
          }
          oldProgressByIndex[index] = {
            legacyProgress: progress.legacyProgress || (progress.answers ? null : { ...progress }),
            previousAttempts
          };
        });
        st.medbioModules = {};
        getMedbioModules().forEach(module => {
          const oldProgress = oldProgressByIndex[module.index] || {};
          const answers = {};
          module.questionIds.forEach(id => {
            if (migratedAnswers[id]) answers[id] = migratedAnswers[id];
          });
          st.medbioModules[module.index] = {
            answers,
            legacyProgress: oldProgress.legacyProgress || null,
            previousAttempts: oldProgress.previousAttempts || [],
            deadlineAt: null,
            timedOut: false,
            completed: module.questionIds.every(id => !!answers[id])
          };
        });
      }
      for (let i = 1; i <= 23; i++) {
        const o = `l14-15_q${i}`, n = i <= 13 ? `l14_q${i}` : `l15_q${i - 13}`;
        if (st.answers[o] && !st.answers[n]) { st.answers[n] = st.answers[o]; mig = true; }
        if (st.bookmarks[o] && !st.bookmarks[n]) { st.bookmarks[n] = true; mig = true; }
      }
      for (let i = 1; i <= 32; i++) {
        const o = `l19-20_q${i}`, n = i <= 18 ? `l19_q${i}` : `l20_q${i - 18}`;
        if (st.answers[o] && !st.answers[n]) { st.answers[n] = st.answers[o]; mig = true; }
        if (st.bookmarks[o] && !st.bookmarks[n]) { st.bookmarks[n] = true; mig = true; }
      }
      if (mig) localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
      return st;
    } catch { return { answers: {}, bookmarks: {} }; }
  }

  let state = loadState();
  const saveState = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {} };
  let currentSubjectId = null, activeDept = "All", searchQuery = "";
  let moduleTimerInterval = null;
  let selfLearnLanguage = "en";
  let session = {
    mode: "lecture", lectureId: null, title: "", kicker: "",
    questionIds: [], optionOrders: {}, sessionAnswers: {}, generatedLectureId: null,
    moduleIndex: null, timerDeadlineAt: null, moduleReviewMode: false, moduleTimedOut: false,
    index: 0, shuffle: false, hideOptional: false,
    selfLearnChapter: null, studyVersionId: null, studyLang: "en"
  };

  const el = id => document.getElementById(id);
  const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const isUrl = u => typeof u === "string" && /^(https?:\/\/|\.\/)/i.test(u.trim());
  const isSelfLearnSession = () => Boolean(session.selfLearnChapter || session.studySource);
  const isArabicStudy = () => isSelfLearnSession() && session.studyLang === "ar";
  const isRtlSubj = () => Boolean((SUBJECT_MAP[currentSubjectId] && SUBJECT_MAP[currentSubjectId].rtl) || isArabicStudy());
  const getLetters = () => isRtlSubj() ? AR_LETTERS : LETTERS;
  const isGeneratedMode = mode => mode === "medbio-general" || mode === "medbio-recommended" ||
    mode === "medbio-recommended-lecture" || mode === "medbio-module" ||
    mode === "medbio-lecture-drill" || mode === "medbio-module-drill" ||
    mode === "medbio-doctor-examples" || mode === "medbio-past-papers" ||
    mode === "medbio-slide-mcqs" || mode === "lecture-autodrill";

  function modeLabel() {
    if (session.mode === "lecture-autodrill") return "Flagged Questions Auto-Drill";
    if (session.mode === "bookmarks") return "Flagged Questions Mode";
    if (session.mode === "general-mixed") return "General Practice Mixed Quiz";
    if (session.mode === "medbio-module") return session.moduleReviewMode ? "Module Review" : session.moduleTimedOut ? "Overtime · Continue Answering" : "Timed Module";
    if (session.mode === "medbio-recommended-lecture") return "Quiz by Lecture";
    if (session.mode === "medbio-doctor-examples") return session.medbioSourceFilter === "mistakes" ? "Doctor Examples · Retake Mistakes" : session.medbioSourceFilter === "flagged" ? "Doctor Examples · Flagged Questions" : "Important Doctor Examples";
    if (session.mode === "medbio-past-papers") return session.medbioSourceFilter === "mistakes" ? "Past Papers · Retake Mistakes" : session.medbioSourceFilter === "flagged" ? "Past Papers · Flagged Questions" : "Past Papers";
    if (session.mode === "medbio-slide-mcqs") return session.medbioSourceFilter === "mistakes" ? "Slide MCQs · Retake Mistakes" : session.medbioSourceFilter === "flagged" ? "Slide MCQs · Flagged Questions" : "Slide MCQs";
    if (session.mode === "medbio-lecture-drill") return "Lecture Auto Drill";
    if (session.mode === "medbio-module-drill") return "Module Auto Drill";
    if (session.mode === "medbio-recommended") return "Recommended Exam Practice";
    return "Mistakes Retry Mode — Answer correctly to clear!";
  }

  function updateAutodrillButton() {
    const isLectureQuiz = ["lecture", "medbio-recommended-lecture"].includes(session.mode) &&
      !!(session.lectureId || session.generatedLectureId);
    const flaggedCount = isLectureQuiz
      ? session.questionIds.filter(id => state.bookmarks[id]).length
      : 0;
    el("autodrillBlock").classList.toggle("hidden", !isLectureQuiz);
    el("autodrillBtn").textContent = `Auto-Drill Flagged Questions (${flaggedCount})`;
    el("autodrillBtn").disabled = flaggedCount === 0;
  }

  function setGlobalStudyLanguage(ar) {
    el("switchSubjectBtn").textContent = ar ? "⌂ الصفحة الرئيسية" : "⌂ Home";
    el("dashHomeBtn").textContent = ar ? "← جميع المواد" : "← Home (All Subjects)";
    el("backupBtn").textContent = ar ? "نسخ احتياطي" : "Backup";
    el("themeToggle").textContent = ar ? "المظهر" : "Theme";
    const reportLink = document.querySelector(".tg-header-btn");
    const reportTitle = document.querySelector(".tg-report-text strong");
    const reportDescription = document.querySelector(".tg-report-text span");
    const reportButton = document.querySelector(".tg-report-btn");
    const footerMeta = document.querySelector(".footer-meta");
    if (reportLink) reportLink.textContent = ar ? "الإبلاغ عن خطأ" : "Report Mistake";
    if (reportTitle) reportTitle.textContent = ar ? "هل لاحظت خطأ في سؤال أو إجابة؟" : "Found a mistake? / هل لاحظت خطأ في سؤال أو إجابة؟";
    if (reportDescription) reportDescription.textContent = ar ? "يرجى إرسال أي خطأ أو ملاحظة عبر بوت التليجرام" : "If there are mistakes, please send it to me through Telegram · يرجى إرسال أي خطأ أو ملاحظة عبر بوت التليجرام";
    if (reportButton) reportButton.textContent = ar ? "بوت التليجرام ↗" : "t.me/WebsiteTestBankBot ↗";
    if (footerMeta) footerMeta.textContent = ar
      ? "مركز دراسة السنة الأولى (PHY101 · CPIT110 · الثقافة الإسلامية) · مبني على أهداف الشرائح الرسمية · يُحفظ التقدم على هذا الجهاز فقط"
      : "First Year Study Hub (PHY101 · CPIT110 · الثقافة الإسلامية) · Built on Official Slide Objectives · Saved on this device only (changing devices resets progress unless backed up)";
  }

  function applyStudyQuizLabels() {
    if (!isSelfLearnSession()) {
      el("studyArabicToggle").classList.add("hidden");
      setGlobalStudyLanguage(false);
      el("counterProgress").previousElementSibling.textContent = "Q";
      el("quizHomeBtn").textContent = "⌂ Home";
      el("backToDashBtn").textContent = "← All Lectures";
      el("finishEarlyBtn").textContent = "Summary & Mistakes";
      el("resetLectureBtn").textContent = "Reset Lecture";
      el("shuffleToggle").nextElementSibling.textContent = "Shuffle Order";
      el("prevBtn").textContent = "← Previous";
      el("qShortcutsHint").textContent = "Keys: A–D · ←/→ · F flag";
      el("expReport").innerHTML = `If there are mistakes, please send it to me through <a href="https://t.me/WebsiteTestBankBot" target="_blank" rel="noopener noreferrer">t.me/WebsiteTestBankBot</a> ↗`;
      return;
    }
    const ar = isArabicStudy();
    setGlobalStudyLanguage(ar);
    el("studyArabicToggle").classList.remove("hidden");
    el("studyArabicToggle").textContent = ar ? "English" : "العربية";
    el("quizHomeBtn").textContent = ar ? "⌂ الصفحة الرئيسية" : "⌂ Home";
    el("backToDashBtn").textContent = session.studySource
      ? (ar ? "← قائمة التدريب" : "← Practice Menu")
      : (ar ? "← العودة إلى أسئلة الفصل" : "← Chapter MCQs");
    el("summaryBackBtn").textContent = session.studySource
      ? (ar ? "← قائمة التدريب" : "← Practice Menu")
      : (ar ? "← العودة إلى أسئلة الفصل" : "← Back to Chapter MCQs");
    el("finishEarlyBtn").textContent = ar ? "الملخص والأخطاء" : "Summary & Mistakes";
    el("resetLectureBtn").textContent = ar ? "إعادة الاختبار" : "Reset Lecture";
    el("shuffleToggle").nextElementSibling.textContent = ar ? "خلط الترتيب" : "Shuffle Order";
    el("prevBtn").textContent = ar ? "السابق ←" : "← Previous";
    el("counterProgress").previousElementSibling.textContent = ar ? "س" : "Q";
    el("qShortcutsHint").textContent = ar ? "مفاتيح: A–D · ←/→ · F للعلامة" : "Keys: A–D · ←/→ · F flag";
    el("expReport").innerHTML = ar
      ? `إذا لاحظت خطأ، أرسله عبر <a href="https://t.me/WebsiteTestBankBot" target="_blank" rel="noopener noreferrer">بوت التليجرام</a> ↗`
      : `If there are mistakes, please send it to me through <a href="https://t.me/WebsiteTestBankBot" target="_blank" rel="noopener noreferrer">t.me/WebsiteTestBankBot</a> ↗`;
  }

  function shuffleArr(a) {
    const c = a.slice();
    for (let i = c.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [c[i], c[j]] = [c[j], c[i]];
    }
    return c;
  }

  // Smart option shuffler: randomizes A/B/C/D on every question so answers aren't stuck on B,
  // while pinning "All of the above / جميع ما سبق" to D and preserving literal letter references like "أ + ب معاً".
  function isPinLastOption(text) {
    const s = String(text || "").trim();
    return /^(all|none|both)\s+of\s+the\s+(above|these)\.?$/i.test(s) ||
      /^(جميع ما سبق|كل ما سبق|لا شيء مما سبق|كل ما ذكر|جميع ما ذكر)\.?$/.test(s);
  }

  function hasLetterCrossRef(options) {
    return (options || []).some(opt => {
      const s = String(opt || "").trim();
      return /^(both\s+[a-d]\s*(and|&|\+)\s*[a-d]|[a-d]\s*[\+&]\s*[a-d](\s+only)?)\.?$/i.test(s) ||
        /^[أبجد]\s*\+\s*[أبجد]/.test(s);
    });
  }

  function buildOptionOrder(q) {
    const n = (q && q.options) ? q.options.length : 4;
    const base = Array.from({ length: n }, (_, i) => i);
    if (!q || n <= 1 || hasLetterCrossRef(q.options)) return base;
    if (isPinLastOption(q.options[n - 1])) {
      return [...shuffleArr(base.slice(0, n - 1)), n - 1];
    }
    return shuffleArr(base);
  }

  function getOptionOrder(qid) {
    if (!session.optionOrders[qid]) {
      session.optionOrders[qid] = buildOptionOrder(QUESTION_MAP[qid]);
    }
    return session.optionOrders[qid];
  }

  const deptCls = d => {
    const x = d.toLowerCase();
    return x.includes("micro") ? "dept-micro" : (x.includes("phys") || x.includes("python")) ? "dept-phys" : (x.includes("gen") || x.includes("logic")) ? "dept-gen" : "dept-anat";
  };

  function lecStats(l) {
    let ans = 0, cor = 0, wrg = 0; const m = [];
    (l.questions || []).forEach(q => {
      const r = state.answers[q.id];
      if (r && typeof r.selected === "number") { ans++; r.correct ? cor++ : (wrg++, m.push(q.id)); }
    });
    const t = (l.questions || []).length;
    return { total: t, answered: ans, correct: cor, wrong: wrg, mistakeIds: m, pct: t ? Math.round(ans / t * 100) : 0, acc: ans ? Math.round(cor / ans * 100) : null };
  }

  function subjStats(s) {
    let t = 0, ans = 0, cor = 0, wrg = 0; const m = [], qs = new Set();
    (s.lectures || []).forEach(l => (l.questions || []).forEach(q => {
      t++; qs.add(q.id);
      const r = state.answers[q.id];
      if (r && typeof r.selected === "number") { ans++; r.correct ? cor++ : (wrg++, m.push(q.id)); }
    }));
    return { total: t, answered: ans, correct: cor, wrong: wrg, allMistakeIds: m, bookmarkIds: Object.keys(state.bookmarks).filter(id => state.bookmarks[id] && qs.has(id)) };
  }

  function saveNav(view) {
    try {
      const payload = {
        view,
        subjectId: currentSubjectId,
        activeDept,
        searchQuery,
        studyLang: selfLearnLanguage
      };
      if (view === "quiz" || view === "summary") {
        payload.session = {
          mode: session.mode,
          lectureId: session.lectureId,
          generatedLectureId: session.generatedLectureId,
          title: session.title,
          kicker: session.kicker,
          questionIds: session.questionIds,
          optionOrders: session.optionOrders,
          sessionAnswers: session.sessionAnswers,
          autodrillReturnSession: session.autodrillReturnSession || null,
          autodrillReturnView: session.autodrillReturnView || null,
          moduleIndex: session.moduleIndex,
          timerDeadlineAt: session.timerDeadlineAt,
          moduleReviewMode: session.moduleReviewMode,
          moduleTimedOut: session.moduleTimedOut,
          moduleLayoutVersion: session.mode === "medbio-module" ? MEDBIO_MODULE_LAYOUT_VERSION : null,
          index: session.index,
          shuffle: session.shuffle,
          hideOptional: session.hideOptional,
          selfLearnChapter: session.selfLearnChapter,
          studyVersionId: session.studyVersionId,
          studySource: session.studySource || null,
          medbioDrillContext: session.medbioDrillContext || null,
          medbioDrillTarget: session.medbioDrillTarget || null,
          medbioSourceType: session.medbioSourceType || null,
          medbioSourceFilter: session.medbioSourceFilter || null,
          studyLang: session.studyLang,
          titleAr: session.titleAr,
          kickerAr: session.kickerAr
        };
      }
      localStorage.setItem(NAV_KEY, JSON.stringify(payload));
      let hash = "#home";
      if ((view === "dashboard" || view === "self-learn") && currentSubjectId) hash = `#${currentSubjectId}`;
      else if (view === "medbio-chooser") hash = "#phy101/practice";
      else if (view === "medbio-modules") hash = "#phy101/modules";
      else if (view === "medbio-lectures") hash = "#phy101/lectures";
      else if ((view === "quiz" || view === "summary") && currentSubjectId) {
        const part = session.lectureId || session.mode || "quiz";
        hash = view === "summary" ? `#${currentSubjectId}/${part}/summary` : `#${currentSubjectId}/${part}/q${session.index + 1}`;
      }
      if (location.hash !== hash) history.replaceState(null, "", hash);
    } catch {}
  }

  function openQuizViewUI() {
    el("landingView").classList.add("hidden");
    el("medbioChoiceView").classList.add("hidden");
    el("medbioModulesView").classList.add("hidden");
    el("medbioLectureChooserView").classList.add("hidden");
    el("dashboardView").classList.add("hidden");
    el("quizView").classList.remove("hidden");
    if (el("switchSubjectBtn")) el("switchSubjectBtn").classList.remove("hidden");
    const s = SUBJECT_MAP[currentSubjectId];
    if (s) {
      const _dir = (s.rtl || isArabicStudy()) ? "rtl" : "ltr";
      el("dashboardView").dir = _dir; el("quizView").dir = _dir;
      el("brandBadge").textContent = s.badge;
      el("headerTitle").textContent = isArabicStudy()
        ? (session.studySource === "sample" ? "أسئلة CPIT النموذجية" : session.studySource === "mixed" ? "تدريب CPIT المختلط" : "أسئلة فصول CPIT110")
        : session.selfLearnChapter ? "CPIT110 Chapter MCQs" : session.studySource ? "CPIT110 Practice" : s.fullName;
      el("headerSub").textContent = isArabicStudy() ? "أسئلة الفصول والاختبارات" : s.tagline;
    }
    el("quizKicker").textContent = isArabicStudy() ? (session.kickerAr || session.kicker) : session.kicker;
    el("quizTitle").textContent = isArabicStudy() ? (session.titleAr || session.title) : session.title;
    const isR = session.mode !== "lecture";
    el("modeBanner").classList.toggle("hidden", !isR);
    el("modeBanner").textContent = isArabicStudy()
      ? "وضع مراجعة الأخطاء — أجب بشكل صحيح للمراجعة"
      : modeLabel();
    el("shuffleToggle").checked = session.shuffle;
    const hasOpt = session.mode === "lecture" && LECTURE_MAP[session.lectureId] && LECTURE_MAP[session.lectureId].questions.some(q => q.optional);
    el("hideOptionalWrap").classList.toggle("hidden", !hasOpt); el("hideOptionalToggle").checked = session.hideOptional;
    el("resetLectureBtn").classList.toggle("hidden", isR);
    updateAutodrillButton();
    el("studyArabicToggle").classList.toggle("hidden", !isSelfLearnSession());
    el("studyArabicToggle").textContent = isArabicStudy() ? "English" : "العربية";
    applyStudyQuizLabels();
    if (!isSelfLearnSession()) {
      const returnToPractice = session.mode === "medbio-recommended" || session.mode === "general-mixed" ||
        session.mode === "medbio-doctor-examples" || session.mode === "medbio-past-papers" ||
        session.mode === "medbio-slide-mcqs";
      const returnToLecture = session.mode === "medbio-recommended-lecture" || session.medbioDrillContext === "lecture";
      const returnToModule = session.mode === "medbio-module" || session.medbioDrillContext === "module";
      const returnToAutoDrill = session.mode === "lecture-autodrill";
      el("backToDashBtn").textContent = returnToAutoDrill ? "← Return to Lecture Quiz" :
        returnToModule ? "← Module List" : returnToLecture ? "← Choose Lecture" :
        returnToPractice ? "← Practice Choices" : "← All Lectures";
      el("summaryBackBtn").textContent = returnToAutoDrill ? "← Return to Lecture Quiz" :
        returnToModule ? "← Module List" : returnToLecture ? "← Choose Lecture" :
        returnToPractice ? "← Practice Choices" : "← Back to All Lectures";
    }
  }

  function restoreLastPlace() {
    try {
      const saved = JSON.parse(localStorage.getItem(NAV_KEY) || "null");
      if (!saved || !saved.view || saved.view === "landing") return renderLanding();
      if (!saved.subjectId || !SUBJECT_MAP[saved.subjectId]) return renderLanding();
      currentSubjectId = saved.subjectId;
      activeDept = saved.activeDept || "All";
      searchQuery = saved.searchQuery || "";
      selfLearnLanguage = (saved.session && saved.session.studyLang === "ar") || saved.studyLang === "ar" ? "ar" : "en";
      if (el("searchInput")) el("searchInput").value = searchQuery;
      if ((saved.view === "quiz" || saved.view === "summary") &&
          saved.session?.mode === "medbio-module" &&
          saved.session.moduleLayoutVersion !== MEDBIO_MODULE_LAYOUT_VERSION) {
        localStorage.removeItem(NAV_KEY);
        return renderMedbioModuleChooser();
      }

      if (saved.view === "medbio-chooser" && currentSubjectId === "phy101") return renderMedbioChooser();
      if (saved.view === "medbio-modules" && currentSubjectId === "phy101") return renderMedbioModuleChooser();
      if (saved.view === "medbio-lectures" && currentSubjectId === "phy101") return renderMedbioLectureChooser();
      if (saved.view === "dashboard") return renderDashboard();
      if (saved.view === "self-learn") return renderSelfLearnHome();

      if ((saved.view === "quiz" || saved.view === "summary") && saved.session) {
        const ss = saved.session;
        const validIds = (ss.questionIds || []).filter(id => QUESTION_MAP[id]);
        if (!validIds.length) return renderDashboard();
        session = {
          mode: ss.mode || "lecture",
          lectureId: ss.lectureId || null,
          generatedLectureId: ss.generatedLectureId || null,
          title: ss.title || "",
          kicker: ss.kicker || "",
          questionIds: validIds,
          optionOrders: ss.optionOrders || {},
          sessionAnswers: ss.sessionAnswers || {},
          autodrillReturnSession: ss.autodrillReturnSession || null,
          autodrillReturnView: ss.autodrillReturnView || null,
          moduleIndex: Number.isInteger(ss.moduleIndex) ? ss.moduleIndex : null,
          timerDeadlineAt: Number.isFinite(ss.timerDeadlineAt) ? ss.timerDeadlineAt : null,
          moduleReviewMode: !!ss.moduleReviewMode,
          moduleTimedOut: !!ss.moduleTimedOut,
          index: Math.max(0, Math.min(+ss.index || 0, validIds.length - 1)),
          shuffle: !!ss.shuffle,
          hideOptional: !!ss.hideOptional,
          selfLearnChapter: ss.selfLearnChapter || null,
          studyVersionId: ss.studyVersionId || null,
          studySource: ss.studySource || null,
          medbioDrillContext: ss.medbioDrillContext || null,
          medbioDrillTarget: ss.medbioDrillTarget || null,
          medbioSourceType: ss.medbioSourceType || null,
          medbioSourceFilter: ss.medbioSourceFilter || null,
          studyLang: ss.studyLang === "ar" ? "ar" : "en",
          titleAr: ss.titleAr || "",
          kickerAr: ss.kickerAr || ""
        };
        validIds.forEach(qid => {
          if (!session.optionOrders[qid]) session.optionOrders[qid] = buildOptionOrder(QUESTION_MAP[qid]);
        });
        openQuizViewUI();
        if (saved.view === "summary") {
          showSummary();
        } else {
          el("questionCard").classList.remove("hidden");
          el("summaryCard").classList.add("hidden");
          renderQ();
        }
        return;
      }
      renderLanding();
    } catch {
      renderLanding();
    }
  }

  function renderLanding() {
    currentSubjectId = null;
    stopModuleTimer();
    setGlobalStudyLanguage(false);
    el("dashboardView").dir = "ltr"; el("quizView").dir = "ltr";
    el("landingView").classList.remove("hidden"); el("medbioChoiceView").classList.add("hidden"); el("medbioModulesView").classList.add("hidden"); el("medbioLectureChooserView").classList.add("hidden"); el("dashboardView").classList.add("hidden"); el("quizView").classList.add("hidden");
    if (el("switchSubjectBtn")) el("switchSubjectBtn").classList.add("hidden");
    el("brandBadge").textContent = "SH";
    el("headerTitle").textContent = "First Year Study Hub";
    el("headerSub").textContent = "Slide-Aligned Interactive Test Banks · Progress Saved on This Device Only";

    const grid = el("subjectGrid");
    const renderSubjectCard = s => {
      const st = subjStats(s), n = (s.lectures || []).length, pct = st.total ? Math.round(st.answered / st.total * 100) : 0;
      const drv = DRIVE_LINKS[s.id] || {};
      const drvBar = isUrl(drv.url)
        ? `<div class="subject-drive-bar"><span>${esc(drv.barLabel || "Same PDF testbanks + slide summaries (Google Drive):")}</span><a href="${esc(drv.url)}" target="_blank" rel="noopener noreferrer">${esc(drv.linkText || s.name)} ↗</a></div>`
        : `<div class="subject-drive-bar"><span>${esc(drv.barLabel || ("Google Drive (" + (drv.linkText || s.name) + " — Summaries + PDFs):"))}</span><span>Add URL in data/drive-links.js</span></div>`;
      return `<div class="subject-wrap">${drvBar}<article class="subject-card accent-${esc(s.accent)}" data-subj="${s.id}" role="button" tabindex="0"><div class="subject-card-head"><span class="subject-code-pill">${esc(s.code)}</span><span class="subject-status ${n ? "status-live" : "status-soon"}">${n ? `${n} Lectures · ${st.total} Qs` : "Quizzes Coming Soon"}</span></div><h3>${esc(s.name)} (${esc(s.code)})</h3><p>${esc(s.tagline)}</p>${n ? `<div class="lec-progress-row"><div class="lec-progress-meta"><span>${st.answered}/${st.total} (${pct}%)</span><span>${st.answered ? Math.round(st.correct / st.answered * 100) + "% acc" : "Ready"}</span></div><div class="progress-track sm"><div class="progress-fill" style="width:${pct}%"></div></div></div>` : ""}<div class="subject-card-footer"><span>${n ? "Enter Interactive Quizzes →" : "Open Interactive Quizzes →"}</span></div></article></div>`;
    };
    const islamicSubject = SUBJECTS.find(s => s.id === "islamic101");
    const cpitSubject = SUBJECTS.find(s => s.id === "cpit110");
    grid.innerHTML = SUBJECTS.filter(s => s.id !== "islamic101" && s.id !== "cpit110").map(renderSubjectCard).join("") +
      (cpitSubject
        ? `<details class="cpit-subject-collapse"><summary><span>CPIT110 · Programming</span><span>Open subject ▾</span></summary>${renderSubjectCard(cpitSubject)}</details>`
        : "") +
      (islamicSubject
        ? `<details class="islamic-subject-collapse"><summary><span>الثقافة الإسلامية · Islamic Studies</span><span>Open subject ▾</span></summary>${renderSubjectCard(islamicSubject)}</details>`
        : "");

    grid.querySelectorAll(".subject-card").forEach(c => {
      const go = () => {
        currentSubjectId = c.getAttribute("data-subj"); activeDept = "All"; searchQuery = ""; el("searchInput").value = "";
        if (currentSubjectId === "phy101") renderMedbioChooser(); else renderDashboard();
      };
      c.addEventListener("click", go);
      c.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    });

    if (el("driveHubBox")) el("driveHubBox").classList.add("hidden");
    saveNav("landing");
  }

  function renderMedbioChooser() {
    const s = SUBJECT_MAP.phy101;
    if (!s) return renderLanding();
    stopModuleTimer();
    currentSubjectId = "phy101";
    activeDept = "All";
    searchQuery = "";
    el("landingView").classList.add("hidden");
    el("medbioChoiceView").classList.remove("hidden");
    el("medbioModulesView").classList.add("hidden");
    el("medbioLectureChooserView").classList.add("hidden");
    el("dashboardView").classList.add("hidden");
    el("quizView").classList.add("hidden");
    el("dashboardView").dir = "ltr";
    el("quizView").dir = "ltr";
    el("brandBadge").textContent = s.badge;
    el("headerTitle").textContent = s.fullName;
    el("headerSub").textContent = s.tagline;
    el("switchSubjectBtn").classList.remove("hidden");
    updateMedbioBankStatus();
    saveNav("medbio-chooser");
  }

  function getMedbioModules() {
    const lectures = MEDBIO_BASE_LECTURES;
    const moduleSize = 60;
    const totalQuestions = lectures.reduce((count, lecture) => count + (lecture.questions || []).length, 0);
    const fullModuleCount = Math.floor(totalQuestions / moduleSize);
    const moduleCount = Math.ceil(totalQuestions / moduleSize);
    const buckets = Array.from({ length: moduleCount }, () => ({ count: 0, byLecture: new Map() }));
    let nextFullModule = 0;

    lectures.forEach(lecture => {
      const questions = lecture.questions || [];
      questions.forEach(question => {
        let moduleIndex = null;
        for (let offset = 0; offset < fullModuleCount; offset++) {
          const candidate = (nextFullModule + offset) % fullModuleCount;
          if (buckets[candidate].count < moduleSize) {
            moduleIndex = candidate;
            nextFullModule = (candidate + 1) % fullModuleCount;
            break;
          }
        }
        if (moduleIndex === null) moduleIndex = moduleCount - 1;
        const bucket = buckets[moduleIndex];
        const group = bucket.byLecture.get(lecture.id) || [];
        group.push(question);
        bucket.byLecture.set(lecture.id, group);
        bucket.count++;
      });
    });

    const modules = buckets.map((bucket, index) => {
      const groups = lectures
        .map(lecture => bucket.byLecture.get(lecture.id) || [])
        .filter(group => group.length);
      const rotation = groups.length ? index % groups.length : 0;
      const orderedGroups = groups.slice(rotation).concat(groups.slice(0, rotation));
      const moduleQuestions = [];
      for (let questionIndex = 0; moduleQuestions.length < moduleSize; questionIndex++) {
        let added = false;
        for (const group of orderedGroups) {
          if (group[questionIndex]) {
            moduleQuestions.push(group[questionIndex]);
            added = true;
            if (moduleQuestions.length === moduleSize) break;
          }
        }
        if (!added) break;
      }
      return {
        index,
        number: index + 1,
        questions: moduleQuestions,
        questionIds: moduleQuestions.map(question => question.id),
        durationMs: moduleQuestions.length * 80 * 1000
      };
    });
    const importedQuestions = (MEDBIO_GENERATED.lectures || [])
      .flatMap(lecture => lecture.questions || [])
      .filter(question => MEDBIO_IMPORTED_QUESTION_IDS.has(question.id));
    for (let offset = 0; offset < importedQuestions.length; offset += moduleSize) {
      const questions = importedQuestions.slice(offset, offset + moduleSize);
      const index = modules.length;
      modules.push({
        index,
        number: index + 1,
        questions,
        questionIds: questions.map(question => question.id),
        durationMs: questions.length * 80 * 1000
      });
    }
    return modules;
  }

  function updatePdfExportScope() {
    const type = el("pdfExportType").value;
    const scope = el("pdfExportScope");
    const scopeWrap = el("pdfExportScopeWrap");
    if (type === "all") {
      scopeWrap.classList.add("hidden");
      scope.innerHTML = "";
      return;
    }

    const groups = MEDBIO_GENERATED.lectures || [];
    const lecturesWithSource = sourceType => groups.filter(lecture =>
      (lecture.questions || []).some(question => question.sourceType === sourceType)
    );
    let options = [];
    if (type === "doctor") {
      options = [
        ["all", "All doctor examples"],
        ...lecturesWithSource("doctor").map(lecture => [lecture.id, `${lecture.code} · ${lecture.title}`])
      ];
    } else if (type === "past") {
      options = [
        ["all", "All past papers"],
        ...lecturesWithSource("past").map(lecture => [lecture.id, `${lecture.code} · ${lecture.title}`])
      ];
    } else if (type === "lecture") {
      options = [
        ["all", "All lectures"],
        ...groups.filter(lecture => (lecture.questions || []).length)
          .map(lecture => [lecture.id, `${lecture.code} · ${lecture.title}`])
      ];
    } else if (type === "module") {
      options = [
        ["all", "All modules"],
        ...getMedbioModules().map(module => [String(module.index), `Module ${module.number} · ${module.questions.length} questions`])
      ];
    }
    scope.innerHTML = options.map(([value, label]) =>
      `<option value="${esc(value)}">${esc(label)}</option>`
    ).join("");
    scopeWrap.classList.remove("hidden");
  }

  function downloadMedbioQuestionsPdf() {
    const type = el("pdfExportType").value;
    const scope = el("pdfExportScope").value;
    const theme = el("pdfExportTheme").value === "light" ? "light" : "dark";
    const groups = MEDBIO_GENERATED.lectures || [];
    const lectureById = new Map(groups.map(lecture => [lecture.id, lecture]));
    const questionDetails = new Map(groups.flatMap(lecture =>
      (lecture.questions || []).map(question => [question.id, {
        ...question,
        lectureId: lecture.id,
        lectureCode: lecture.code,
        lectureTitle: lecture.title
      }])
    ));
    const allQuestions = [...questionDetails.values()];
    let questions = [];
    let exportSections = [];
    let title = "Medical Biology Question Bank";

    if (type === "doctor" || type === "past") {
      const sourceType = type === "doctor" ? "doctor" : "past";
      questions = allQuestions.filter(question =>
        question.sourceType === sourceType && (scope === "all" || question.lectureId === scope)
      );
      if (scope !== "all") {
        const lecture = lectureById.get(scope);
        title = `${lecture ? `${lecture.code} · ${lecture.title} — ` : ""}${type === "doctor" ? "Doctor Examples" : "Past Papers"}`;
      } else {
        title = type === "doctor" ? "All Doctor Examples" : "All Past Papers";
      }
    } else if (type === "lecture") {
      const lecture = scope === "all" ? null : lectureById.get(scope);
      questions = lecture
        ? (lecture.questions || []).map(question => questionDetails.get(question.id))
        : allQuestions;
      title = lecture ? `${lecture.code} · ${lecture.title}` : "All Lecture Quizzes";
    } else if (type === "module") {
      const modules = getMedbioModules();
      const selectedModules = scope === "all"
        ? modules
        : modules.filter(module => module.index === Number(scope));
      exportSections = selectedModules.map(module => ({
        title: module.questions.some(question => MEDBIO_IMPORTED_QUESTION_IDS.has(question.id))
          ? `Supplemental Questions · Module ${module.number}`
          : `Module ${module.number}`,
        questions: module.questionIds.map(id => questionDetails.get(id)).filter(Boolean)
      }));
      questions = exportSections.flatMap(section => section.questions);
      title = scope === "all" ? "All Recommended Exam Modules" : `Module ${selectedModules[0]?.number || ""}`;
    } else {
      questions = allQuestions;
      title = "All Eligible Medical Biology Questions";
    }

    if (!questions.length) {
      alert("There are no questions in the selected PDF export.");
      return;
    }
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      alert("Allow pop-ups for this site to prepare the printable PDF.");
      return;
    }

    if (!exportSections.length) {
      const sectionsByLecture = new Map();
      questions.forEach(question => {
        const key = question.lectureId || "other";
        if (!sectionsByLecture.has(key)) {
          sectionsByLecture.set(key, {
            title: `${question.lectureCode || ""}${question.lectureTitle ? ` · ${question.lectureTitle}` : ""}`.trim() || "Questions",
            questions: []
          });
        }
        sectionsByLecture.get(key).questions.push(question);
      });
      exportSections = [...sectionsByLecture.values()];
    }

    const pages = exportSections.flatMap(section => {
      const sectionPages = [];
      for (let offset = 0; offset < section.questions.length; offset += 4) {
        sectionPages.push({
          title: section.title,
          start: offset,
          questions: section.questions.slice(offset, offset + 4),
          sectionCount: section.questions.length
        });
      }
      return sectionPages;
    });
    const contentsClass = exportSections.length > 10 ? "pdf-contents pdf-contents-grid" : "pdf-contents";
    const contentsHtml = exportSections.map(section => `
      <li><span>${esc(section.title)}</span><strong>${section.questions.length} questions</strong></li>
    `).join("");
    const coverHtml = `
      <section class="pdf-cover">
        <p class="pdf-eyebrow">MEDICAL BIOLOGY · FINAL REVIEW</p>
        <h1>${esc(title)}</h1>
        <div class="pdf-cover-subtitle">Question Pack</div>
        <p class="pdf-cover-count">${questions.length} questions · Answers and explanations below every question</p>
        <ul class="${contentsClass}">${contentsHtml}</ul>
        <p class="pdf-cover-note">How to use it: try each question first, then check the answer and explanation underneath.</p>
      </section>
    `;
    const pagesHtml = pages.map((page, pageIndex) => `
      <section class="pdf-page">
        <header class="pdf-header">
          <div class="pdf-running-head"><span>MEDICAL BIOLOGY · FINAL REVIEW</span><span>${pageIndex + 2} / ${pages.length + 1}</span></div>
          <h1>${esc(page.title)}</h1>
          <p>${page.sectionCount} questions · Answers and explanations below every question</p>
        </header>
        ${page.questions.map((question, questionIndex) => {
          const number = page.start + questionIndex + 1;
          const answerLetter = LETTERS[question.answer] || "?";
          const sourceLabel = question.sourceType === "doctor" ? "Doctor Example"
            : question.sourceType === "past" ? "Past Paper" : "Slide MCQ";
          const slideLabel = question.sourceSlides?.length
            ? ` · Slide${question.sourceSlides.length > 1 ? "s" : ""} ${question.sourceSlides.join(", ")}`
            : "";
          return `
            <article class="pdf-question">
              <div class="pdf-question-meta">${esc(question.lectureCode || "")} · ${sourceLabel}${esc(slideLabel)}</div>
              <h2><span class="pdf-q-number">Q${number}.</span> ${esc(question.q)}</h2>
              ${question.image ? `<img class="pdf-question-image" src="${esc(question.image)}" alt="${esc(question.imageAlt || "Question figure")}">` : ""}
              <ul class="pdf-options">${(question.options || []).map((option, index) =>
                `<li><strong>${LETTERS[index] || ""}.</strong><span>${esc(option)}</span></li>`
              ).join("")}</ul>
              <div class="pdf-answer-box">
                <div class="pdf-answer-heading"><span>Answer</span><strong>${answerLetter}. ${esc(question.options?.[question.answer] || "")}</strong></div>
                <p>${esc(question.explanation || "No explanation is provided for this question in the source bank.")}</p>
              </div>
            </article>
          `;
        }).join("")}
        <footer class="pdf-page-footer">Answer is directly below every question</footer>
      </section>
    `).join("");
    printWindow.document.open();
    printWindow.document.write(`<!doctype html>
      <html lang="en" data-theme="${theme}"><head><base href="${esc(new URL(".", window.location.href).href)}"><meta charset="utf-8"><meta name="color-scheme" content="${theme}"><title>${esc(title)}</title>
      <style>
        @page { size: A4; margin: 0; }
        * { box-sizing: border-box; }
        html[data-theme="dark"] { color-scheme: dark; --page: #0e1117; --card: #171c25; --card-alt: #1d2430; --text: #e8edf5; --muted: #9aa8bb; --line: #303948; --accent: #77b7ff; --gold: #f0c75e; --answer: #102a20; --answer-line: #2b8055; --answer-text: #baf2cf; }
        html[data-theme="light"] { color-scheme: light; --page: #ffffff; --card: #f4f7fb; --card-alt: #edf2f8; --text: #172033; --muted: #566579; --line: #d3dce8; --accent: #2367ad; --gold: #9a6b00; --answer: #eaf7ef; --answer-line: #64a77a; --answer-text: #174b2d; }
        body { margin: 0; color: var(--text); background: var(--page); font: 10pt/1.42 Arial, sans-serif; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        .pdf-cover, .pdf-page { position: relative; width: 210mm; min-height: 297mm; margin: 0 auto; padding: 15mm; background: var(--page); break-after: page; page-break-after: always; }
        .pdf-cover { display: flex; flex-direction: column; justify-content: center; }
        .pdf-page:last-child { break-after: auto; page-break-after: auto; }
        .pdf-eyebrow { color: var(--gold); font-size: 12pt; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; }
        .pdf-cover h1 { max-width: 165mm; margin: 12mm 0 4mm; font-size: 35pt; line-height: 1.08; }
        .pdf-cover-subtitle { color: var(--accent); font-size: 20pt; font-weight: 700; }
        .pdf-cover-count { margin: 9mm 0 2mm; color: var(--muted); font-size: 14pt; }
        .pdf-cover-note { color: var(--muted); font-size: 11pt; }
        .pdf-contents { margin: 12mm 0; padding: 0; overflow: hidden; border: 1px solid var(--line); border-radius: 4mm; list-style: none; }
        .pdf-contents li { display: flex; justify-content: space-between; gap: 8mm; padding: 4mm 5mm; border-bottom: 1px solid var(--line); background: var(--card); }
        .pdf-contents li:last-child { border-bottom: 0; }
        .pdf-contents-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); margin: 8mm 0; }
        .pdf-contents-grid li { gap: 2mm; padding: 2.2mm 3mm; font-size: 8pt; }
        .pdf-contents strong { color: var(--muted); white-space: nowrap; }
        .pdf-cover-tip { margin-top: 9mm; color: var(--muted); text-align: center; }
        .pdf-header { margin-bottom: 7mm; padding-bottom: 4mm; border-bottom: 2px solid var(--accent); }
        .pdf-running-head { display: flex; justify-content: space-between; color: var(--gold); font-size: 8pt; font-weight: 800; letter-spacing: .08em; }
        .pdf-header h1 { margin: 5mm 0 1.5mm; font-size: 20pt; line-height: 1.15; }
        .pdf-header p { margin: 0; color: var(--muted); font-size: 9pt; }
        .pdf-question { margin: 0 0 5mm; padding: 4mm; border: 1px solid var(--line); border-radius: 3mm; background: var(--card); break-inside: avoid; page-break-inside: avoid; }
        .pdf-question-meta { margin-bottom: 2mm; color: var(--muted); font-size: 8pt; font-weight: 700; }
        .pdf-question h2 { margin: 0 0 3mm; font-size: 10.5pt; line-height: 1.35; white-space: pre-wrap; overflow-wrap: anywhere; }
        .pdf-q-number { color: var(--accent); }
        .pdf-question-image { display: block; max-width: 100%; max-height: 48mm; margin: 3mm auto; border: 1px solid var(--line); border-radius: 2mm; object-fit: contain; }
        .pdf-options { margin: 0; padding: 0; list-style: none; }
        .pdf-options li { display: grid; grid-template-columns: 7mm 1fr; gap: 1mm; margin: 1.5mm 0; white-space: pre-wrap; overflow-wrap: anywhere; }
        .pdf-options li strong { color: var(--accent); }
        .pdf-answer-box { margin-top: 3mm; padding: 3mm; border: 1px solid var(--answer-line); border-radius: 2mm; background: var(--answer); color: var(--answer-text); break-inside: avoid; page-break-inside: avoid; }
        .pdf-answer-heading { display: flex; flex-direction: column; gap: 1mm; }
        .pdf-answer-heading span { font-size: 8pt; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; }
        .pdf-answer-heading strong { font-size: 9.5pt; }
        .pdf-answer-box p { margin: 2mm 0 0; font-size: 9pt; white-space: pre-wrap; overflow-wrap: anywhere; }
        .pdf-page-footer { margin-top: 4mm; color: var(--muted); font-size: 8pt; text-align: center; }
        @media print { .pdf-cover, .pdf-page { width: auto; min-height: 297mm; margin: 0; } }
        @media screen {
          body { padding: 18px; background: #242a33; }
          .pdf-cover, .pdf-page { box-shadow: 0 2px 18px #0006; margin-bottom: 18px; }
        }
      </style></head><body>${coverHtml}${pagesHtml}</body></html>`);
    printWindow.document.close();
    el("pdfExportModal").classList.add("hidden");
    const printImages = Array.from(printWindow.document.images);
    Promise.all(printImages.map(image => image.complete
      ? Promise.resolve(image.naturalWidth > 0)
      : new Promise(resolve => {
          image.addEventListener("load", () => resolve(true), { once: true });
          image.addEventListener("error", () => resolve(false), { once: true });
        })
    )).then(imagesLoaded => {
      if (imagesLoaded.some(loaded => !loaded)) {
        printWindow.close();
        alert("A question image could not be loaded, so the PDF was not prepared.");
        return;
      }
      setTimeout(() => {
        printWindow.focus();
        printWindow.print();
      }, 100);
    });
  }

  function getModuleProgress(index) {
    if (!state.medbioModules || typeof state.medbioModules !== "object") state.medbioModules = {};
    return state.medbioModules[index] || {};
  }

  function getModuleAnswers(index) {
    const progress = getModuleProgress(index);
    if (!progress.answers || typeof progress.answers !== "object") progress.answers = {};
    state.medbioModules[index] = progress;
    return progress.answers;
  }

  function getRestorableModuleAnswers() {
    const archivedAnswers = {};
    const currentAnswers = {};
    Object.values(state.medbioModules || {}).forEach(progress => {
      Object.entries(progress.answers || {}).forEach(([id, answer]) => {
        const existing = currentAnswers[id];
        if (!existing || (Number(answer.timestamp) || 0) > (Number(existing.timestamp) || 0)) {
          currentAnswers[id] = answer;
        }
      });
      (progress.previousAttempts || []).forEach(attempt => {
        Object.entries(attempt.answers || {}).forEach(([id, answer]) => {
          const existing = archivedAnswers[id];
          if (!existing || (Number(answer.timestamp) || 0) > (Number(existing.timestamp) || 0)) {
            archivedAnswers[id] = answer;
          }
        });
      });
    });
    return Object.fromEntries(Object.entries(archivedAnswers).filter(([id, answer]) =>
      QUESTION_MAP[id] && (!currentAnswers[id] ||
        (Number(answer.timestamp) || 0) > (Number(currentAnswers[id].timestamp) || 0))));
  }

  function restoreArchivedModuleProgress() {
    const answersToRestore = getRestorableModuleAnswers();
    const answerEntries = Object.entries(answersToRestore);
    if (!answerEntries.length) return;
    if (!confirm(`Restore ${answerEntries.length} saved module answers on this device? Nothing will be uploaded or shared.`)) return;
    const moduleByQuestion = new Map(getMedbioModules().flatMap(module =>
      module.questionIds.map(id => [id, module.index])));
    answerEntries.forEach(([id, answer]) => {
      const moduleIndex = moduleByQuestion.get(id);
      if (!Number.isInteger(moduleIndex)) return;
      const moduleAnswers = getModuleAnswers(moduleIndex);
      moduleAnswers[id] = answer;
    });
    saveState();
    renderMedbioModuleChooser();
  }

  function isModuleComplete(module) {
    return module.questionIds.every(id => !!getModuleAnswers(module.index)[id]);
  }

  function formatTime(ms) {
    const seconds = Math.max(0, Math.ceil(ms / 1000));
    const minutes = Math.floor(seconds / 60);
    return `${minutes}:${String(seconds % 60).padStart(2, "0")}`;
  }

  function renderMedbioModuleChooser() {
    stopModuleTimer();
    const modules = getMedbioModules();
    const restorableCount = Object.keys(getRestorableModuleAnswers()).length;
    const totalQuestions = modules.reduce((count, module) => count + module.questions.length, 0);
    const answeredTotal = modules.reduce((count, module) =>
      count + module.questionIds.filter(id => getModuleAnswers(module.index)[id]).length, 0);
    const restoreButton = el("restoreMedbioModuleProgressBtn");
    restoreButton.classList.toggle("hidden", restorableCount === 0);
    restoreButton.textContent = `Restore ${restorableCount} Saved Answers`;
    el("landingView").classList.add("hidden");
    el("medbioChoiceView").classList.add("hidden");
    el("medbioModulesView").classList.remove("hidden");
    el("medbioLectureChooserView").classList.add("hidden");
    el("dashboardView").classList.add("hidden");
    el("quizView").classList.add("hidden");
    el("medbioModulesStatus").textContent = `${modules.length} modules · ${answeredTotal}/${totalQuestions} answered`;
    el("medbioModulesGrid").innerHTML = modules.map(module => {
      const progress = getModuleProgress(module.index);
      const moduleAnswers = getModuleAnswers(module.index);
      const answered = module.questionIds.filter(id => moduleAnswers[id]).length;
      const mistakeIds = module.questionIds.filter(id => moduleAnswers[id] && !moduleAnswers[id].correct);
      const flaggedIds = module.questionIds.filter(id => state.bookmarks[id]);
      const complete = isModuleComplete(module);
      const overtime = !complete && (progress.timedOut || (progress.deadlineAt && progress.deadlineAt <= Date.now()));
      const active = !complete && !overtime && progress.deadlineAt > Date.now();
      const savedAttempts = (progress.previousAttempts || []).length;
      const label = complete ? "Completed" : overtime ? "Overtime · continue" : active ? `In progress · ${formatTime(progress.deadlineAt - Date.now())} left` : progress.legacyProgress ? "Previous shared progress preserved · new separate attempt" : "Not started";
      const history = savedAttempts ? ` · ${savedAttempts} earlier attempt${savedAttempts === 1 ? "" : "s"} saved` : "";
      const action = complete ? "Review Module" : overtime ? "Continue Module" : active ? "Resume Module" : "Start Module";
      const pct = module.questions.length ? Math.round(answered / module.questions.length * 100) : 0;
      return `<article class="medbio-module-card"><div class="medbio-module-card-top"><strong>Module ${module.number}</strong><span>${module.questions.length} questions</span></div><p>${module.questions.length} mixed questions · ${formatTime(module.durationMs)} allocated</p><div class="progress-track sm"><div class="progress-fill" style="width:${pct}%"></div></div><div class="medbio-module-progress">${answered}/${module.questions.length} answered · ${label}${history}</div><div class="medbio-drill-panel"><span>Saved practice · ${mistakeIds.length} mistakes · ${flaggedIds.length} flagged</span><div class="medbio-drill-actions"><button class="btn btn-danger-outline btn-sm" data-module-drill="${module.index}" data-drill-kind="mistakes" ${mistakeIds.length ? "" : "disabled"}>Auto Drill Mistakes</button><button class="btn btn-outline btn-sm" data-module-drill="${module.index}" data-drill-kind="flagged" ${flaggedIds.length ? "" : "disabled"}>Drill Flagged</button></div></div><button class="btn ${complete ? "btn-outline" : "btn-gold"} btn-sm" data-module="${module.index}">${action}</button></article>`;
    }).join("");
    el("medbioModulesGrid").querySelectorAll("[data-module]").forEach(button =>
      button.addEventListener("click", () => startMedbioModule(Number(button.getAttribute("data-module")))));
    el("medbioModulesGrid").querySelectorAll("[data-module-drill]").forEach(button =>
      button.addEventListener("click", () => {
        const module = modules[Number(button.getAttribute("data-module-drill"))];
        if (!module) return;
        const answers = getModuleAnswers(module.index);
        const kind = button.getAttribute("data-drill-kind");
        const questionIds = module.questionIds.filter(id =>
          kind === "mistakes" ? answers[id] && !answers[id].correct : !!state.bookmarks[id]);
        startMedbioDrill(questionIds, "module", module.number, kind);
      }));
    currentSubjectId = "phy101";
    el("brandBadge").textContent = SUBJECT_MAP.phy101.badge;
    el("headerTitle").textContent = SUBJECT_MAP.phy101.fullName;
    el("headerSub").textContent = SUBJECT_MAP.phy101.tagline;
    el("switchSubjectBtn").classList.remove("hidden");
    saveNav("medbio-modules");
  }

  function renderMedbioLectureChooser() {
    stopModuleTimer();
    const groups = getMedbioPracticeQuestions();
    el("landingView").classList.add("hidden");
    el("medbioChoiceView").classList.add("hidden");
    el("medbioModulesView").classList.add("hidden");
    el("medbioLectureChooserView").classList.remove("hidden");
    el("dashboardView").classList.add("hidden");
    el("quizView").classList.add("hidden");
    el("medbioLectureBankStatus").textContent = `${groups.length} lectures · all sources`;
    el("medbioLectureGrid").innerHTML = groups.map(({ lecture, questions }) => {
      const answered = questions.filter(question => state.answers[question.id]).length;
      const mistakeIds = questions.filter(question => state.answers[question.id] && !state.answers[question.id].correct).map(question => question.id);
      const flaggedIds = questions.filter(question => state.bookmarks[question.id]).map(question => question.id);
      const pct = questions.length ? Math.round(answered / questions.length * 100) : 0;
      return `<article class="lecture-card medbio-lecture-card" data-generated-lecture="${esc(lecture.id)}"><div class="lec-card-top"><span class="lec-code">${esc(lecture.code)}</span><span class="lec-qcount">${questions.length} Qs</span></div><h3 class="lec-title">${esc(lecture.title)}</h3><div class="lec-progress-row"><div class="lec-progress-meta"><span>${answered}/${questions.length} answered</span><span>${pct}%</span></div><div class="progress-track sm"><div class="progress-fill" style="width:${pct}%"></div></div></div><div class="medbio-drill-panel"><span>Saved practice · ${mistakeIds.length} mistakes · ${flaggedIds.length} flagged</span><div class="medbio-drill-actions"><button class="btn btn-danger-outline btn-sm" data-generated-drill="${esc(lecture.id)}" data-drill-kind="mistakes" ${mistakeIds.length ? "" : "disabled"}>Auto Drill Mistakes</button><button class="btn btn-outline btn-sm" data-generated-drill="${esc(lecture.id)}" data-drill-kind="flagged" ${flaggedIds.length ? "" : "disabled"}>Drill Flagged</button></div></div><div class="lec-actions"><button class="btn btn-primary btn-sm" data-generated-lecture="${esc(lecture.id)}">${answered ? "Continue Lecture Quiz" : "Start Lecture Quiz"}</button>${answered ? `<button class="btn btn-outline btn-sm" data-reset-generated="${esc(lecture.id)}">Restart Lecture</button>` : ""}</div></article>`;
    }).join("");
    el("medbioLectureGrid").querySelectorAll(".medbio-lecture-card").forEach(card =>
      card.addEventListener("click", event => {
        const drillButton = event.target.closest("[data-generated-drill]");
        if (drillButton) {
          event.stopPropagation();
          const lecture = groups.find(group => group.lecture.id === drillButton.getAttribute("data-generated-drill"));
          if (!lecture) return;
          const kind = drillButton.getAttribute("data-drill-kind");
          const questionIds = lecture.questions
            .filter(question => kind === "mistakes"
              ? state.answers[question.id] && !state.answers[question.id].correct
              : !!state.bookmarks[question.id])
            .map(question => question.id);
          startMedbioDrill(questionIds, "lecture", lecture.lecture.title, kind);
          return;
        }
        const resetButton = event.target.closest("[data-reset-generated]");
        if (resetButton) {
          event.stopPropagation();
          resetGeneratedLecture(resetButton.getAttribute("data-reset-generated"));
          return;
        }
        startMedbioLecture(card.getAttribute("data-generated-lecture"));
      }));
    currentSubjectId = "phy101";
    el("brandBadge").textContent = SUBJECT_MAP.phy101.badge;
    el("headerTitle").textContent = SUBJECT_MAP.phy101.fullName;
    el("headerSub").textContent = SUBJECT_MAP.phy101.tagline;
    el("switchSubjectBtn").classList.remove("hidden");
    saveNav("medbio-lectures");
  }

  function renderDashboard() {
    stopModuleTimer();
    const s = SUBJECT_MAP[currentSubjectId]; if (!s) return renderLanding();
    setGlobalStudyLanguage(false);
    const _dir = s.rtl ? "rtl" : "ltr";
    el("dashboardView").dir = _dir; el("quizView").dir = _dir;
    el("medbioChoiceView").classList.add("hidden");
    el("medbioModulesView").classList.add("hidden");
    el("medbioLectureChooserView").classList.add("hidden");
    el("medbioPracticeModesBtn").classList.toggle("hidden", s.id !== "phy101");
    el("landingView").classList.add("hidden"); el("dashboardView").classList.remove("hidden"); el("quizView").classList.add("hidden");
    el("dashHomeBtn").closest(".dash-home-row").classList.remove("hidden");
    el("selfLearnPanel").classList.add("hidden");
    el("selfLearnEntry").classList.toggle("hidden", !(s.id === "cpit110" && SELF_LEARN));
    el("cpitPracticeEntry").classList.toggle("hidden", !(s.id === "cpit110" && CPIT_SAMPLE_QUESTIONS));
    el("cpitStudyGuidesEntry").classList.toggle("hidden", s.id !== "cpit110");
    if (CPIT_SAMPLE_QUESTIONS) el("openCpitSampleQuizBtn").textContent = `Sample Questions MCQ · ${CPIT_SAMPLE_QUESTIONS.questions.length} questions`;
    if (LECTURE_MAP.cpit_exam_style_mixed) el("openCpitExamPracticeBtn").textContent = `Mixed Exam-Style MCQ · ${LECTURE_MAP.cpit_exam_style_mixed.questions.length} questions`;
    el("bannerTitle").closest(".drive-banner").classList.remove("hidden");
    ["statsGrid", "toolbar", "emptySubjectCard", "aboveQuizDriveBox", "lectureGrid", "upcomingPanel"].forEach(id => el(id).classList.remove("hidden"));
    if (el("switchSubjectBtn")) el("switchSubjectBtn").classList.remove("hidden");
    el("brandBadge").textContent = s.badge; el("headerTitle").textContent = s.fullName; el("headerSub").textContent = s.tagline;
    el("bannerTitle").textContent = s.objectiveTitle; el("bannerNote").textContent = s.objectiveNote;

    const drv = DRIVE_LINKS[s.id] || {}, bl = el("bannerDriveLink"), ab = el("aboveQuizDriveBox");
    if (isUrl(drv.url)) { bl.href = drv.url; bl.textContent = drv.label || "Open Google Drive"; bl.classList.remove("hidden"); } else bl.classList.add("hidden");
    if (ab) {
      ab.classList.remove("hidden");
      ab.innerHTML = isUrl(drv.url)
        ? `<div class="above-quiz-drive-text"><strong>${esc(drv.barLabel || "Google Drive — Same PDF Testbanks & Slide Summaries")}</strong><span>${esc(drv.note || "The same test banks in this website are from the PDFs here.")}</span></div><a class="drive-inline-link" href="${esc(drv.url)}" target="_blank" rel="noopener noreferrer">${esc(drv.linkText || s.name)} ↗</a>`
        : `<div class="above-quiz-drive-text"><strong>Google Drive — Same PDF Testbanks & Slide Summaries (${esc(drv.linkText || s.name)})</strong><span>Paste your ${esc(s.code)} Drive link in data/drive-links.js to activate this link.</span></div>`;
    }

    const lecs = s.lectures || [], hasL = lecs.length > 0;
    el("statsGrid").classList.toggle("hidden", !hasL); el("toolbar").classList.toggle("hidden", !hasL); el("emptySubjectCard").classList.toggle("hidden", hasL);
    if (hasL) {
      const g = subjStats(s), pct = g.total ? Math.round(g.answered / g.total * 100) : 0;
      el("statAnswered").textContent = g.answered; el("statTotal").textContent = g.total; el("overallProgressBar").style.width = pct + "%";
      el("statPercent").textContent = `${pct}% completed across ${lecs.length} lectures`;
      el("statAccuracy").textContent = g.answered ? Math.round(g.correct / g.answered * 100) + "%" : "—";
      el("statCorrect").textContent = g.correct; el("statWrong").textContent = g.wrong;
      el("mistakesCountBadge").textContent = g.allMistakeIds.length; el("bookmarksCountBadge").textContent = g.bookmarkIds.length;
      const depts = ["All", ...new Set(lecs.map(l => l.department))];
      el("deptTabs").innerHTML = depts.map(d => `<button class="dept-tab ${activeDept === d ? "active" : ""}" data-dept="${esc(d)}">${esc(d)} (${d === "All" ? lecs.length : lecs.filter(l => l.department === d).length})</button>`).join("");
      el("deptTabs").querySelectorAll(".dept-tab").forEach(b => b.addEventListener("click", () => { activeDept = b.getAttribute("data-dept"); renderDashboard(); }));
      renderCards(s);
    } else el("lectureGrid").innerHTML = "";

    const up = s.upcoming || []; el("upcomingPanel").classList.toggle("hidden", !up.length); el("upcomingPanel").open = !hasL;
    el("upcomingCountLabel").textContent = `${up.length} coming soon (${up.map(u => u.code).join(", ")})`;
    el("upcomingGrid").innerHTML = up.map(u => `<div class="upcoming-item"><strong>${esc(u.code)}: ${esc(u.title)}</strong><span>${esc(u.week)} · ${esc(u.department)}${u.tag ? " · " + esc(u.tag) : ""}</span></div>`).join("");
    saveNav("dashboard");
  }

  function renderCards(s) {
    const q = searchQuery.trim().toLowerCase();
    const list = (s.lectures || []).filter(l => (activeDept === "All" || l.department === activeDept) && (!q || (l.code + " " + l.title + " " + l.subtitle + " " + l.department).toLowerCase().includes(q)));
    const grid = el("lectureGrid");
    if (!list.length) { grid.innerHTML = `<div class="stat-card" style="grid-column:1/-1;text-align:center;padding:30px;"><strong>No matching lectures</strong></div>`; return; }
    grid.innerHTML = list.map(l => {
      const st = lecStats(l), cls = st.acc === null ? "" : st.acc >= 80 ? "score-good" : st.acc >= 60 ? "score-mid" : "score-bad";
      const txt = st.answered === 0 ? "Start Quiz" : st.answered < st.total ? "Continue Quiz" : "Review Lecture";
      return `<article class="lecture-card" data-open="${l.id}"><div class="lec-card-top"><div class="lec-badges"><span class="lec-code">${esc(l.code)}</span><span class="dept-pill ${deptCls(l.department)}">${esc(l.department)}</span>${l.tag ? `<span class="tag-pill">${esc(l.tag)}</span>` : ""}</div><span class="lec-qcount">${st.total} Qs</span></div><h3 class="lec-title">${esc(l.title)}</h3><p class="lec-subtitle">${esc(l.subtitle)}</p><div class="lec-progress-row"><div class="lec-progress-meta"><span>${st.answered}/${st.total} (${st.pct}%)</span><span class="${cls}">${st.acc === null ? "Not started" : `${st.correct}/${st.answered} (${st.acc}%)`}</span></div><div class="progress-track sm"><div class="progress-fill" style="width:${st.pct}%"></div></div></div><div class="lec-actions"><button class="btn btn-primary btn-sm" data-open="${l.id}">${txt}</button>${st.wrong ? `<button class="btn btn-danger-outline btn-sm" data-mistakes="${l.id}">Retry Mistakes (${st.wrong})</button>` : ""}${st.answered ? `<button class="btn btn-outline btn-sm" data-reset-lecture="${l.id}">Restart Lecture</button>` : ""}</div></article>`;
    }).join("");
    grid.querySelectorAll(".lecture-card").forEach(c => c.addEventListener("click", e => {
      const reset = e.target.closest("[data-reset-lecture]");
      if (reset) { e.stopPropagation(); resetLectureAnswers(reset.getAttribute("data-reset-lecture")); return; }
      const mb = e.target.closest("[data-mistakes]"); if (mb) { e.stopPropagation(); startMistakes(mb.getAttribute("data-mistakes")); return; }
      startLecture(c.getAttribute("data-open"));
    }));
  }

  function getMedbioPracticeQuestions() {
    return (MEDBIO_GENERATED.lectures || []).map(lecture => ({
      lecture,
      questions: lecture.questions || []
    })).filter(group => group.questions.length);
  }

  function updateMedbioBankStatus() {
    const groups = MEDBIO_GENERATED.lectures || [];
    const recommendedCount = groups.reduce((n, lecture) => n + (lecture.questions || []).length, 0);
    const questions = groups.flatMap(lecture => lecture.questions || []);
    const doctorQuestions = questions.filter(question => question.sourceType === "doctor");
    const pastQuestions = questions.filter(question => question.sourceType === "past");
    const slideQuestions = questions.filter(question => question.sourceType === "slide");
    const countsFor = sourceQuestions => ({
      mistakes: sourceQuestions.filter(question => state.answers[question.id] && !state.answers[question.id].correct).length,
      flagged: sourceQuestions.filter(question => !!state.bookmarks[question.id]).length
    });
    const doctorCounts = countsFor(doctorQuestions);
    const pastCounts = countsFor(pastQuestions);
    const slideCounts = countsFor(slideQuestions);
    const modules = getMedbioModules();
    const fullModuleCount = modules.filter(module => module.questions.length === 60).length;
    const partialModuleCount = modules.filter(module => module.questions.length > 0 && module.questions.length < 60).length;
    const status = el("medbioBankStatus");
    const ready = recommendedCount > 0;
    status.classList.toggle("is-error", !ready);
    status.textContent = ready
      ? `${groups.length} lectures · ${recommendedCount} new MCQs`
      : "New question bank is not available yet.";
    el("medbioRecommendedModulesBtn").disabled = recommendedCount === 0;
    el("medbioRecommendedModulesBtn").textContent =
      `Practice Mixed Modules (${fullModuleCount} full${partialModuleCount ? ` + ${partialModuleCount} partial` : ""})`;
    el("medbioRecommendedByLectureBtn").disabled = recommendedCount === 0;
    el("medbioSlideMcqsBtn").disabled = slideQuestions.length === 0;
    el("medbioSlideMcqsBtn").textContent = `Slide MCQs (${slideQuestions.length})`;
    el("medbioSlideMistakesBtn").disabled = slideCounts.mistakes === 0;
    el("medbioSlideMistakesBtn").textContent = `Retake Mistakes (${slideCounts.mistakes})`;
    el("medbioSlideFlaggedBtn").disabled = slideCounts.flagged === 0;
    el("medbioSlideFlaggedBtn").textContent = `Practice Flagged (${slideCounts.flagged})`;
    el("medbioDoctorExamplesBtn").disabled = doctorQuestions.length === 0;
    el("medbioDoctorExamplesBtn").textContent = `Doctor Examples (${doctorQuestions.length})`;
    el("medbioDoctorMistakesBtn").disabled = doctorCounts.mistakes === 0;
    el("medbioDoctorMistakesBtn").textContent = `Retake Mistakes (${doctorCounts.mistakes})`;
    el("medbioDoctorFlaggedBtn").disabled = doctorCounts.flagged === 0;
    el("medbioDoctorFlaggedBtn").textContent = `Practice Flagged (${doctorCounts.flagged})`;
    el("medbioPastPapersBtn").disabled = pastQuestions.length === 0;
    el("medbioPastPapersBtn").textContent = `Past Papers (${pastQuestions.length})`;
    el("medbioPastMistakesBtn").disabled = pastCounts.mistakes === 0;
    el("medbioPastMistakesBtn").textContent = `Retake Mistakes (${pastCounts.mistakes})`;
    el("medbioPastFlaggedBtn").disabled = pastCounts.flagged === 0;
    el("medbioPastFlaggedBtn").textContent = `Practice Flagged (${pastCounts.flagged})`;
  }

  function startMedbioSourceQuiz(source, filter = "all") {
    const questions = (MEDBIO_GENERATED.lectures || [])
      .flatMap(lecture => lecture.questions || [])
      .filter(question => question.sourceType === source)
      .filter(question => filter === "mistakes"
        ? state.answers[question.id] && !state.answers[question.id].correct
        : filter === "flagged" ? !!state.bookmarks[question.id] : true);
    if (!questions.length) {
      return alert(filter === "mistakes"
        ? "There are no saved mistakes in this question bank."
        : filter === "flagged" ? "There are no flagged questions in this question bank."
          : "This question bank is not available.");
    }
    const sourceInfo = {
      doctor: { mode: "medbio-doctor-examples", label: "Doctor Examples", title: "Important Doctor Examples" },
      past: { mode: "medbio-past-papers", label: "Past Papers", title: "Past Papers" },
      slide: { mode: "medbio-slide-mcqs", label: "Slide MCQs", title: "Slide MCQs" }
    }[source];
    if (!sourceInfo) return;
    const filterLabel = filter === "mistakes" ? " — Retake Mistakes" : filter === "flagged" ? " — Flagged Questions" : "";
    const sessionAnswers = filter === "all"
      ? Object.fromEntries(questions.filter(question => state.answers[question.id])
        .map(question => [question.id, state.answers[question.id]]))
      : {};
    session = {
      mode: sourceInfo.mode,
      lectureId: null,
      generatedLectureId: null,
      moduleIndex: null,
      medbioSourceType: source,
      medbioSourceFilter: filter,
      timerDeadlineAt: null,
      moduleReviewMode: false,
      moduleTimedOut: false,
      title: `${sourceInfo.title}${filterLabel}`,
      kicker: `${questions.length} Questions · ${sourceInfo.label}`,
      questionIds: questions.map(question => question.id),
      optionOrders: {},
      sessionAnswers,
      index: filter === "all"
        ? Math.max(0, questions.findIndex(question =>
          !state.answers[question.id] || !state.answers[question.id].correct))
        : 0,
      shuffle: false,
      hideOptional: false
    };
    openQuiz();
  }

  function startMedbioModule(index) {
    const module = getMedbioModules()[index];
    if (!module) return;
    const progress = getModuleProgress(index);
    const moduleAnswers = getModuleAnswers(index);
    const answered = module.questionIds.filter(id => moduleAnswers[id]).length;
    const complete = answered === module.questionIds.length;
    let deadlineAt = Number(progress.deadlineAt) || null;
    const timedOut = !!progress.timedOut || (!complete && deadlineAt !== null && deadlineAt <= Date.now());
    const reviewMode = complete;

    if (!complete && deadlineAt === null) {
      deadlineAt = Date.now() + module.durationMs;
      state.medbioModules[index] = { ...progress, deadlineAt, timedOut: false, completed: false };
      saveState();
    } else if (timedOut && !progress.timedOut) {
      state.medbioModules[index] = { ...progress, deadlineAt, timedOut: true };
      saveState();
    } else if (complete && !progress.completed) {
      state.medbioModules[index] = { ...progress, completed: true };
      saveState();
    }

    session = {
      mode: "medbio-module",
      lectureId: null,
      generatedLectureId: null,
      moduleIndex: index,
      timerDeadlineAt: reviewMode ? null : deadlineAt,
      moduleReviewMode: reviewMode,
      moduleTimedOut: timedOut,
      title: `Mixed Practice — Module ${module.number}`,
      kicker: `${module.questions.length} Questions · ${formatTime(module.durationMs)}${reviewMode ? " · Review Mode" : timedOut ? " · Overtime" : " · Timed"}`,
      questionIds: module.questionIds,
      optionOrders: {},
      sessionAnswers: Object.fromEntries(module.questionIds.filter(id => moduleAnswers[id]).map(id => [id, moduleAnswers[id]])),
      index: Math.max(0, module.questionIds.findIndex(id => !moduleAnswers[id])),
      shuffle: false,
      hideOptional: false
    };
    if (complete) session.kicker = `${module.questions.length} Questions · Review Mode`;
    openQuiz();
  }

  function startMedbioLecture(lectureId) {
    const lecture = (MEDBIO_GENERATED.lectures || []).find(item => item.id === lectureId);
    if (!lecture || !lecture.questions || !lecture.questions.length) return;
    const questionIds = lecture.questions.map(question => question.id);
    const firstUnanswered = questionIds.findIndex(id => !state.answers[id]);
    session = {
      mode: "medbio-recommended-lecture",
      lectureId: null,
      generatedLectureId: lecture.id,
      moduleIndex: null,
      timerDeadlineAt: null,
      moduleReviewMode: false,
      moduleTimedOut: false,
      title: `Quiz by Lecture — ${lecture.title}`,
      kicker: `${lecture.code} · ${lecture.questions.length} Questions`,
      questionIds,
      optionOrders: {},
      sessionAnswers: Object.fromEntries(questionIds.filter(id => state.answers[id]).map(id => [id, state.answers[id]])),
      index: firstUnanswered < 0 ? 0 : firstUnanswered,
      shuffle: false,
      hideOptional: false
    };
    openQuiz();
  }

  function startMedbioDrill(questionIds, context, target, kind) {
    if (!questionIds.length) return;
    const moduleDrill = context === "module";
    const noun = kind === "flagged" ? "Flagged Questions" : "Mistakes";
    session = {
      mode: moduleDrill ? "medbio-module-drill" : "medbio-lecture-drill",
      lectureId: null,
      generatedLectureId: null,
      moduleIndex: null,
      medbioDrillContext: context,
      medbioDrillTarget: target,
      timerDeadlineAt: null,
      moduleReviewMode: false,
      moduleTimedOut: false,
      title: `${moduleDrill ? `Module ${target}` : target} — ${kind === "flagged" ? "Flagged Drill" : "Auto Drill"}`,
      kicker: `${questionIds.length} ${noun} · Progress remains unchanged`,
      questionIds: shuffleArr(questionIds),
      optionOrders: {},
      sessionAnswers: {},
      index: 0,
      shuffle: false,
      hideOptional: false
    };
    openQuiz();
  }

  function resetLectureAnswers(lectureId) {
    const lecture = LECTURE_MAP[lectureId];
    if (!lecture) return;
    if (!confirm(`Reset all saved answers for ${lecture.code}?`)) return;
    lecture.questions.forEach(question => delete state.answers[question.id]);
    saveState();
    renderDashboard();
  }

  function resetGeneratedLecture(lectureId) {
    const lecture = (MEDBIO_GENERATED.lectures || []).find(item => item.id === lectureId);
    if (!lecture) return;
    if (!confirm(`Reset all saved answers for ${lecture.code}?`)) return;
    lecture.questions.forEach(question => delete state.answers[question.id]);
    saveState();
    renderMedbioLectureChooser();
  }

  function restartMedbioModule(index) {
    const module = getMedbioModules()[index];
    if (!module || !confirm(`Restart Module ${module.number} and clear its saved answers?`)) return;
    const progress = getModuleProgress(index);
    state.medbioModules[index] = {
      answers: {},
      legacyProgress: progress.legacyProgress || null,
      previousAttempts: [
        ...(progress.previousAttempts || []),
        {
          answers: { ...(progress.answers || {}) },
          deadlineAt: progress.deadlineAt || null,
          timedOut: !!progress.timedOut,
          completed: !!progress.completed,
          savedAt: Date.now()
        }
      ],
      deadlineAt: null,
      timedOut: false,
      completed: false
    };
    saveState();
    startMedbioModule(index);
  }

  function stopModuleTimer() {
    if (moduleTimerInterval) clearInterval(moduleTimerInterval);
    moduleTimerInterval = null;
    const chip = el("moduleTimerChip");
    if (chip) chip.classList.add("hidden");
  }

  function updateModuleTimer() {
    const chip = el("moduleTimerChip");
    const active = session.mode === "medbio-module" && session.timerDeadlineAt && !session.moduleReviewMode;
    if (!active) {
      stopModuleTimer();
      return;
    }
    const remaining = session.timerDeadlineAt - Date.now();
    const expired = remaining <= 0;
    chip.classList.remove("hidden");
    chip.classList.toggle("is-warning", remaining > 0 && remaining <= 600000);
    chip.classList.toggle("is-expired", expired);
    el("moduleTimerText").textContent = expired ? `+${formatTime(Math.max(0, -remaining))}` : formatTime(remaining);

    if (expired && !session.moduleTimedOut) {
      session.moduleTimedOut = true;
      session.kicker = session.kicker.replace(/ · Timed$/, " · Overtime");
      el("quizKicker").textContent = session.kicker;
      el("modeBanner").textContent = modeLabel();
      state.medbioModules[session.moduleIndex] = { ...getModuleProgress(session.moduleIndex), timedOut: true };
      saveState();
    }
    if (!moduleTimerInterval) moduleTimerInterval = setInterval(updateModuleTimer, 1000);
  }

  function startGeneralMixedQuiz() {
    const subject = SUBJECT_MAP.phy101;
    const groups = (subject && subject.lectures || []).filter(lecture => (lecture.questions || []).length);
    const ids = shuffleArr(groups.flatMap(lecture => shuffleArr(lecture.questions).slice(0, 2).map(q => q.id)));
    if (!ids.length) return alert("The General Practice question bank is not available.");
    session = {
      mode: "general-mixed",
      lectureId: null,
      title: "Medical Biology — General Mixed Quiz",
      kicker: `${groups.length} Lectures · Up to 2 Questions Each`,
      questionIds: ids,
      optionOrders: {},
      sessionAnswers: {},
      index: 0,
      shuffle: false,
      hideOptional: false
    };
    openQuiz();
  }

  function showSelfLearnElements() {
    setGlobalStudyLanguage(selfLearnLanguage === "ar");
    el("landingView").classList.add("hidden");
    el("dashboardView").classList.remove("hidden");
    el("quizView").classList.add("hidden");
    el("dashHomeBtn").closest(".dash-home-row").classList.add("hidden");
    el("selfLearnEntry").classList.add("hidden");
    el("bannerTitle").closest(".drive-banner").classList.add("hidden");
    ["statsGrid", "toolbar", "emptySubjectCard", "aboveQuizDriveBox", "lectureGrid", "upcomingPanel"].forEach(id => el(id).classList.add("hidden"));
    el("selfLearnPanel").classList.remove("hidden");
    el("cpitPracticeEntry").classList.add("hidden");
    el("dashboardView").dir = selfLearnLanguage === "ar" ? "rtl" : "ltr";
    el("brandBadge").textContent = "PY";
    el("headerTitle").textContent = selfLearnLanguage === "ar" ? "أسئلة CPIT110" : "CPIT110 Chapter MCQs";
    el("headerSub").textContent = selfLearnLanguage === "ar" ? "أسئلة الفصول والاختبارات" : "Generated chapter questions and exam practice";
  }

  function renderSelfLearnHeader() {
    const backLabel = selfLearnLanguage === "ar" ? "← العودة إلى محاضرات CPIT" : "← Back to CPIT Lectures";
    return `<div class="self-learn-nav"><button class="btn btn-ghost btn-sm" id="selfLearnBackBtn">${backLabel}</button><button class="btn btn-outline btn-sm" id="selfLearnLanguageToggle">${selfLearnLanguage === "ar" ? "English" : "العربية"}</button></div>`;
  }

  function bindSelfLearnHeader() {
    el("selfLearnBackBtn").addEventListener("click", renderDashboard);
    el("selfLearnLanguageToggle").addEventListener("click", () => {
      selfLearnLanguage = selfLearnLanguage === "ar" ? "en" : "ar";
      renderSelfLearnHome();
    });
  }

  function renderSelfLearnHome() {
    if (!SELF_LEARN || currentSubjectId !== "cpit110") return renderDashboard();
    showSelfLearnElements();
    const ar = selfLearnLanguage === "ar";
    el("selfLearnPanel").innerHTML = `${renderSelfLearnHeader()}
      <div class="self-learn-intro">
        <span class="self-learn-kicker">${ar ? "أسئلة فصول CPIT110" : "CPIT110 CHAPTER MCQS"}</span>
        <h2>${ar ? "اختر أسئلة الفصل" : "Choose chapter questions"}</h2>
        <p>${ar ? "كل أسئلة الفصول والاختبارات متاحة مباشرةً دون صفحات دراسة." : "All chapter MCQs and exam-style versions are available directly, with no study-guide pages."}</p>
      </div>
      <div class="self-learn-chapters">${SELF_LEARN.chapters.map(chapter => `<article class="self-learn-chapter-card">
        <div class="self-learn-card-top"><span class="self-learn-code">${esc(chapter.code)}</span></div>
        <h3>${esc(chapter.title[ar ? 1 : 0])}</h3><p>${esc(chapter.subtitle[ar ? 1 : 0])}</p>
        <div class="self-learn-version-grid">${chapter.versions.map(version => `<section class="self-learn-version">
          <h4>${esc(version.title[ar ? 1 : 0])}</h4>
          <p>${esc(version.description[ar ? 1 : 0])}</p>
          <span class="self-learn-question-count">${version.questionCount} ${ar ? "سؤالاً" : "questions"}</span>
          <button class="btn btn-primary btn-sm" data-chapter="${chapter.id}" data-version="${version.id}">${ar ? "ابدأ الأسئلة ←" : "Start MCQs →"}</button>
        </section>`).join("")}</div>
      </article>`).join("")}</div>`;
    bindSelfLearnHeader();
    el("selfLearnPanel").querySelectorAll("[data-chapter]").forEach(button => button.addEventListener("click", () =>
      startSelfLearnQuiz(button.getAttribute("data-chapter"), button.getAttribute("data-version"))));
    saveNav("self-learn");
  }

  function startSelfLearnQuiz(chapterId, versionId, questionIds) {
    const chapter = SELF_LEARN.chapters.find(item => item.id === chapterId);
    const version = chapter && chapter.versions.find(item => item.id === versionId);
    const lectureId = `${chapterId}_${versionId}`;
    const lecture = LECTURE_MAP[lectureId];
    if (!chapter || !version || !lecture) return;
    const lang = selfLearnLanguage;
    const ids = questionIds || lecture.questions.map(q => q.id);
    session = {
      mode: questionIds ? "lecture-mistakes" : "lecture",
      lectureId,
      title: `${chapter.title[0]} — ${version.title[0]}`,
      titleAr: `${chapter.title[1]} — ${version.title[1]}`,
      kicker: `${chapter.code} · ${version.id === "general" ? "General MCQs" : "Recommended Exam-Style MCQs"}`,
      kickerAr: `${chapter.code} · ${version.id === "general" ? "أسئلة عامة" : "أسئلة بأسلوب الاختبارات"}`,
      questionIds: ids.slice(),
      optionOrders: {},
      sessionAnswers: {},
      index: questionIds ? 0 : Math.max(0, ids.findIndex(id => !state.answers[id])),
      shuffle: false,
      hideOptional: false,
      selfLearnChapter: chapterId,
      studyVersionId: versionId,
      studyLang: lang
    };
    openQuiz();
  }

  function startCpitPracticeQuiz(source, questionIds) {
    const lectureId = source === "sample" ? (CPIT_SAMPLE_QUESTIONS && CPIT_SAMPLE_QUESTIONS.id) : "cpit_exam_style_mixed";
    const lecture = lectureId && LECTURE_MAP[lectureId];
    if (!lecture) return;
    const ids = questionIds || lecture.questions.map(q => q.id);
    const isSample = source === "sample";
    session = {
      mode: questionIds ? "lecture-mistakes" : "lecture",
      lectureId,
      title: lecture.title,
      titleAr: lecture.title_ar,
      kicker: isSample ? "CPIT Sample Questions" : "CPIT Exam-Style Mixed Practice",
      kickerAr: isSample ? "أسئلة CPIT النموذجية" : "تدريب CPIT مختلط بأسلوب الاختبارات",
      questionIds: ids.slice(),
      optionOrders: {},
      sessionAnswers: {},
      index: questionIds ? 0 : Math.max(0, ids.findIndex(id => !state.answers[id])),
      shuffle: false,
      hideOptional: false,
      selfLearnChapter: null,
      studyVersionId: null,
      studySource: source,
      studyLang: selfLearnLanguage
    };
    openQuiz();
  }

  function startLecture(id, opts = {}) {
    const l = LECTURE_MAP[id]; if (!l) return;
    let qs = l.questions.slice(); if (opts.hideOptional) qs = qs.filter(q => !q.optional);
    let ids = qs.map(q => q.id); if (opts.shuffle) ids = shuffleArr(ids);
    const first = opts.shuffle ? 0 : Math.max(0, ids.findIndex(x => !state.answers[x]));
    session = {
      mode: "lecture", lectureId: id, title: l.title, kicker: `${l.code} · ${l.department} · ${l.week}`,
      questionIds: ids, optionOrders: {}, sessionAnswers: {},
      index: ids.every(x => state.answers[x]) ? 0 : first, shuffle: !!opts.shuffle, hideOptional: !!opts.hideOptional
    };
    openQuiz();
  }

  function startMistakes(id) {
    const l = LECTURE_MAP[id]; if (!l) return;
    const st = lecStats(l); if (!st.mistakeIds.length) return alert("No mistakes in this lecture!");
    session = {
      mode: "lecture-mistakes", lectureId: id, title: `${l.title} — Mistakes Retry`, kicker: `${l.code} · ${st.mistakeIds.length} Mistakes`,
      questionIds: st.mistakeIds.slice(), optionOrders: {}, sessionAnswers: {}, index: 0, shuffle: false, hideOptional: false
    };
    openQuiz();
  }

  function startAutodrill(questionIds, returnSession = session) {
    const lectureId = returnSession.lectureId || returnSession.generatedLectureId;
    const lecture = LECTURE_MAP[lectureId] ||
      (MEDBIO_GENERATED.lectures || []).find(item => item.id === lectureId);
    if (!lecture || !questionIds.length) return;
    const returnView = returnSession.autodrillReturnView ||
      (el("summaryCard").classList.contains("hidden") ? "quiz" : "summary");
    const parentSession = {
      ...returnSession,
      questionIds: returnSession.questionIds.slice(),
      optionOrders: { ...returnSession.optionOrders },
      sessionAnswers: { ...(returnSession.sessionAnswers || {}) },
      autodrillReturnView: returnView
    };
    session = {
      mode: "lecture-autodrill",
      lectureId: returnSession.lectureId || null,
      generatedLectureId: returnSession.generatedLectureId || null,
      title: `${lecture.title} — Flagged Questions Auto-Drill`,
      kicker: `${lecture.code} · ${questionIds.length} Flagged Questions`,
      questionIds: questionIds.slice(),
      optionOrders: {},
      sessionAnswers: {},
      index: 0,
      shuffle: false,
      hideOptional: false,
      autodrillReturnSession: parentSession,
      autodrillReturnView: returnView
    };
    openQuiz();
  }

  function resumeAutodrillReturn() {
    if (!session.autodrillReturnSession) return renderDashboard();
    const savedSession = session.autodrillReturnSession;
    const returnToSummary = session.autodrillReturnView === "summary";
    session = {
      ...savedSession,
      questionIds: savedSession.questionIds.slice(),
      optionOrders: { ...savedSession.optionOrders },
      sessionAnswers: { ...(savedSession.sessionAnswers || {}) }
    };
    openQuiz(true);
    if (returnToSummary) showSummary();
  }

  function openQuiz(preserveOptionOrders = false) {
    stopModuleTimer();
    if (!preserveOptionOrders) {
      session.optionOrders = {};
      session.questionIds.forEach(qid => { session.optionOrders[qid] = buildOptionOrder(QUESTION_MAP[qid]); });
    }
    el("landingView").classList.add("hidden"); el("medbioChoiceView").classList.add("hidden"); el("medbioModulesView").classList.add("hidden"); el("medbioLectureChooserView").classList.add("hidden"); el("dashboardView").classList.add("hidden"); el("quizView").classList.remove("hidden");
    if (el("switchSubjectBtn")) el("switchSubjectBtn").classList.remove("hidden");
    el("questionCard").classList.remove("hidden"); el("summaryCard").classList.add("hidden");
    el("quizKicker").textContent = isArabicStudy() ? (session.kickerAr || session.kicker) : session.kicker;
    el("quizTitle").textContent = isArabicStudy() ? (session.titleAr || session.title) : session.title;
    const isR = session.mode !== "lecture";
    el("modeBanner").classList.toggle("hidden", !isR);
    el("modeBanner").textContent = isArabicStudy()
      ? "وضع مراجعة الأخطاء — أجب بشكل صحيح للمراجعة"
      : modeLabel();
    el("shuffleToggle").checked = session.shuffle;
    const hasOpt = session.mode === "lecture" && LECTURE_MAP[session.lectureId].questions.some(q => q.optional);
    el("hideOptionalWrap").classList.toggle("hidden", !hasOpt); el("hideOptionalToggle").checked = session.hideOptional;
    el("resetLectureBtn").classList.toggle("hidden", isR);
    updateAutodrillButton();
    el("studyArabicToggle").classList.toggle("hidden", !isSelfLearnSession());
    el("studyArabicToggle").textContent = isArabicStudy() ? "English" : "العربية";
    applyStudyQuizLabels();
    if (!isSelfLearnSession()) {
      el("backToDashBtn").textContent = session.mode === "medbio-module" || session.medbioDrillContext === "module" ? "← Module List" :
        session.mode === "medbio-recommended-lecture" || session.medbioDrillContext === "lecture" ? "← Choose Lecture" :
        session.mode === "medbio-recommended" || session.mode === "general-mixed" ||
          session.mode === "medbio-doctor-examples" || session.mode === "medbio-past-papers" ||
          session.mode === "medbio-slide-mcqs"
          ? "← Practice Choices" : "← All Lectures";
      el("summaryBackBtn").textContent = session.mode === "medbio-module" || session.medbioDrillContext === "module" ? "← Module List" :
        session.mode === "medbio-recommended-lecture" || session.medbioDrillContext === "lecture" ? "← Choose Lecture" :
        session.mode === "medbio-recommended" || session.mode === "general-mixed" ||
          session.mode === "medbio-doctor-examples" || session.mode === "medbio-past-papers" ||
          session.mode === "medbio-slide-mcqs"
          ? "← Practice Choices" : "← Back to All Lectures";
    }
    renderQ(); window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const getRec = id => session.mode === "medbio-module"
    ? (getModuleAnswers(session.moduleIndex)[id] || null)
    : session.mode === "lecture" ? (state.answers[id] || null) : (session.sessionAnswers[id] || null);
  const canRetrySavedMistake = id => {
    const rec = getRec(id);
    if (!rec || rec.correct) return false;
    return session.mode === "lecture" || session.mode === "medbio-module" ||
      session.mode === "medbio-recommended-lecture" ||
      (["medbio-doctor-examples", "medbio-past-papers", "medbio-slide-mcqs"].includes(session.mode) &&
        session.medbioSourceFilter === "all");
  };
  function setRec(id, origIdx) {
    const q = QUESTION_MAP[id], r = { selected: origIdx, correct: origIdx === q.answer, timestamp: Date.now() };
    if (session.mode === "medbio-module") {
      getModuleAnswers(session.moduleIndex)[id] = r;
      session.sessionAnswers[id] = r;
    } else if (session.mode === "medbio-lecture-drill" || session.mode === "medbio-module-drill" ||
      session.mode === "lecture-autodrill" ||
      (["medbio-doctor-examples", "medbio-past-papers", "medbio-slide-mcqs"].includes(session.mode) &&
        session.medbioSourceFilter !== "all")) {
      session.sessionAnswers[id] = r;
    } else {
      state.answers[id] = r;
      if (session.mode !== "lecture") session.sessionAnswers[id] = r;
    }
    saveState();
  }

  function getWrongReason(q, origIdx) {
    if (!q || !q.wrongReasons) return "";
    return q.wrongReasons[origIdx] || q.wrongReasons[String(origIdx)] || "";
  }

  function buildExplanationHtml(q, rec, order) {
    const ltr = getLetters();
    const rtl = isRtlSubj();
    const parts = [];
    if (!q.wrongReasons) {
      if (!rec.correct) {
        const selectedOption = isArabicStudy() && q.options_ar ? q.options_ar[rec.selected] : q.options[rec.selected];
        const wrongTitle = rtl ? "شرح إجابتك:" : "About your choice:";
        const wrongText = esc(selectedOption);
        parts.push(`<div class="exp-block exp-block-wrong"><strong>${wrongTitle}</strong><span>${wrongText}</span></div>`);
      }
      const rightText = esc((isArabicStudy() ? q.explanation_ar : q.explanation) || q.options[q.answer]);
      parts.push(`<div class="exp-block exp-block-right"><strong>${rtl ? "الإجابة الصحيحة:" : "Correct answer:"}</strong><span>${rightText}</span></div>`);
      return parts.join("");
    }

    const optionRows = order.map((origIdx, dispIdx) => {
      const option = isArabicStudy() && q.options_ar ? q.options_ar[origIdx] : q.options[origIdx];
      const reason = origIdx === q.answer
        ? (isArabicStudy() ? q.explanation_ar || q.explanation : q.explanation)
        : getWrongReason(q, origIdx);
      const label = origIdx === q.answer
        ? (rtl ? "الإجابة الصحيحة" : "Correct answer")
        : origIdx === rec.selected
          ? (rtl ? "اختيارك" : "Your choice")
          : (rtl ? "شرح الخيار" : "Option");
      return `<li class="${origIdx === rec.selected ? "is-selected" : ""}"><strong>${ltr[dispIdx]}. ${esc(option)}</strong><span class="exp-option-label">${label}</span><p>${esc(reason || "")}</p></li>`;
    }).join("");
    if (optionRows) {
      const sumLabel = rtl ? "شرح كل خيار" : "Explanation for each choice";
      parts.push(`<details class="exp-distractors" open><summary>${sumLabel}</summary><ul>${optionRows}</ul></details>`);
    }

    return parts.join("");
  }

  function renderQ() {
    const total = session.questionIds.length; if (!total) return showSummary();
    session.index = Math.max(0, Math.min(session.index, total - 1));
    el("qNavStrip").classList.remove("hidden");
    let ans = 0, cor = 0, wrg = 0;
    session.questionIds.forEach(id => { const r = getRec(id); if (r) { ans++; r.correct ? cor++ : wrg++; } });
    el("counterProgress").textContent = `${session.index + 1}/${total}`; el("counterCorrect").textContent = cor; el("counterWrong").textContent = wrg;
    el("counterAcc").textContent = ans ? Math.round(cor / ans * 100) + "%" : "0%";
    el("quizProgressFill").style.width = Math.round(ans / total * 100) + "%";

    el("qNavStrip").innerHTML = session.questionIds.map((id, i) => {
      const r = getRec(id), c = ["q-dot"];
      if (i === session.index) c.push("is-current");
      if (r) c.push(r.correct ? "is-correct" : "is-wrong");
      if (state.bookmarks[id]) c.push("is-flagged");
      return `<button class="${c.join(" ")}" data-i="${i}">${i + 1}</button>`;
    }).join("");
    el("qNavStrip").querySelectorAll(".q-dot").forEach(d => d.addEventListener("click", () => {
      session.index = +d.getAttribute("data-i");
      el("questionCard").classList.remove("hidden"); el("summaryCard").classList.add("hidden"); renderQ();
    }));

    const qid = session.questionIds[session.index], q = QUESTION_MAP[qid], rec = getRec(qid);
    const order = getOptionOrder(qid);
    const ltr = getLetters();

    el("qNumberBadge").textContent = isArabicStudy() ? `السؤال ${session.index + 1} من ${total}` : `Question ${session.index + 1} of ${total}`;
    const showSrc = session.mode === "all-mistakes" || session.mode === "bookmarks" || session.mode === "general-mixed" || isGeneratedMode(session.mode);
    el("qSourceBadge").classList.toggle("hidden", !showSrc);
    if (showSrc) {
      const sourceLabel = q.sourceType === "past" ? "Past Paper" : q.sourceType === "doctor" ? "Doctor Example" : "Slide MCQ";
      const detail = isGeneratedMode(session.mode) ? ` (${sourceLabel})` : session.mode === "general-mixed" ? " · Existing MCQ" : "";
      const sourceSlides = Array.isArray(q.sourceSlides) && q.sourceSlides.length
        ? ` · Slide${q.sourceSlides.length === 1 ? "" : "s"} ${q.sourceSlides.join(", ")}`
        : "";
      el("qSourceBadge").classList.remove("source-slide", "source-doctor", "source-past", "very-important");
      if (isGeneratedMode(session.mode) && ["slide", "doctor", "past"].includes(q.sourceType)) {
        el("qSourceBadge").classList.add(`source-${q.sourceType}`);
      }
      if (q.veryImportant) el("qSourceBadge").classList.add("very-important");
      const priority = q.veryImportant ? " · VERY IMPORTANT" : "";
      el("qSourceBadge").textContent = `${q.lectureCode} · ${q.lectureTitle}${sourceSlides}${detail}${priority}`;
    } else el("qSourceBadge").classList.remove("source-slide", "source-doctor", "source-past", "very-important");
    el("qOptionalBadge").classList.toggle("hidden", !q.optional);
    const studyNote = q.note || (isArabicStudy() && q.sourceEnglish ? "هذا السؤال من بنك CPIT الأصلي ونصه متاح باللغة الإنجليزية." : "");
    el("studyNoteBanner").classList.toggle("hidden", !studyNote); if (studyNote) el("studyNoteBanner").textContent = studyNote;
    el("flagBtn").classList.toggle("flagged", !!state.bookmarks[qid]);
    el("flagBtnText").textContent = isArabicStudy() ? (state.bookmarks[qid] ? "تم وضع علامة" : "ضع علامة") : (state.bookmarks[qid] ? "Flagged" : "Flag");
    updateAutodrillButton();
    el("qStem").textContent = isArabicStudy() ? (q.q_ar || q.q) : q.q;
    const qImageWrap = el("qImageWrap");
    const qImage = el("qImage");
    qImageWrap.classList.toggle("hidden", !q.image);
    if (q.image) {
      qImage.src = q.image;
      qImage.alt = q.imageAlt || "Question figure";
    } else {
      qImage.removeAttribute("src");
      qImage.alt = "";
    }

    const retrySavedMistake = canRetrySavedMistake(qid);
    el("optionsList").innerHTML = order.map((origIdx, dispIdx) => {
      const c = ["option-btn"];
      if (rec && !retrySavedMistake) {
        if (origIdx === q.answer) c.push("opt-correct");
        else if (origIdx === rec.selected && !rec.correct) c.push("opt-wrong");
        else c.push("opt-dimmed");
      }
      const option = isArabicStudy() && q.options_ar ? q.options_ar[origIdx] : q.options[origIdx];
      return `<button class="${c.join(" ")}" data-o="${origIdx}" ${rec && !retrySavedMistake ? "disabled" : ""}><span class="opt-letter">${ltr[dispIdx]}</span><span>${esc(option)}</span></button>`;
    }).join("");
    if (!rec || retrySavedMistake) {
      el("optionsList").querySelectorAll(".option-btn").forEach(b => b.addEventListener("click", () => {
        setRec(qid, +b.getAttribute("data-o")); renderQ();
      }));
    }

    const eb = el("explanationBox");
    if (rec) {
      const corDisp = order.indexOf(q.answer);
      const corLtr = ltr[corDisp >= 0 ? corDisp : q.answer];
      eb.classList.remove("hidden", "is-correct", "is-wrong");
      eb.classList.add(rec.correct ? "is-correct" : "is-wrong");
      el("expVerdict").textContent = isRtlSubj()
        ? (rec.correct ? "✓ إجابة صحيحة!" : `✕ ${session.mode === "lecture-autodrill" ? "إجابة خاطئة — حاول مرة أخرى" : "إجابة خاطئة — أُضيفت لقائمة الأخطاء"}`)
        : (rec.correct ? "✓ Correct!" : session.mode === "lecture-autodrill" ? "✕ Incorrect — Try again" : "✕ Incorrect — Added to Mistakes");
      el("expKey").textContent = isRtlSubj() ? `الإجابة الصحيحة: ${corLtr}` : `Correct Answer: ${corLtr}`;
      el("expBody").innerHTML = buildExplanationHtml(q, rec, order);
    } else {
      eb.classList.add("hidden");
    }

    el("prevBtn").disabled = session.index === 0;
    el("prevBtn").textContent = isArabicStudy() ? "السابق ←" : "← Previous";
    el("nextBtn").textContent = isArabicStudy()
      ? (session.index === total - 1 ? "إنهاء وعرض النتيجة ←" : "السؤال التالي ←")
      : (session.index === total - 1 ? "Finish & View Results →" : "Next Question →");
    saveNav("quiz");
    updateModuleTimer();
  }

  function showSummary() {
    stopModuleTimer();
    el("qNavStrip").classList.add("hidden");
    applyStudyQuizLabels();
    el("questionCard").classList.add("hidden"); el("summaryCard").classList.remove("hidden");
    let cor = 0, wrg = 0, un = 0; const ms = [], unIdx = [];
    session.questionIds.forEach((id, i) => {
      const r = getRec(id);
      if (!r) { un++; unIdx.push(i); }
      else if (r.correct) cor++;
      else { wrg++; ms.push({ q: QUESTION_MAP[id], r }); }
    });
    const ans = cor + wrg, pct = ans ? Math.round(cor / ans * 100) : 0;
    el("counterProgress").textContent = `${session.index + 1}/${session.questionIds.length}`;
    el("counterCorrect").textContent = cor;
    el("counterWrong").textContent = wrg;
    el("counterAcc").textContent = `${pct}%`;
    el("quizProgressFill").style.width = `${session.questionIds.length ? Math.round(ans / session.questionIds.length * 100) : 0}%`;
    if (session.mode === "medbio-module") {
      const progress = getModuleProgress(session.moduleIndex);
      if (un === 0) {
        state.medbioModules[session.moduleIndex] = { ...progress, completed: true, timedOut: !!session.moduleTimedOut };
        saveState();
      } else if (session.moduleTimedOut && !progress.timedOut) {
        state.medbioModules[session.moduleIndex] = { ...progress, timedOut: true };
        saveState();
      }
    }
    el("summaryScorePct").textContent = pct + "%"; el("summaryKicker").textContent = session.kicker;
    el("sumCorrect").textContent = cor; el("sumWrong").textContent = wrg; el("sumUnanswered").textContent = un; el("sumTotal").textContent = session.questionIds.length;
    const modules = getMedbioModules();
    const moduleCount = modules.length;
    const totalModuleQuestions = modules.reduce((count, module) => count + module.questions.length, 0);
    const moduleComplete = session.mode === "medbio-module" && un === 0;
    const allModulesComplete = moduleComplete && modules.every(isModuleComplete);
    el("summaryHeadline").textContent = session.mode === "medbio-module" && session.moduleTimedOut && un
      ? "Module time is up"
      : allModulesComplete ? "All Modules Complete!"
      : moduleComplete ? `Module ${session.moduleIndex + 1} Complete`
      : isArabicStudy()
        ? (!ans ? "لم تتم الإجابة عن أي سؤال بعد" : (!wrg && !un) ? "نتيجة كاملة! أتقنت الفصل" : `ملخص الاختبار: ${cor} من ${ans} إجابة صحيحة`)
        : !ans ? "No questions answered yet" : (!wrg && !un) ? "Perfect Score! 100% Mastered" : `Session Summary: ${cor}/${ans} Correct`;
    el("summarySubtext").textContent = session.mode === "medbio-module" && session.moduleTimedOut && un
      ? `${un} unanswered question${un === 1 ? "" : "s"} remain. Review them without a timer before moving on.`
      : allModulesComplete ? `You answered all ${totalModuleQuestions} questions across every module.`
      : moduleComplete ? `You finished Module ${session.moduleIndex + 1}. Continue with the next unfinished module when ready.`
      : session.mode === "lecture-autodrill"
        ? wrg || un
          ? `${wrg + un} flagged question${wrg + un === 1 ? "" : "s"} still need another try. Your original lecture answers and progress are unchanged.`
          : "You answered every flagged question correctly. Your original lecture answers and progress are unchanged."
      : isArabicStudy()
        ? (wrg ? `أخطأت في ${wrg} سؤال. أعد الإجابة عن الأخطاء أدناه.` : "لا توجد أخطاء في هذا الاختبار.")
        : wrg ? `You missed ${wrg} question${wrg > 1 ? "s" : ""}. Retake just your mistakes below!` : "Zero mistakes in this session!";
    if (isSelfLearnSession()) {
      el("summaryKicker").textContent = isArabicStudy() ? (session.kickerAr || session.kicker) : session.kicker;
      el("summaryCard").querySelector(".s-correct .s-metric-label").textContent = isArabicStudy() ? "صحيحة" : "Correct";
      el("summaryCard").querySelector(".s-wrong .s-metric-label").textContent = isArabicStudy() ? "أخطاء" : "Mistakes";
      el("summaryCard").querySelectorAll(".s-metric-label")[2].textContent = isArabicStudy() ? "دون إجابة" : "Unanswered";
      el("summaryCard").querySelectorAll(".s-metric-label")[3].textContent = isArabicStudy() ? "المجموع" : "Total";
      el("summaryBackBtn").textContent = isArabicStudy() ? "العودة إلى أسئلة الفصل" : "← Back to Chapter MCQs";
      el("summaryHomeBtn").textContent = isArabicStudy() ? "⌂ الصفحة الرئيسية" : "⌂ Home";
      el("mistakesReviewWrap").querySelector("h3").textContent = isArabicStudy() ? "راجع أخطاءك" : "Review Your Mistakes";
    }
    if (session.mode === "lecture-autodrill") {
      el("summaryHeadline").textContent = wrg || un ? "Auto-Drill Review" : "All Flagged Questions Solved";
      el("summaryBackBtn").textContent = "← Return to Lecture Quiz";
    }

    const rm = el("retakeMistakesBtn"); rm.classList.toggle("hidden", !ms.length);
    if (ms.length) {
      rm.textContent = session.mode === "lecture-autodrill"
        ? `Retry Flagged Questions Missed (${ms.length})`
        : isArabicStudy() ? `أعد الأخطاء فقط (${ms.length})` : `Retake Mistakes Only (${ms.length})`;
      rm.onclick = () => {
        if (session.mode === "lecture-autodrill") {
          startAutodrill(ms.map(item => item.q.id), session.autodrillReturnSession);
          return;
        }
        if (isSelfLearnSession()) {
          if (session.studySource) {
            startCpitPracticeQuiz(session.studySource, ms.map(x => x.q.id));
            return;
          }
          startSelfLearnQuiz(session.selfLearnChapter, session.studyVersionId, ms.map(x => x.q.id));
          return;
        }
        if (session.medbioDrillContext) {
          startMedbioDrill(ms.map(item => item.q.id), session.medbioDrillContext, session.medbioDrillTarget, "mistakes");
          return;
        }
        if (session.medbioSourceType) {
          startMedbioSourceQuiz(session.medbioSourceType, "mistakes");
          return;
        }
        session = {
          mode: session.lectureId ? "lecture-mistakes" : "all-mistakes", lectureId: session.lectureId,
          title: session.lectureId ? `${LECTURE_MAP[session.lectureId].title} — Mistakes Retry` : "Mistakes Retry",
          kicker: `Retaking ${ms.length} Mistakes`, questionIds: ms.map(x => x.q.id),
          optionOrders: {}, sessionAnswers: {}, index: 0, shuffle: false, hideOptional: false
        };
        openQuiz();
      };
    }

    const cu = el("continueUnansweredBtn"); cu.classList.toggle("hidden", !unIdx.length);
    if (unIdx.length) {
      cu.textContent = isArabicStudy()
        ? `أكمل دون إجابة (${unIdx.length})`
        : session.mode === "medbio-module" && session.moduleTimedOut
          ? `Review Unanswered Without Timer (${unIdx.length})`
          : `Finish Unanswered (${unIdx.length})`;
      cu.onclick = () => { session.index = unIdx[0]; el("questionCard").classList.remove("hidden"); el("summaryCard").classList.add("hidden"); renderQ(); };
    }

    const rf = el("retakeFullBtn");
    rf.classList.toggle("hidden", (!session.lectureId && !session.generatedLectureId) || session.mode === "lecture-autodrill");
    rf.onclick = () => resetLec(true);
    const restartModuleBtn = el("restartMedbioModuleBtn");
    restartModuleBtn.classList.toggle("hidden", session.mode !== "medbio-module");
    restartModuleBtn.onclick = () => restartMedbioModule(session.moduleIndex);
    const nextModuleBtn = el("nextMedbioModuleBtn");
    const nextModule = modules.find(module => !isModuleComplete(module));
    const canStartNextModule = moduleComplete && !allModulesComplete && !!nextModule;
    nextModuleBtn.classList.toggle("hidden", !canStartNextModule);
    if (canStartNextModule) {
      nextModuleBtn.textContent = `Continue to Module ${nextModule.number} →`;
      nextModuleBtn.onclick = () => startMedbioModule(nextModule.index);
    }
    if (isSelfLearnSession()) rf.textContent = isArabicStudy() ? "إعادة اختبار الفصل كاملاً" : "Reset & Retake Full Chapter";

    const ltr = getLetters();
    el("mistakesReviewWrap").classList.toggle("hidden", !ms.length);
    el("mistakesReviewList").innerHTML = ms.map(({ q, r }, i) => {
      const order = getOptionOrder(q.id);
      const selDisp = order.indexOf(r.selected);
      const corDisp = order.indexOf(q.answer);
      const selLtr = ltr[selDisp >= 0 ? selDisp : r.selected];
      const corLtr = ltr[corDisp >= 0 ? corDisp : q.answer];
      const wr = getWrongReason(q, r.selected);
      const question = isArabicStudy() ? (q.q_ar || q.q) : q.q;
      const options = isArabicStudy() && q.options_ar ? q.options_ar : q.options;
      const explanation = isArabicStudy() ? (q.explanation_ar || q.explanation) : q.explanation;
      return `<div class="mistake-item"><div class="mistake-item-q">${i + 1}. ${esc(question)}</div><div class="mistake-item-row mistake-yours">${isArabicStudy() ? "إجابتك" : "Your answer"}: ${selLtr}. ${esc(options[r.selected])}${wr ? ` — <em>${esc(wr)}</em>` : ""}</div><div class="mistake-item-row mistake-correct">${isArabicStudy() ? "الصحيح" : "Correct"}: ${corLtr}. ${esc(options[q.answer])}</div><div class="mistake-exp"><strong>${isArabicStudy() ? "التوضيح:" : "Explanation:"}</strong> ${esc(explanation || "")}</div></div>`;
    }).join("");
    saveNav("summary");
  }

  function resetLec(skip) {
    if (session.generatedLectureId) {
      const generatedLecture = (MEDBIO_GENERATED.lectures || []).find(item => item.id === session.generatedLectureId);
      if (!generatedLecture) return;
      if (!skip && !confirm(`Reset all saved answers for ${generatedLecture.code}?`)) return;
      generatedLecture.questions.forEach(question => delete state.answers[question.id]);
      saveState();
      startMedbioLecture(generatedLecture.id);
      return;
    }
    if (!session.lectureId) return;
    const l = LECTURE_MAP[session.lectureId];
    const resetPrompt = isArabicStudy() ? `إعادة جميع إجابات ${l.code}؟` : `Reset all saved answers for ${l.code}?`;
    if (!skip && !confirm(resetPrompt)) return;
    l.questions.forEach(q => delete state.answers[q.id]); saveState();
    if (session.selfLearnChapter) {
      startSelfLearnQuiz(session.selfLearnChapter, session.studyVersionId);
      return;
    }
    if (session.studySource) {
      startCpitPracticeQuiz(session.studySource);
      return;
    }
    startLecture(session.lectureId, { shuffle: session.shuffle, hideOptional: session.hideOptional });
  }

  function returnToStudy() {
    if (session.selfLearnChapter) return renderSelfLearnHome();
    renderDashboard();
  }

  const applyTheme = t => { document.documentElement.setAttribute("data-theme", t); localStorage.setItem(THEME_KEY, t); };
  applyTheme(localStorage.getItem(THEME_KEY) || "dark");
  el("themeToggle").addEventListener("click", () => applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"));
  el("homeLogo").addEventListener("click", renderLanding);
  if (el("switchSubjectBtn")) el("switchSubjectBtn").addEventListener("click", renderLanding);
  ["dashHomeBtn", "quizHomeBtn", "summaryHomeBtn"].forEach(id => { if (el(id)) el(id).addEventListener("click", renderLanding); });
  el("medbioChooseHomeBtn").addEventListener("click", renderLanding);
  el("medbioPracticeModesBtn").addEventListener("click", renderMedbioChooser);
  el("pdfExportOpenBtn").addEventListener("click", () => {
    updatePdfExportScope();
    el("pdfExportModal").classList.remove("hidden");
  });
  el("pdfExportCloseBtn").addEventListener("click", () => el("pdfExportModal").classList.add("hidden"));
  el("pdfExportModal").addEventListener("click", event => {
    if (event.target === el("pdfExportModal")) el("pdfExportModal").classList.add("hidden");
  });
  el("pdfExportType").addEventListener("change", updatePdfExportScope);
  el("downloadMedbioPdfBtn").addEventListener("click", downloadMedbioQuestionsPdf);
  const returnFromQuiz = () => {
    if (session.mode === "lecture-autodrill") return resumeAutodrillReturn();
    if (isSelfLearnSession()) return returnToStudy();
    if (session.mode === "medbio-module" || session.medbioDrillContext === "module") renderMedbioModuleChooser();
    else if (session.mode === "medbio-recommended-lecture") renderMedbioLectureChooser();
    else if (session.medbioDrillContext === "lecture") renderMedbioLectureChooser();
    else if (session.mode === "medbio-recommended" || session.mode === "general-mixed" ||
      session.mode === "medbio-doctor-examples" || session.mode === "medbio-past-papers" ||
      session.mode === "medbio-slide-mcqs") renderMedbioChooser();
    else renderDashboard();
  };
  el("backToDashBtn").addEventListener("click", returnFromQuiz);
  el("summaryBackBtn").addEventListener("click", returnFromQuiz);
  el("medbioModulesBackBtn").addEventListener("click", renderMedbioChooser);
  el("medbioLecturesBackBtn").addEventListener("click", renderMedbioChooser);
  el("openSelfLearnBtn").addEventListener("click", renderSelfLearnHome);
  el("openCpitSampleQuizBtn").addEventListener("click", () => startCpitPracticeQuiz("sample"));
  el("openCpitExamPracticeBtn").addEventListener("click", () => startCpitPracticeQuiz("mixed"));
  el("studyArabicToggle").addEventListener("click", () => {
    if (!isSelfLearnSession()) return;
    session.studyLang = session.studyLang === "ar" ? "en" : "ar";
    selfLearnLanguage = session.studyLang;
    el("quizView").dir = isArabicStudy() ? "rtl" : "ltr";
    el("brandBadge").textContent = "PY";
    el("headerTitle").textContent = isArabicStudy()
      ? (session.studySource === "sample" ? "أسئلة CPIT النموذجية" : session.studySource === "mixed" ? "تدريب CPIT المختلط" : "أسئلة فصول CPIT110")
      : (session.studySource ? "CPIT110 Practice" : "CPIT110 Chapter MCQs");
    el("headerSub").textContent = isArabicStudy() ? "أسئلة الفصول والاختبارات" : "Generated chapter questions and exam practice";
    setGlobalStudyLanguage(isArabicStudy());
    el("quizKicker").textContent = isArabicStudy() ? (session.kickerAr || session.kicker) : session.kicker;
    el("quizTitle").textContent = isArabicStudy() ? (session.titleAr || session.title) : session.title;
    applyStudyQuizLabels();
    if (el("summaryCard").classList.contains("hidden")) renderQ();
    else showSummary();
  });

  el("allMistakesCard").addEventListener("click", () => {
    const s = SUBJECT_MAP[currentSubjectId], g = subjStats(s);
    if (!g.allMistakeIds.length) return alert("No mistakes yet!");
    session = { mode: "all-mistakes", lectureId: null, title: `${s.code} — All Mistakes`, kicker: `${g.allMistakeIds.length} Mistakes`, questionIds: g.allMistakeIds.slice(), optionOrders: {}, sessionAnswers: {}, index: 0, shuffle: false, hideOptional: false };
    openQuiz();
  });
  el("bookmarksCard").addEventListener("click", () => {
    const s = SUBJECT_MAP[currentSubjectId], g = subjStats(s);
    if (!g.bookmarkIds.length) return alert("No flagged questions yet!");
    session = { mode: "bookmarks", lectureId: null, title: `${s.code} — Flagged Questions`, kicker: `${g.bookmarkIds.length} Flagged`, questionIds: g.bookmarkIds.slice(), optionOrders: {}, sessionAnswers: {}, index: 0, shuffle: false, hideOptional: false };
    openQuiz();
  });
  el("searchInput").addEventListener("input", e => { searchQuery = e.target.value; if (currentSubjectId) { renderCards(SUBJECT_MAP[currentSubjectId]); saveNav("dashboard"); } });
  el("prevBtn").addEventListener("click", () => { if (session.index > 0) { session.index--; renderQ(); } });
  el("nextBtn").addEventListener("click", () => { if (session.index < session.questionIds.length - 1) { session.index++; renderQ(); } else showSummary(); });
  el("finishEarlyBtn").addEventListener("click", showSummary);
  el("autodrillBtn").addEventListener("click", () => {
    const lectureId = session.lectureId || session.generatedLectureId;
    if (!["lecture", "medbio-recommended-lecture"].includes(session.mode) || !lectureId) return;
    const flaggedIds = session.questionIds.filter(id => state.bookmarks[id]);
    if (flaggedIds.length) startAutodrill(flaggedIds);
  });
  el("resetLectureBtn").addEventListener("click", () => resetLec(false));
  el("flagBtn").addEventListener("click", () => { const id = session.questionIds[session.index]; if (!id) return; state.bookmarks[id] ? delete state.bookmarks[id] : (state.bookmarks[id] = true); saveState(); renderQ(); });
  el("shuffleToggle").addEventListener("change", e => {
    if (session.mode === "lecture") startLecture(session.lectureId, { shuffle: e.target.checked, hideOptional: session.hideOptional });
    else { session.shuffle = e.target.checked; if (e.target.checked) session.questionIds = shuffleArr(session.questionIds); session.index = 0; renderQ(); }
  });
  el("hideOptionalToggle").addEventListener("change", e => {
    if (session.mode === "lecture") startLecture(session.lectureId, { shuffle: session.shuffle, hideOptional: e.target.checked });
  });

  document.addEventListener("keydown", e => {
    if (el("quizView").classList.contains("hidden") || !el("summaryCard").classList.contains("hidden") || !el("backupModal").classList.contains("hidden")) return;
    if (e.target && ["INPUT", "TEXTAREA"].includes(e.target.tagName)) return;
    const k = e.key.toLowerCase(), id = session.questionIds[session.index];
    const dispIdx = { a: 0, b: 1, c: 2, d: 3, "1": 0, "2": 1, "3": 2, "4": 3 }[k];
    if (dispIdx !== undefined && !getRec(id)) {
      const order = getOptionOrder(id);
      if (dispIdx < order.length) { setRec(id, order[dispIdx]); renderQ(); }
    } else if (e.key === "ArrowRight" || e.key === "Enter") { e.preventDefault(); el("nextBtn").click(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); el("prevBtn").click(); }
    else if (k === "f") el("flagBtn").click();
  });

  const modal = el("backupModal"), fb = el("backupFeedback");
  el("backupBtn").addEventListener("click", () => { fb.classList.add("hidden"); modal.classList.remove("hidden"); });
  el("closeModalBtn").addEventListener("click", () => modal.classList.add("hidden"));
  modal.addEventListener("click", e => { if (e.target === modal) modal.classList.add("hidden"); });
  el("exportProgressBtn").addEventListener("click", () => {
    const a = document.createElement("a"), u = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: "application/json" }));
    a.href = u; a.download = `studyhub-progress-${new Date().toISOString().slice(0, 10)}.json`; a.click(); URL.revokeObjectURL(u);
    fb.textContent = "Backup downloaded!"; fb.classList.remove("hidden");
  });
  el("importProgressInput").addEventListener("change", e => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const p = JSON.parse(r.result);
        state = { answers: p.answers || {}, bookmarks: p.bookmarks || {}, medbioModules: p.medbioModules || {} };
        saveState(); currentSubjectId ? renderDashboard() : renderLanding();
        fb.textContent = "Restored!"; fb.classList.remove("hidden");
      } catch { alert("Invalid JSON."); }
    };
    r.readAsText(f); e.target.value = "";
  });
  el("wipeAllProgressBtn").addEventListener("click", () => {
    if (!confirm("Erase all saved progress?")) return;
    state = { answers: {}, bookmarks: {}, medbioModules: {} };
    saveState(); currentSubjectId ? renderDashboard() : renderLanding();
    fb.textContent = "Cleared."; fb.classList.remove("hidden");
  });

  el("medbioGeneralAllBtn").addEventListener("click", renderDashboard);
  el("medbioGeneralMixedBtn").addEventListener("click", startGeneralMixedQuiz);
  el("medbioRecommendedModulesBtn").addEventListener("click", renderMedbioModuleChooser);
  el("medbioRecommendedByLectureBtn").addEventListener("click", renderMedbioLectureChooser);
  el("medbioDoctorExamplesBtn").addEventListener("click", () => startMedbioSourceQuiz("doctor"));
  el("medbioDoctorMistakesBtn").addEventListener("click", () => startMedbioSourceQuiz("doctor", "mistakes"));
  el("medbioDoctorFlaggedBtn").addEventListener("click", () => startMedbioSourceQuiz("doctor", "flagged"));
  el("medbioPastPapersBtn").addEventListener("click", () => startMedbioSourceQuiz("past"));
  el("medbioPastMistakesBtn").addEventListener("click", () => startMedbioSourceQuiz("past", "mistakes"));
  el("medbioPastFlaggedBtn").addEventListener("click", () => startMedbioSourceQuiz("past", "flagged"));
  el("medbioSlideMcqsBtn").addEventListener("click", () => startMedbioSourceQuiz("slide"));
  el("medbioSlideMistakesBtn").addEventListener("click", () => startMedbioSourceQuiz("slide", "mistakes"));
  el("medbioSlideFlaggedBtn").addEventListener("click", () => startMedbioSourceQuiz("slide", "flagged"));
  el("restoreMedbioModuleProgressBtn").addEventListener("click", restoreArchivedModuleProgress);

  updateMedbioBankStatus();
  restoreLastPlace();
})();
