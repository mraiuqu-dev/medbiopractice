(function () {
  const lectures = new Map(
    window.MEDBIO_GENERATED.lectures.map(lecture => [lecture.id, lecture])
  );
  const questionsByLecture = {
    l39: [
      {
        q: "Why are beta-lactam antibiotics ineffective against Mycoplasma species?",
        options: [
          "Mycoplasma produces too much beta-lactamase",
          "Mycoplasma lacks a peptidoglycan cell wall",
          "Mycoplasma is a virus",
          "Mycoplasma destroys the 30S ribosome"
        ],
        answer: 1,
        explanation: "Beta-lactams inhibit peptidoglycan cell-wall synthesis. Mycoplasma has no peptidoglycan cell wall, so this drug target is absent.",
        wrongReasons: {
          0: "Beta-lactamase is an enzyme some bacteria use to break down beta-lactam drugs; it is not the reason Mycoplasma is intrinsically unaffected.",
          2: "Mycoplasma is a bacterium, not a virus. It is an unusual bacterium because it lacks a cell wall.",
          3: "Mycoplasma is not defined by destruction of the 30S ribosome; tetracyclines and aminoglycosides act on the 30S subunit."
        }
      },
      {
        q: "If a bacterium changes its outer-membrane porins to become resistant, which mechanism is it using?",
        options: ["Drug inactivation", "Reduced drug entry", "Target alteration", "Metabolic bypass"],
        answer: 1,
        explanation: "Porins are channels that allow substances, including some antibiotics, to cross the outer membrane. Changing or reducing these channels lowers drug entry.",
        wrongReasons: {
          0: "Drug inactivation occurs when bacterial enzymes chemically modify or destroy an antibiotic.",
          2: "Target alteration changes the drug-binding site, such as a ribosomal component or cell-wall enzyme.",
          3: "Metabolic bypass lets bacteria use an alternative pathway or acquire a product that avoids the blocked reaction."
        }
      },
      {
        q: "Macrolides and clindamycin inhibit bacterial protein synthesis by binding to the:",
        options: ["Cell wall", "Cell membrane", "30S ribosome", "50S ribosome"],
        answer: 3,
        explanation: "Macrolides and clindamycin bind the bacterial 50S ribosomal subunit and interfere with protein synthesis.",
        wrongReasons: {
          0: "The cell wall is a target of antibiotics such as beta-lactams and glycopeptides.",
          1: "The cell membrane is disrupted by drugs such as polymyxins.",
          2: "The 30S ribosomal subunit is targeted by tetracyclines and aminoglycosides."
        }
      },
      {
        q: "What is a common severe adverse effect of antibiotic allergy?",
        options: ["Resistance", "Anaphylaxis", "Improved gut flora", "Viral replication"],
        answer: 1,
        explanation: "Anaphylaxis is a potentially life-threatening systemic allergic reaction that can cause airway swelling, breathing difficulty, and circulatory collapse.",
        wrongReasons: {
          0: "Antibiotic resistance is a property of microbes that survive drug exposure; it is not an allergic reaction in the patient.",
          2: "Antibiotics can disrupt normal gut flora; improvement of gut flora is not a severe allergic adverse effect.",
          3: "Viral replication is the multiplication of viruses inside host cells, not an allergic response to antibiotics."
        }
      },
      {
        q: "Which antibiotics target the 30S ribosomal subunit to stop protein synthesis?",
        options: [
          "Macrolides and clindamycin",
          "Tetracyclines and aminoglycosides",
          "Penicillins and cephalosporins",
          "Sulfonamides and trimethoprim"
        ],
        answer: 1,
        explanation: "Tetracyclines and aminoglycosides bind the bacterial 30S ribosomal subunit and disrupt translation.",
        wrongReasons: {
          0: "Macrolides and clindamycin act on the 50S ribosomal subunit.",
          2: "Penicillins and cephalosporins are beta-lactams that inhibit bacterial cell-wall synthesis.",
          3: "Sulfonamides and trimethoprim inhibit steps in bacterial folate metabolism."
        }
      },
      {
        q: "Polymyxins act on bacteria primarily by:",
        options: [
          "Disrupting the cell membrane",
          "Blocking the 30S ribosome",
          "Stopping folate synthesis",
          "Inhibiting nucleic acid synthesis"
        ],
        answer: 0,
        explanation: "Polymyxins bind bacterial membrane components and disrupt membrane integrity, causing leakage of cell contents.",
        wrongReasons: {
          1: "The 30S ribosomal subunit is targeted by tetracyclines and aminoglycosides.",
          2: "Folate synthesis is inhibited by sulfonamides and trimethoprim.",
          3: "Nucleic-acid synthesis is inhibited by drug classes such as fluoroquinolones and rifamycins."
        }
      }
    ],
    l41: [
      {
        q: "Which cells differentiate into plasma cells to make antibodies?",
        options: ["T cells", "B cells", "NK cells", "Neutrophils"],
        answer: 1,
        explanation: "Activated B lymphocytes can differentiate into plasma cells, which secrete antibodies.",
        wrongReasons: {
          0: "T cells coordinate immune responses or kill infected cells; they do not become antibody-secreting plasma cells.",
          2: "Natural killer cells are innate lymphocytes that kill some infected or abnormal cells.",
          3: "Neutrophils are innate phagocytes that rapidly ingest and kill microbes."
        }
      },
      {
        q: "Where do B cells mature?",
        options: ["Thymus", "Bone marrow", "Spleen", "Lymph nodes"],
        answer: 1,
        explanation: "In humans, B lymphocytes mature in the bone marrow, where they develop their antigen receptors.",
        wrongReasons: {
          0: "The thymus is the primary maturation site for T lymphocytes.",
          2: "The spleen filters blood and supports immune responses to blood-borne antigens.",
          3: "Lymph nodes filter lymph and provide sites where lymphocytes encounter antigens."
        }
      },
      {
        q: "Where do T cells mature?",
        options: ["Bone marrow", "Thymus", "Spleen", "Tonsils"],
        answer: 1,
        explanation: "T-cell precursors originate in bone marrow and mature in the thymus, where selection helps establish a functional and self-tolerant T-cell repertoire.",
        wrongReasons: {
          0: "Bone marrow produces T-cell precursors, but their maturation and selection occur in the thymus.",
          2: "The spleen is a secondary lymphoid organ where immune responses to blood-borne antigens can begin.",
          3: "Tonsils are lymphoid tissues that sample material entering through the mouth and nose."
        }
      },
      {
        q: "Which cells act as the bridge by passing information from the innate arm to the adaptive arm?",
        options: ["Neutrophils", "Dendritic cells", "B cells", "NK cells"],
        answer: 1,
        explanation: "Dendritic cells capture antigens in tissues, then present antigen fragments to T cells to initiate adaptive responses.",
        wrongReasons: {
          0: "Neutrophils are rapid innate phagocytes that kill microbes, especially during acute inflammation.",
          2: "B cells recognize specific antigens and can become antibody-secreting plasma cells.",
          3: "Natural killer cells are innate lymphocytes that kill infected or transformed cells."
        }
      },
      {
        q: "Where do all immune cells originate from haematopoietic stem cells?",
        options: ["Thymus", "Spleen", "Bone marrow", "Lymph nodes"],
        answer: 2,
        explanation: "Hematopoietic stem cells in bone marrow generate the blood-cell lineages, including immune cells.",
        wrongReasons: {
          0: "The thymus is where T cells mature; it does not produce all immune cells from hematopoietic stem cells.",
          1: "The spleen filters blood and supports immune responses but is not the main site of hematopoietic stem-cell production.",
          3: "Lymph nodes are sites of lymph filtration and immune-cell activation, not the origin of all immune cells."
        }
      },
      {
        q: "Which is the most common white blood cell in the blood and the first responder to an infection?",
        options: ["Macrophage", "Neutrophil", "B cell", "T cell"],
        answer: 1,
        explanation: "Neutrophils are the most abundant circulating leukocytes and are rapidly recruited to many sites of acute infection.",
        wrongReasons: {
          0: "Macrophages are tissue-resident or recruited phagocytes that engulf microbes and help coordinate inflammation.",
          2: "B cells are adaptive lymphocytes that recognize antigen and can differentiate into antibody-secreting plasma cells.",
          3: "T cells are adaptive lymphocytes involved in cellular immunity and immune regulation."
        }
      },
      {
        q: "What happens when the immune system mistakenly attacks the body's own healthy cells?",
        options: ["Allergy", "Autoimmune disease", "Immunodeficiency", "Vaccination"],
        answer: 1,
        explanation: "Autoimmune disease occurs when immune responses target self-antigens and damage the body's own tissues.",
        wrongReasons: {
          0: "An allergy is an immune response to a normally harmless environmental antigen.",
          2: "Immunodeficiency is inadequate immune function, which increases susceptibility to some infections.",
          3: "Vaccination exposes the immune system to an antigen to establish protective immune memory."
        }
      },
      {
        q: "What is the core task of the immune system?",
        options: [
          "To digest food",
          "To distinguish what belongs to the body from what may threaten it",
          "To pump blood around the body",
          "To produce red blood cells"
        ],
        answer: 1,
        explanation: "Immune defenses recognize and respond to threats while maintaining tolerance to healthy self tissues.",
        wrongReasons: {
          0: "Digestion breaks food into absorbable nutrients and is performed by the digestive system.",
          2: "The heart pumps blood through the circulatory system.",
          3: "Red blood cells develop from hematopoietic precursors in bone marrow; their primary function is oxygen transport."
        }
      }
    ],
    l42: [
      {
        q: "How does a vaccine protect you against future disease?",
        options: [
          "By making your skin thicker",
          "By creating adaptive memory B and T cells safely",
          "By permanently increasing neutrophil numbers",
          "By blocking complement activation"
        ],
        answer: 1,
        explanation: "Vaccination presents antigen in a controlled way that can generate antigen-specific memory B and T cells for a faster response on later exposure.",
        wrongReasons: {
          0: "Skin thickness is not how vaccines provide antigen-specific protection.",
          2: "Neutrophils are short-lived innate cells; vaccination does not protect by permanently increasing their numbers.",
          3: "Complement is part of innate defense; vaccines do not protect by blocking its activation."
        }
      },
      {
        q: "Which feature is a hallmark of adaptive immunity but NOT innate immunity?",
        options: ["Physical barriers", "Phagocytosis", "Immunological memory", "Inflammation"],
        answer: 2,
        explanation: "Adaptive immunity can form antigen-specific memory B and T cells that support a faster, stronger response after re-exposure.",
        wrongReasons: {
          0: "Physical barriers, such as skin and mucosal surfaces, are components of innate defense.",
          1: "Phagocytosis is an innate defense carried out by cells such as neutrophils and macrophages.",
          3: "Inflammation is a rapid innate response to tissue injury or infection."
        }
      }
    ],
    l38: [
      {
        q: "Which type of infection shows zero noticeable symptoms even though the pathogen is actively multiplying?",
        options: [
          "Acute infection",
          "Asymptomatic (subclinical) infection",
          "Systemic infection",
          "Primary infection"
        ],
        answer: 1,
        explanation: "An asymptomatic or subclinical infection involves pathogen activity without noticeable signs or symptoms.",
        wrongReasons: {
          0: "An acute infection has a rapid onset and usually a relatively short course.",
          2: "A systemic infection affects or spreads through multiple body regions or organs.",
          3: "A primary infection is the initial infection in a host, regardless of whether it is symptomatic."
        }
      },
      {
        q: "When a pathogen multiplies inside an insect before being injected via a bite (like Malaria in a mosquito), the insect is a:",
        options: ["Mechanical vector", "Biological vector", "Fomite", "Vehicle"],
        answer: 1,
        explanation: "A biological vector supports development or multiplication of a pathogen before transmitting it to another host.",
        wrongReasons: {
          0: "A mechanical vector passively carries a pathogen without it multiplying or developing in the vector.",
          2: "A fomite is a contaminated inanimate object that can transfer an infectious agent.",
          3: "A vehicle is a nonliving medium, such as food, water, or air, that transmits an infectious agent."
        }
      },
      {
        q: "What is the term for bacteria that are present in the blood?",
        options: ["Bacteremia", "Septicemia", "Zoonosis", "Cystitis"],
        answer: 0,
        explanation: "Bacteremia means bacteria are present in the bloodstream; it may be transient or clinically significant.",
        wrongReasons: {
          1: "Septicemia refers to serious illness associated with infection in the bloodstream and systemic effects.",
          2: "A zoonosis is an infection naturally transmitted between animals and humans.",
          3: "Cystitis is inflammation of the urinary bladder, commonly caused by infection."
        }
      },
      {
        q: "What does the term \"pathogenesis\" literally translate to?",
        options: ["The cure of disease", "The origin of disease", "The spread of bacteria", "The study of viruses"],
        answer: 1,
        explanation: "Pathogenesis describes the origin and development of disease, including the processes by which it arises.",
        wrongReasons: {
          0: "A cure is a treatment outcome that eliminates or resolves a disease.",
          2: "The spread of bacteria describes transmission or dissemination, not the literal meaning of pathogenesis.",
          3: "The study of viruses is virology."
        }
      },
      {
        q: "Which term describes the entry, establishment, and multiplication of a microbe inside or on host tissues?",
        options: ["Infection", "Infectious disease", "Attenuation", "Toxigenesis"],
        answer: 0,
        explanation: "Infection is the entry, establishment, and multiplication of a microorganism in or on a host; it may occur without disease symptoms.",
        wrongReasons: {
          1: "Infectious disease is the tissue damage or dysfunction and clinical manifestations that can result from infection.",
          2: "Attenuation is the weakening of a pathogen's ability to cause disease.",
          3: "Toxigenesis is the production of toxins by a microorganism."
        }
      },
      {
        q: "Which of the following definitions best describes a chronic infection?",
        options: [
          "Rapid onset of severe symptoms",
          "Develops slowly and persists for months, years",
          "Indicates that the microorganism remains inactive in host tissues",
          "Can be associated with a non-microbial cause"
        ],
        answer: 1,
        explanation: "A chronic infection persists over a long period, often because the microorganism continues to replicate in the host.",
        wrongReasons: {
          0: "Rapid onset over a short period describes an acute infection.",
          2: "A latent infection involves a dormant or inactive phase in host tissues, with possible later reactivation.",
          3: "An infection is caused by a microorganism; non-microbial causes are not infections."
        }
      },
      {
        q: "A new infection caused by an opportunistic pathogen after a primary infection weakens host defenses is called a:",
        options: ["Latent infection", "Chronic infection", "Secondary infection", "Subclinical infection"],
        answer: 2,
        explanation: "A secondary infection follows a primary infection and may occur when the first illness or its effects weaken host defenses.",
        wrongReasons: {
          0: "A latent infection has a dormant phase in which the pathogen is inactive or minimally active in the host.",
          1: "A chronic infection persists over a prolonged period.",
          3: "A subclinical infection occurs without noticeable signs or symptoms."
        }
      }
    ],
    l44: [
      {
        q: "Which type of toxin can be chemically treated to make safe toxoid vaccines (like DTaP)?",
        options: ["Endotoxins", "Exotoxins", "Both exotoxins and endotoxins", "Neither"],
        answer: 1,
        explanation: "Certain exotoxins can be inactivated while retaining antigenic properties, producing toxoids used in vaccines such as diphtheria and tetanus.",
        wrongReasons: {
          0: "Endotoxin is lipopolysaccharide associated with the outer membrane of Gram-negative bacteria.",
          2: "Toxoid vaccines are made from selected inactivated exotoxins, not from both toxin categories.",
          3: "Toxoid vaccines demonstrate that some bacterial toxins can be converted into non-toxic antigens."
        }
      }
    ]
  };

  Object.entries(questionsByLecture).forEach(([lectureId, questions]) => {
    const lecture = lectures.get(lectureId);
    if (!lecture) throw new Error(`Missing lecture for doctor questions: ${lectureId}`);
    const firstNum = lecture.questions.reduce((max, question) => Math.max(max, question.num || 0), 0);
    questions.forEach((question, index) => {
      lecture.questions.push({
        ...question,
        id: `medbio_user_doctor_${lectureId}_q${index + 1}`,
        num: firstNum + index + 1,
        sourceType: "doctor"
      });
    });
  });
})();
