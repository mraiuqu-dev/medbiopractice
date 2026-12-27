(function () {
  const lecture = window.MEDBIO_GENERATED.lectures.find(item => item.id === "l27");
  if (!lecture) throw new Error("Hormones & Endocrine System lecture is missing.");

  lecture.questions.push(
    {
      id: "medbio_endocrine_pdf_q1",
      num: 46,
      q: "Which of the following best describes the endocrine system?",
      options: [
        "A system of glands and cells that secrete hormones into the blood.",
        "A system that releases substances through ducts onto body surfaces.",
        "A system that transmits electrical signals exclusively through neurons.",
        "A system responsible only for controlling reproduction."
      ],
      answer: 0,
      explanation: "Endocrine glands and cells release hormones into the circulation to regulate target tissues.",
      wrongReasons: {
        1: "This describes exocrine secretion through ducts; endocrine secretions enter the blood.",
        2: "Electrical signaling by neurons is a feature of the nervous system, not the defining endocrine pathway.",
        3: "The endocrine system regulates many functions, including metabolism, growth, and homeostasis, not reproduction alone."
      },
      sourceType: "doctor"
    },
    {
      id: "medbio_endocrine_pdf_q2",
      num: 47,
      q: "Which of the following is a characteristic of hormones?",
      options: [
        "They act only on the cells that produce them.",
        "They are released exclusively into ducts.",
        "They bind to specific receptors on or in target cells.",
        "They always produce rapid and short-lived responses."
      ],
      answer: 2,
      explanation: "A hormone affects cells that have the matching receptor, which may be on the cell surface or inside the cell.",
      wrongReasons: {
        0: "Hormones can act on distant target cells; they are not restricted to the cells that release them.",
        1: "Ducts carry exocrine products; hormones are secreted into blood or nearby tissue fluid.",
        3: "Hormone responses vary in speed and duration; many are not rapid or short-lived."
      },
      sourceType: "doctor"
    },
    {
      id: "medbio_endocrine_pdf_q3",
      num: 48,
      q: "Which of the following is a major endocrine gland?",
      options: [
        "Salivary gland",
        "Mammary gland",
        "Thyroid gland",
        "Sweat gland"
      ],
      answer: 2,
      explanation: "The thyroid is a major endocrine gland that releases thyroid hormones into the blood.",
      wrongReasons: {
        0: "Salivary glands release saliva through ducts, so they are exocrine glands.",
        1: "Mammary glands release milk through ducts and are classified as exocrine glands.",
        3: "Sweat glands release sweat through ducts to the skin surface; the thyroid releases hormones into blood."
      },
      sourceType: "doctor"
    },
    {
      id: "medbio_endocrine_pdf_q4",
      num: 49,
      q: "Which of the following is a steroid hormone?",
      options: [
        "Insulin",
        "Growth hormone",
        "Prolactin",
        "Cortisol"
      ],
      answer: 3,
      explanation: "Cortisol is a steroid synthesized from cholesterol; insulin, growth hormone, and prolactin are peptide or protein hormones.",
      wrongReasons: {
        0: "Insulin is a peptide hormone made of amino acids, not a cholesterol-derived steroid.",
        1: "Growth hormone is a protein hormone, not a steroid.",
        2: "Prolactin is a protein hormone; cortisol is the steroid in this list."
      },
      sourceType: "doctor"
    },
    {
      id: "medbio_endocrine_pdf_q5",
      num: 50,
      q: "Which of the following is a protein/peptide hormone?",
      options: [
        "Insulin",
        "Estrogen",
        "Progesterone",
        "Cortisol"
      ],
      answer: 0,
      explanation: "Insulin is a peptide hormone; estrogen, progesterone, and cortisol are steroid hormones.",
      wrongReasons: {
        1: "Estrogen is a steroid derived from cholesterol, not a peptide.",
        2: "Progesterone is a steroid hormone, unlike the peptide insulin.",
        3: "Cortisol is a steroid hormone; insulin is the peptide hormone listed."
      },
      sourceType: "doctor"
    },
    {
      id: "medbio_endocrine_pdf_q6",
      num: 51,
      q: "Which type of cell signaling occurs when a chemical messenger acts on the same cell that secreted it?",
      options: [
        "Autocrine",
        "Endocrine",
        "Paracrine",
        "Neuroendocrine"
      ],
      answer: 0,
      explanation: "Autocrine signaling occurs when a cell's messenger binds to receptors on that same cell.",
      wrongReasons: {
        1: "Endocrine signaling carries hormones through the circulation to target cells, often at a distance.",
        2: "Paracrine signaling acts locally on neighboring cells, rather than back on the secreting cell.",
        3: "Neuroendocrine signaling involves neurons releasing hormones to act on target cells; it does not mean the same-cell pattern defined here."
      },
      sourceType: "doctor"
    },
    {
      id: "medbio_endocrine_pdf_q7",
      num: 52,
      q: "Where are the receptors for most water-soluble peptide hormones located?",
      options: [
        "Inside the nucleus only.",
        "On the plasma membrane of target cells.",
        "Inside the mitochondria.",
        "Exclusively on the surface of red blood cells."
      ],
      answer: 1,
      explanation: "Water-soluble peptide hormones generally cannot cross the lipid bilayer, so they bind receptors on target-cell plasma membranes.",
      wrongReasons: {
        0: "Peptide hormones are water-soluble and generally cannot cross the membrane to bind nuclear receptors.",
        2: "Mitochondria are not the usual receptor location for peptide hormones; their receptors are typically on the cell surface.",
        3: "Receptor expression depends on the target cell; peptide-hormone receptors are not exclusive to red blood cells."
      },
      sourceType: "doctor"
    },
    {
      id: "medbio_endocrine_pdf_q8",
      num: 53,
      q: "What is the primary role of negative feedback in regulating hormone secretion?",
      options: [
        "To increase hormone secretion continuously.",
        "To maintain hormone secretion at its maximum level.",
        "To reduce the original stimulus and help maintain homeostasis.",
        "To prevent hormones from binding to their receptors."
      ],
      answer: 2,
      explanation: "Negative feedback opposes the change that triggered hormone release, helping return the regulated variable toward its normal range.",
      wrongReasons: {
        0: "Continuous increase would amplify the stimulus; negative feedback reduces the original stimulus.",
        1: "Maintaining maximum secretion does not counteract a change and is not the purpose of negative feedback.",
        3: "Negative feedback regulates secretion by changing the stimulus; it does not primarily block hormone-receptor binding."
      },
      sourceType: "doctor"
    },
    {
      id: "medbio_endocrine_pdf_q9",
      num: 54,
      q: "When blood glucose concentration rises after a meal, insulin secretion increases; as blood glucose returns toward its normal range, what happens to the stimulus for insulin secretion?",
      options: [
        "It continues to increase regardless of blood glucose concentration.",
        "It decreases as blood glucose returns toward its normal range.",
        "It prevents glucose from entering body cells.",
        "It stimulates further increases in blood glucose."
      ],
      answer: 1,
      explanation: "As insulin lowers elevated blood glucose toward normal, the stimulus driving additional insulin secretion diminishes.",
      wrongReasons: {
        0: "The glucose stimulus does not rise independently; it falls as blood glucose returns toward its normal range.",
        2: "Insulin promotes glucose uptake by responsive tissues; it does not prevent glucose from entering cells.",
        3: "Rising glucose is the original stimulus; insulin's effect helps lower glucose rather than raise it further."
      },
      sourceType: "doctor"
    },
    {
      id: "medbio_endocrine_pdf_q10",
      num: 55,
      q: "If a target cell lacks the specific receptor for a hormone circulating in the blood, why will the cell generally not respond to that hormone?",
      options: [
        "All hormones act on every cell they encounter.",
        "Hormones act only on cells that possess the appropriate receptors.",
        "Hormones must enter the nucleus before binding to any receptor.",
        "The absence of a receptor causes the hormone to stop circulating in the blood."
      ],
      answer: 1,
      explanation: "A target cell responds only if it expresses a receptor that recognizes the hormone.",
      wrongReasons: {
        0: "Hormones do not act on every cell; receptor presence determines which cells can respond.",
        2: "Some hormones bind to surface receptors and others to intracellular receptors; entering the nucleus first is not universal.",
        3: "A target cell's missing receptor prevents that cell's response but does not stop the hormone from circulating in blood."
      },
      sourceType: "doctor"
    }
  );
})();
