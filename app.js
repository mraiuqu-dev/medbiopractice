(function () {
  "use strict";
  const STORAGE_KEY = "medbio_quizbank_v1";
  const THEME_KEY = "medbio_quizbank_theme_v2";
  const NAV_KEY = "medbio_quizbank_nav_v1";
  const SELF_LEARN_PROGRESS_KEY = "cpit110_selflearn_page_progress_v1";
  const LETTERS = ["A", "B", "C", "D"];
  const AR_LETTERS = ["أ", "ب", "ج", "د"];
  const DRIVE_LINKS = window.DRIVE_LINKS || {};
  const SELF_LEARN = window.CPIT_SELF_LEARN || null;
  const SELF_LEARN_SLIDES = window.CPIT_SELF_LEARN_SLIDES || {};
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
    for (const character of `all-lectures-v2:${ids.join("|")}`) {
      hash ^= character.charCodeAt(0);
      hash = Math.imul(hash, 16777619);
    }
    return `all-lectures-v2-${(hash >>> 0).toString(36)}`;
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
          week: "Self-Learn",
          department: "Self-Learning",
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
        medbioModules: moduleLayoutChanged ? {} : p.medbioModules || {},
        medbioModuleLayoutVersion: MEDBIO_MODULE_LAYOUT_VERSION
      };
      let mig = moduleLayoutChanged;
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
  let selfLearnProgress = {};
  try {
    const savedProgress = JSON.parse(localStorage.getItem(SELF_LEARN_PROGRESS_KEY) || "{}");
    if (savedProgress && typeof savedProgress === "object" && !Array.isArray(savedProgress)) selfLearnProgress = savedProgress;
  } catch {}
  const getSelfLearnProgress = chapterId => {
    const progress = selfLearnProgress[chapterId];
    return progress && typeof progress === "object"
      ? { currentPage: Math.max(1, Number(progress.currentPage) || 1), completedThrough: Math.max(0, Number(progress.completedThrough) || 0) }
      : { currentPage: 1, completedThrough: 0 };
  };
  const saveSelfLearnProgress = chapterId => {
    try { localStorage.setItem(SELF_LEARN_PROGRESS_KEY, JSON.stringify(selfLearnProgress)); } catch {}
  };

  let currentSubjectId = null, activeDept = "All", searchQuery = "";
  let moduleTimerInterval = null;
  let selfLearnLanguage = "en", currentSelfLearnChapter = null;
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
  const studyText = pair => pair ? pair[selfLearnLanguage === "ar" ? 1 : 0] : "";
  const isRtlSubj = () => Boolean((SUBJECT_MAP[currentSubjectId] && SUBJECT_MAP[currentSubjectId].rtl) || isArabicStudy());
  const getLetters = () => isRtlSubj() ? AR_LETTERS : LETTERS;
  const isGeneratedMode = mode => mode === "medbio-general" || mode === "medbio-recommended" ||
    mode === "medbio-recommended-lecture" || mode === "medbio-module";

  function modeLabel() {
    if (session.mode === "lecture-autodrill") return "Flagged Questions Auto-Drill";
    if (session.mode === "bookmarks") return "Flagged Questions Mode";
    if (session.mode === "general-mixed") return "General Practice Mixed Quiz";
    if (session.mode === "medbio-module") return session.moduleReviewMode ? "Module Review" : session.moduleTimedOut ? "Overtime · Continue Answering" : "Timed Module";
    if (session.mode === "medbio-recommended-lecture") return "Recommended Lecture Quiz";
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
      : (ar ? "← العودة إلى ملخص الفصل" : "← Chapter Summary");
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
      el("brandBadge").textContent = isArabicStudy() ? "تعلم" : s.badge;
      el("headerTitle").textContent = isArabicStudy() ? (session.studySource === "sample" ? "أسئلة CPIT النموذجية" : session.studySource === "mixed" ? "تدريب CPIT المختلط" : "التعلم الذاتي — CPIT110") : s.fullName;
      el("headerSub").textContent = isArabicStudy() ? "ملخصات الفصول وأسئلة اختيار من متعدد" : s.tagline;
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
      el("backToDashBtn").textContent = session.mode === "lecture-autodrill" ? "← Return to Lecture Quiz" :
        session.mode === "medbio-module" ? "← Module List" :
        session.mode === "medbio-recommended-lecture" ? "← Choose Lecture" :
        session.mode === "medbio-recommended" || session.mode === "general-mixed" ? "← Practice Choices" : "← All Lectures";
      el("summaryBackBtn").textContent = session.mode === "medbio-module" ? "← Module List" :
        session.mode === "medbio-recommended-lecture" ? "← Choose Lecture" : "← Back to All Lectures";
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
        currentSelfLearnChapter = ss.selfLearnChapter || null;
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
    grid.innerHTML = SUBJECTS.filter(s => s.id !== "islamic101").map(renderSubjectCard).join("") +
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
    const moduleCount = Math.ceil(totalQuestions / moduleSize);
    const buckets = Array.from({ length: moduleCount }, () => ({ count: 0, byLecture: new Map() }));

    lectures.forEach((lecture, lectureIndex) => {
      const questions = lecture.questions || [];
      const start = lectureIndex % Math.max(1, moduleCount);
      questions.forEach((question, questionIndex) => {
        let moduleIndex;
        if (questionIndex < moduleCount) {
          moduleIndex = (start + questionIndex) % moduleCount;
        } else {
          moduleIndex = start;
          for (let offset = 1; offset < moduleCount; offset++) {
            const candidate = (start + offset) % moduleCount;
            if (buckets[candidate].count < buckets[moduleIndex].count) moduleIndex = candidate;
          }
        }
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
      questions = selectedModules.flatMap(module =>
        module.questionIds.map(id => questionDetails.get(id)).filter(Boolean)
      );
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

    const pages = [];
    for (let offset = 0; offset < questions.length; offset += 4) {
      pages.push(questions.slice(offset, offset + 4));
    }
    const pagesHtml = pages.map((page, pageIndex) => `
      <section class="pdf-page">
        <header class="pdf-header">
          <h1>${esc(title)}</h1>
          <p>${questions.length} questions · Page ${pageIndex + 1} of ${pages.length}</p>
        </header>
        ${page.map((question, questionIndex) => {
          const number = pageIndex * 4 + questionIndex + 1;
          const answerLetter = LETTERS[question.answer] || "?";
          const sourceLabel = question.sourceType === "doctor" ? "Doctor Example"
            : question.sourceType === "past" ? "Past Paper" : "Slide MCQ";
          return `
            <article class="pdf-question">
              <div class="pdf-question-meta">${esc(question.lectureCode || "")} · ${esc(question.lectureTitle || "")} · ${sourceLabel}</div>
              <h2>${number}. ${esc(question.q)}</h2>
              ${question.image ? `<img class="pdf-question-image" src="${esc(question.image)}" alt="${esc(question.imageAlt || "Question figure")}">` : ""}
              <ul>${(question.options || []).map((option, index) =>
                `<li><strong>${LETTERS[index] || ""}.</strong> ${esc(option)}</li>`
              ).join("")}</ul>
              <p class="pdf-answer"><strong>Answer: ${answerLetter}. ${esc(question.options?.[question.answer] || "")}</strong></p>
              <p class="pdf-explanation"><strong>Explanation:</strong> ${esc(question.explanation || "No explanation is provided for this question in the source bank.")}</p>
            </article>
          `;
        }).join("")}
      </section>
    `).join("");
    printWindow.document.open();
    printWindow.document.write(`<!doctype html>
      <html lang="en"><head><base href="${esc(new URL(".", window.location.href).href)}"><meta charset="utf-8"><title>${esc(title)}</title>
      <style>
        @page { size: A4; margin: 14mm; }
        * { box-sizing: border-box; }
        body { margin: 0; color: #172033; font: 10pt/1.35 Arial, sans-serif; }
        .pdf-page { break-after: page; page-break-after: always; }
        .pdf-page:last-child { break-after: auto; page-break-after: auto; }
        .pdf-header { border-bottom: 2px solid #334155; margin-bottom: 10px; padding-bottom: 6px; }
        .pdf-header h1 { font-size: 15pt; margin: 0 0 3px; }
        .pdf-header p { color: #475569; font-size: 9pt; margin: 0; }
        .pdf-question { border-bottom: 1px solid #cbd5e1; break-inside: avoid; page-break-inside: avoid; padding: 3px 0 9px; margin: 0 0 8px; }
        .pdf-question-meta { color: #475569; font-size: 8pt; font-weight: 700; margin-bottom: 3px; }
        .pdf-question h2 { font-size: 10.5pt; line-height: 1.3; margin: 0 0 5px; }
        .pdf-question-image { display: block; max-width: 100%; max-height: 50mm; object-fit: contain; margin: 4px auto; }
        .pdf-question ul { list-style: none; margin: 0; padding: 0; }
        .pdf-question li { margin: 2px 0; }
        .pdf-answer { margin: 6px 0 2px; }
        .pdf-explanation { margin: 2px 0 0; }
        @media screen {
          body { background: #e2e8f0; padding: 18px; }
          .pdf-page { background: #fff; box-shadow: 0 2px 12px #64748b55; margin: 0 auto 18px; max-width: 210mm; min-height: 297mm; padding: 14mm; }
        }
      </style></head><body>${pagesHtml}</body></html>`);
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

  function isModuleComplete(module) {
    return !!getModuleProgress(module.index).completed ||
      module.questionIds.every(id => !!state.answers[id]);
  }

  function formatTime(ms) {
    const seconds = Math.max(0, Math.ceil(ms / 1000));
    const minutes = Math.floor(seconds / 60);
    return `${minutes}:${String(seconds % 60).padStart(2, "0")}`;
  }

  function renderMedbioModuleChooser() {
    stopModuleTimer();
    const modules = getMedbioModules();
    const totalQuestions = modules.reduce((count, module) => count + module.questions.length, 0);
    const answeredTotal = modules.reduce((count, module) =>
      count + module.questionIds.filter(id => state.answers[id]).length, 0);
    el("landingView").classList.add("hidden");
    el("medbioChoiceView").classList.add("hidden");
    el("medbioModulesView").classList.remove("hidden");
    el("medbioLectureChooserView").classList.add("hidden");
    el("dashboardView").classList.add("hidden");
    el("quizView").classList.add("hidden");
    el("medbioModulesStatus").textContent = `${modules.length} modules · ${answeredTotal}/${totalQuestions} answered`;
    el("medbioModulesGrid").innerHTML = modules.map(module => {
      const progress = getModuleProgress(module.index);
      const answered = module.questionIds.filter(id => state.answers[id]).length;
      const complete = isModuleComplete(module);
      const overtime = !complete && (progress.timedOut || (progress.deadlineAt && progress.deadlineAt <= Date.now()));
      const active = !complete && !overtime && progress.deadlineAt > Date.now();
      const label = complete ? "Completed" : overtime ? "Overtime · continue" : active ? `In progress · ${formatTime(progress.deadlineAt - Date.now())} left` : "Not started";
      const action = complete ? "Review Module" : overtime ? "Continue Module" : active ? "Resume Module" : "Start Module";
      const pct = module.questions.length ? Math.round(answered / module.questions.length * 100) : 0;
      return `<article class="medbio-module-card"><div class="medbio-module-card-top"><strong>Module ${module.number}</strong><span>${module.questions.length} questions</span></div><p>Questions ${module.index * 60 + 1}–${module.index * 60 + module.questions.length} · ${formatTime(module.durationMs)} allocated</p><div class="progress-track sm"><div class="progress-fill" style="width:${pct}%"></div></div><div class="medbio-module-progress">${answered}/${module.questions.length} answered · ${label}</div><button class="btn ${complete ? "btn-outline" : "btn-gold"} btn-sm" data-module="${module.index}">${action}</button></article>`;
    }).join("");
    el("medbioModulesGrid").querySelectorAll("[data-module]").forEach(button =>
      button.addEventListener("click", () => startMedbioModule(Number(button.getAttribute("data-module")))));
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
    el("medbioLectureBankStatus").textContent = `${groups.length} lectures`;
    el("medbioLectureGrid").innerHTML = groups.map(({ lecture, questions }) => {
      const answered = questions.filter(question => state.answers[question.id]).length;
      const pct = questions.length ? Math.round(answered / questions.length * 100) : 0;
      return `<article class="lecture-card medbio-lecture-card" data-generated-lecture="${esc(lecture.id)}"><div class="lec-card-top"><span class="lec-code">${esc(lecture.code)}</span><span class="lec-qcount">${questions.length} Qs</span></div><h3 class="lec-title">${esc(lecture.title)}</h3><div class="lec-progress-row"><div class="lec-progress-meta"><span>${answered}/${questions.length} answered</span><span>${pct}%</span></div><div class="progress-track sm"><div class="progress-fill" style="width:${pct}%"></div></div></div><div class="lec-actions"><button class="btn btn-primary btn-sm" data-generated-lecture="${esc(lecture.id)}">${answered ? "Continue Lecture Quiz" : "Start Lecture Quiz"}</button></div></article>`;
    }).join("");
    el("medbioLectureGrid").querySelectorAll(".medbio-lecture-card").forEach(card =>
      card.addEventListener("click", () => startMedbioLecture(card.getAttribute("data-generated-lecture"))));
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
    currentSelfLearnChapter = null;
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
      return `<article class="lecture-card" data-open="${l.id}"><div class="lec-card-top"><div class="lec-badges"><span class="lec-code">${esc(l.code)}</span><span class="dept-pill ${deptCls(l.department)}">${esc(l.department)}</span>${l.tag ? `<span class="tag-pill">${esc(l.tag)}</span>` : ""}</div><span class="lec-qcount">${st.total} Qs</span></div><h3 class="lec-title">${esc(l.title)}</h3><p class="lec-subtitle">${esc(l.subtitle)}</p><div class="lec-progress-row"><div class="lec-progress-meta"><span>${st.answered}/${st.total} (${st.pct}%)</span><span class="${cls}">${st.acc === null ? "Not started" : `${st.correct}/${st.answered} (${st.acc}%)`}</span></div><div class="progress-track sm"><div class="progress-fill" style="width:${st.pct}%"></div></div></div><div class="lec-actions"><button class="btn btn-primary btn-sm" data-open="${l.id}">${txt}</button>${st.wrong ? `<button class="btn btn-danger-outline btn-sm" data-mistakes="${l.id}">Retry Mistakes (${st.wrong})</button>` : ""}</div></article>`;
    }).join("");
    grid.querySelectorAll(".lecture-card").forEach(c => c.addEventListener("click", e => {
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
    const status = el("medbioBankStatus");
    const ready = recommendedCount > 0;
    status.classList.toggle("is-error", !ready);
    status.textContent = ready
      ? `${groups.length} lectures · ${recommendedCount} new MCQs`
      : "New question bank is not available yet.";
    el("medbioRecommendedModulesBtn").disabled = recommendedCount === 0;
    el("medbioRecommendedByLectureBtn").disabled = recommendedCount === 0;
  }

  function startMedbioModule(index) {
    const module = getMedbioModules()[index];
    if (!module) return;
    const progress = getModuleProgress(index);
    const answered = module.questionIds.filter(id => state.answers[id]).length;
    const complete = progress.completed || answered === module.questionIds.length;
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
      title: `Recommended Exam Practice — Module ${module.number}`,
      kicker: `${module.questions.length} Questions · ${formatTime(module.durationMs)}${reviewMode ? " · Review Mode" : timedOut ? " · Overtime" : " · Timed"}`,
      questionIds: module.questionIds,
      optionOrders: {},
      sessionAnswers: Object.fromEntries(module.questionIds.filter(id => state.answers[id]).map(id => [id, state.answers[id]])),
      index: Math.max(0, module.questionIds.findIndex(id => !state.answers[id])),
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
      title: `Recommended Exam Practice — ${lecture.title}`,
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
    el("brandBadge").textContent = selfLearnLanguage === "ar" ? "تعلم" : "PY";
    el("headerTitle").textContent = selfLearnLanguage === "ar" ? "التعلم الذاتي — CPIT110" : "Self-Learn — CPIT110";
    el("headerSub").textContent = selfLearnLanguage === "ar" ? "ملخصات الفصول وأسئلة اختيار من متعدد" : "Chapter summaries followed by interactive MCQs";
  }

  function renderSelfLearnHeader() {
    const backLabel = currentSelfLearnChapter
      ? (selfLearnLanguage === "ar" ? "← جميع فصول التعلم الذاتي" : "← All Self-Learn Chapters")
      : (selfLearnLanguage === "ar" ? "← العودة إلى محاضرات CPIT" : "← Back to CPIT Lectures");
    return `<div class="self-learn-nav"><button class="btn btn-ghost btn-sm" id="selfLearnBackBtn">${backLabel}</button><button class="btn btn-outline btn-sm" id="selfLearnLanguageToggle">${selfLearnLanguage === "ar" ? "English" : "العربية"}</button></div>`;
  }

  function bindSelfLearnHeader() {
    el("selfLearnBackBtn").addEventListener("click", () => currentSelfLearnChapter ? renderSelfLearnHome() : renderDashboard());
    el("selfLearnLanguageToggle").addEventListener("click", () => {
      selfLearnLanguage = selfLearnLanguage === "ar" ? "en" : "ar";
      if (currentSelfLearnChapter) renderSelfLearnChapter(currentSelfLearnChapter, getSelfLearnProgress(currentSelfLearnChapter).currentPage);
      else renderSelfLearnHome();
    });
  }

  function renderSelfLearnHome() {
    if (!SELF_LEARN || currentSubjectId !== "cpit110") return renderDashboard();
    currentSelfLearnChapter = null;
    showSelfLearnElements();
    const ar = selfLearnLanguage === "ar";
    el("selfLearnPanel").innerHTML = `${renderSelfLearnHeader()}
      <div class="self-learn-intro">
        <span class="self-learn-kicker">${ar ? "دليل دراسة CPIT110" : "CPIT110 STUDY GUIDE"}</span>
        <h2>${ar ? "التعلم الذاتي — CPIT110" : "Self-learning — CPIT110"}</h2>
        <p>${esc(studyText(SELF_LEARN.introduction))}</p>
        <p class="self-learn-sequence">${ar ? "يلخص كل قسم مجموعة الشرائح الموضحة. أكمل ملخصات الفصل ثم أجب عن أسئلته." : "Each section summarizes its listed slide range. Complete the chapter summaries, then answer its MCQs."}</p>
      </div>
      <div class="self-learn-chapters">${SELF_LEARN.chapters.map(chapter => `<article class="self-learn-chapter-card">
        <div class="self-learn-card-top"><span class="self-learn-code">${esc(chapter.code)}</span><span>${(SELF_LEARN_SLIDES[chapter.id] || []).length} ${ar ? "شريحة" : "slide pages"}</span></div>
        <h3>${esc(studyText(chapter.title))}</h3><p>${esc(studyText(chapter.subtitle))}</p>
        <div class="self-learn-card-progress">${(() => { const pages = SELF_LEARN_SLIDES[chapter.id] || []; const progress = getSelfLearnProgress(chapter.id); return `${Math.min(progress.completedThrough, pages.length)} / ${pages.length} ${ar ? "صفحة مكتملة" : "pages completed"}`; })()}</div>
        <button class="btn btn-primary btn-sm" data-study-chapter="${chapter.id}">${(() => { const progress = getSelfLearnProgress(chapter.id); return ar ? (progress.completedThrough ? "تابع التعلم ←" : "ابدأ التعلم ←") : (progress.completedThrough ? "Continue learning →" : "Start learning →"); })()}</button>
      </article>`).join("")}</div>`;
    bindSelfLearnHeader();
    el("selfLearnPanel").querySelectorAll("[data-study-chapter]").forEach(button => button.addEventListener("click", () => {
      const chapterId = button.getAttribute("data-study-chapter");
      renderSelfLearnChapter(chapterId, getSelfLearnProgress(chapterId).currentPage);
    }));
    saveNav("self-learn");
  }

  function getSelfLearnTopicRange(topic) {
    const range = String(topic.slides).match(/(\d+)(?:\s*[–-]\s*(\d+))?/);
    return range ? { start: +range[1], end: range[2] ? +range[2] : +range[1] } : null;
  }

  function getSelfLearnTopic(chapter, pageNumber) {
    const matches = chapter.topics.map(topic => {
      const range = getSelfLearnTopicRange(topic);
      return range ? { topic, ...range } : null;
    }).filter(item => item && pageNumber >= item.start && pageNumber <= item.end);
    matches.sort((a, b) => (a.end - a.start) - (b.end - b.start));
    return matches[0] && matches[0].topic;
  }

  function renderSelfLearnSummary(text) {
    return String(text || "").split(/\n\s*\n/).map(paragraph => {
      const content = paragraph.split(/(`[^`]+`)/g).map(part =>
        part.startsWith("`") && part.endsWith("`")
          ? `<code>${esc(part.slice(1, -1))}</code>`
          : esc(part)
      ).join("");
      return content ? `<p>${content}</p>` : "";
    }).join("");
  }

  function renderSelfLearnChapter(chapterId, requestedPage) {
    const chapter = SELF_LEARN && SELF_LEARN.chapters.find(item => item.id === chapterId);
    if (!chapter) return renderSelfLearnHome();
    currentSelfLearnChapter = chapterId;
    showSelfLearnElements();
    const ar = selfLearnLanguage === "ar";
    const slides = SELF_LEARN_SLIDES[chapter.id] || [];
    if (!slides.length) throw new Error(`Missing slide pages for ${chapter.code}.`);
    const progress = getSelfLearnProgress(chapter.id);
    const requestedPageNumber = Math.max(1, Math.min(Number(requestedPage) || progress.currentPage || 1, slides.length));
    const topic = getSelfLearnTopic(chapter, requestedPageNumber);
    if (!topic) throw new Error(`Missing summary coverage for ${chapter.code} slide ${requestedPageNumber}.`);
    const topicIndex = chapter.topics.indexOf(topic);
    const topicRange = getSelfLearnTopicRange(topic);
    const pageNumber = topicRange.start;
    progress.currentPage = pageNumber;
    selfLearnProgress[chapter.id] = progress;
    saveSelfLearnProgress(chapter.id);
    const readyForQuiz = progress.completedThrough >= slides.length;
    const remaining = Math.max(0, slides.length - progress.completedThrough);
    el("selfLearnPanel").innerHTML = `${renderSelfLearnHeader()}
      <div class="self-learn-intro">
        <span class="self-learn-kicker">${esc(chapter.code)} · ${slides.length} ${ar ? "صفحة من الشرائح" : "slide pages"}</span>
        <h2>${esc(studyText(chapter.title))}</h2><p>${esc(studyText(chapter.subtitle))}</p>
        <p class="self-learn-sequence">${ar ? "هذا الملخص يغطي مجموعة الشرائح الموضحة أدناه. يُحفظ تقدمك على هذا الجهاز." : "This summary covers the slide range shown below. Your progress is saved on this device."}</p>
      </div>
      <section class="self-learn-slide">
        <div class="self-learn-slide-top">
          <div><span class="self-learn-kicker">${ar ? `القسم ${topicIndex + 1} من ${chapter.topics.length}` : `SUMMARY SECTION ${topicIndex + 1} OF ${chapter.topics.length}`}</span>
            <h3>${esc(topic ? studyText(topic.title) : (ar ? "محتوى الشريحة" : "Slide content"))}</h3></div>
          <span class="self-learn-code">${Math.min(progress.completedThrough, slides.length)} / ${slides.length} ${ar ? "مكتمل" : "completed"}</span>
        </div>
        <div class="progress-track md self-learn-page-progress"><div class="progress-fill" style="width:${Math.round(progress.completedThrough / slides.length * 100)}%"></div></div>
        <section class="self-learn-summary-block">
          <div class="self-learn-summary-meta">
            <span>${ar ? "ملخص الفصل" : "CHAPTER SUMMARY"}</span>
            <span>${topic ? `${ar ? "يغطي الشرائح" : "Covers slides"} ${esc(topic.slides)}` : `${ar ? "الشريحة" : "Slide"} ${pageNumber}`}</span>
          </div>
          <h4>${esc(topic ? studyText(topic.title) : (ar ? "محتوى الفصل" : "Chapter content"))}</h4>
          <div class="self-learn-summary-copy">${topic ? renderSelfLearnSummary(studyText(topic.body)) : `<p>${esc(studyText(chapter.subtitle))}</p>`}</div>
        </section>
        <div class="self-learn-slide-controls">
          <button class="btn btn-outline" id="selfLearnPrevPage" ${topicIndex <= 0 ? "disabled" : ""}>${ar ? "← الملخص السابق" : "← Previous summary"}</button>
          <span>${ar ? `الشرائح ${topicRange.start}–${topicRange.end}` : `Slides ${topicRange.start}–${topicRange.end}`}</span>
          <button class="btn btn-primary" id="selfLearnNextPage" ${readyForQuiz ? "disabled" : ""}>${topicIndex < chapter.topics.length - 1 ? (ar ? "الملخص التالي →" : "Next summary →") : (ar ? "إكمال الملخص →" : "Finish summaries →")}</button>
        </div>
      </section>
      ${readyForQuiz ? `<section class="self-learn-quiz-choices">
        <div><span class="self-learn-kicker">${ar ? "اكتمل التعلم بالشرائح" : "SLIDE LEARNING COMPLETE"}</span><h3>${ar ? "اختر نمط أسئلة الفصل" : "Choose a chapter MCQ format"}</h3><p>${ar ? "كل خيار يحتوي على 30 سؤالاً على الأقل. اختر النسخة العامة أو أسئلة التطبيق بأسلوب الاختبارات." : "Each option contains at least 30 questions. Choose the general version or the recommended exam-style practice."}</p></div>
        <div class="self-learn-version-grid">${chapter.versions.map(version => `<article class="self-learn-version">
          <h4>${esc(studyText(version.title))}</h4><p>${esc(studyText(version.description))}</p><span class="self-learn-question-count">${version.questionCount} ${ar ? "سؤالاً" : "questions"}</span>
          <button class="btn btn-primary btn-sm" data-selflearn-version="${version.id}">${ar ? "ابدأ الأسئلة ←" : "Start chapter MCQs →"}</button>
        </article>`).join("")}</div>
      </section>` : `<section class="self-learn-quiz-locked"><strong>${ar ? "اختبار الفصل سيظهر بعد إكمال كل صفحات الشرائح." : "Chapter quizzes unlock after all slide pages are completed."}</strong><span>${ar ? `متبقٍ ${remaining} صفحة.` : `${remaining} slide pages remaining.`}</span></section>`}`;
    bindSelfLearnHeader();
    el("selfLearnPrevPage").addEventListener("click", () => {
      if (topicIndex > 0) renderSelfLearnChapter(chapter.id, getSelfLearnTopicRange(chapter.topics[topicIndex - 1]).start);
    });
    el("selfLearnNextPage").addEventListener("click", () => {
      progress.completedThrough = Math.max(progress.completedThrough, topicRange.end);
      const nextTopic = chapter.topics[topicIndex + 1];
      progress.currentPage = nextTopic ? getSelfLearnTopicRange(nextTopic).start : topicRange.start;
      selfLearnProgress[chapter.id] = progress;
      saveSelfLearnProgress(chapter.id);
      renderSelfLearnChapter(chapter.id, progress.currentPage);
    });
    el("selfLearnPanel").querySelectorAll("[data-selflearn-version]").forEach(button => button.addEventListener("click", () => startSelfLearnQuiz(chapter.id, button.getAttribute("data-selflearn-version"))));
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
      el("backToDashBtn").textContent = session.mode === "medbio-module" ? "← Module List" :
        session.mode === "medbio-recommended-lecture" ? "← Choose Lecture" :
        session.mode === "medbio-recommended" || session.mode === "general-mixed" ? "← Practice Choices" : "← All Lectures";
      el("summaryBackBtn").textContent = session.mode === "medbio-module" ? "← Module List" :
        session.mode === "medbio-recommended-lecture" ? "← Choose Lecture" : "← Back to All Lectures";
    }
    renderQ(); window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const getRec = id => session.mode === "lecture" ? (state.answers[id] || null) : (session.sessionAnswers[id] || null);
  function setRec(id, origIdx) {
    const q = QUESTION_MAP[id], r = { selected: origIdx, correct: origIdx === q.answer, timestamp: Date.now() };
    if (session.mode === "lecture") {
      state.answers[id] = r;
      saveState();
    } else {
      session.sessionAnswers[id] = r;
    }
  }

  function getWrongReason(q, origIdx) {
    if (!q || !q.wrongReasons) return "";
    return q.wrongReasons[origIdx] || q.wrongReasons[String(origIdx)] || "";
  }

  function buildExplanationHtml(q, rec, order) {
    const ltr = getLetters();
    const rtl = isRtlSubj();
    const corDisp = order.indexOf(q.answer);
    const selDisp = order.indexOf(rec.selected);
    const corLtr = ltr[corDisp >= 0 ? corDisp : q.answer];
    const selLtr = ltr[selDisp >= 0 ? selDisp : rec.selected];
    const parts = [];

    if (!rec.correct) {
      const specificWrong = getWrongReason(q, rec.selected);
      const wrongTitle = rtl ? `لماذا اختيارك (${selLtr}) غير صحيح:` : `Why your choice (${selLtr}) is incorrect:`;
      const selectedOption = isArabicStudy() && q.options_ar ? q.options_ar[rec.selected] : q.options[rec.selected];
      const wrongText = specificWrong
        ? esc(specificWrong)
        : (rtl
            ? `اخترت «${esc(selectedOption)}»، وهو لا يطابق المطلوب في السؤال مقارنةً بالإجابة الصحيحة (${corLtr}) أدناه.`
            : `You selected "${esc(selectedOption)}" — this does not match what the question asks. Compare it with (${corLtr}) below.`);
      parts.push(`<div class="exp-block exp-block-wrong"><strong>${wrongTitle}</strong><span>${wrongText}</span></div>`);
    }

    const rightTitle = rtl ? `لماذا الإجابة (${corLtr}) هي الصحيحة:` : `Why (${corLtr}) is correct:`;
    const rightText = esc((isArabicStudy() ? q.explanation_ar : q.explanation) || q.options[q.answer]);
    parts.push(`<div class="exp-block exp-block-right"><strong>${rightTitle}</strong><span>${rightText}</span></div>`);

    // If per-option wrongReasons exist, offer an expandable breakdown of every other distractor
    if (q.wrongReasons) {
      const others = order
        .map((origIdx, dispIdx) => ({ origIdx, dispIdx, reason: getWrongReason(q, origIdx) }))
        .filter(item => item.origIdx !== q.answer && (rec.correct || item.origIdx !== rec.selected) && item.reason);
      if (others.length) {
        const sumLabel = rtl ? "لماذا الخيارات الأخرى خاطئة؟" : "Why the other options are incorrect";
        const rows = others.map(item => `<li><strong>${ltr[item.dispIdx]}.</strong> ${esc(item.reason)}</li>`).join("");
        parts.push(`<details class="exp-distractors"><summary>${sumLabel}</summary><ul>${rows}</ul></details>`);
      }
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

    el("optionsList").innerHTML = order.map((origIdx, dispIdx) => {
      const c = ["option-btn"];
      if (rec) {
        if (origIdx === q.answer) c.push("opt-correct");
        else if (origIdx === rec.selected && !rec.correct) c.push("opt-wrong");
        else c.push("opt-dimmed");
      }
      const option = isArabicStudy() && q.options_ar ? q.options_ar[origIdx] : q.options[origIdx];
      return `<button class="${c.join(" ")}" data-o="${origIdx}" ${rec ? "disabled" : ""}><span class="opt-letter">${ltr[dispIdx]}</span><span>${esc(option)}</span></button>`;
    }).join("");
    if (!rec) {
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
      el("summaryBackBtn").textContent = isArabicStudy() ? "العودة إلى ملخص الفصل" : "← Back to Chapter Summary";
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
    rf.classList.toggle("hidden", !session.lectureId || session.mode === "lecture-autodrill");
    rf.onclick = () => resetLec(true);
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
    if (session.selfLearnChapter) return renderSelfLearnChapter(session.selfLearnChapter);
    if (session.studySource) return renderDashboard();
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
    if (session.mode === "medbio-module") renderMedbioModuleChooser();
    else if (session.mode === "medbio-recommended-lecture") renderMedbioLectureChooser();
    else if (session.mode === "medbio-recommended" || session.mode === "general-mixed") renderMedbioChooser();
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
    el("brandBadge").textContent = isArabicStudy() ? "تعلم" : "PY";
    el("headerTitle").textContent = isArabicStudy() ? (session.studySource === "sample" ? "أسئلة CPIT النموذجية" : session.studySource === "mixed" ? "تدريب CPIT المختلط" : "التعلم الذاتي — CPIT110") : (session.studySource ? "CPIT110 Practice" : "Self-Learn — CPIT110");
    el("headerSub").textContent = isArabicStudy() ? "ملخصات الفصول وأسئلة اختيار من متعدد" : "Chapter summaries followed by interactive MCQs";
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
    const a = document.createElement("a"), u = URL.createObjectURL(new Blob([JSON.stringify({ ...state, selfLearnProgress }, null, 2)], { type: "application/json" }));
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
        if (p.selfLearnProgress && typeof p.selfLearnProgress === "object") {
          selfLearnProgress = p.selfLearnProgress;
          localStorage.setItem(SELF_LEARN_PROGRESS_KEY, JSON.stringify(selfLearnProgress));
        }
        saveState(); currentSubjectId ? renderDashboard() : renderLanding();
        fb.textContent = "Restored!"; fb.classList.remove("hidden");
      } catch { alert("Invalid JSON."); }
    };
    r.readAsText(f); e.target.value = "";
  });
  el("wipeAllProgressBtn").addEventListener("click", () => {
    if (!confirm("Erase all saved progress?")) return;
    state = { answers: {}, bookmarks: {}, medbioModules: {} };
    selfLearnProgress = {};
    localStorage.removeItem(SELF_LEARN_PROGRESS_KEY);
    saveState(); currentSubjectId ? renderDashboard() : renderLanding();
    fb.textContent = "Cleared."; fb.classList.remove("hidden");
  });

  el("medbioGeneralAllBtn").addEventListener("click", renderDashboard);
  el("medbioGeneralMixedBtn").addEventListener("click", startGeneralMixedQuiz);
  el("medbioRecommendedModulesBtn").addEventListener("click", renderMedbioModuleChooser);
  el("medbioRecommendedByLectureBtn").addEventListener("click", renderMedbioLectureChooser);

  updateMedbioBankStatus();
  restoreLastPlace();
})();
