const labPictureDocuments = [
  { id: "lab1-images", title: "Lab 1 _ Images.pdf", displayName: "Lab 1 — Images" },
  { id: "lab1-microscopy", title: "Lab 1 _ Microscopy and Staining.pdf", displayName: "Lab 1 — Microscopy & Staining" },
  { id: "lab2-images", title: "Lab 2 _ Images.pdf", displayName: "Lab 2 — Images" },
  { id: "lab2-sterilization", title: "Lab 2 _ Sterlization Lab.pdf", displayName: "Lab 2 — Sterilization" },
  { id: "lab3-chromosome", title: "Lab 3 _ Microscopic Analysis of Chromosome Structure and Karyotyping.pdf", displayName: "Lab 3 — Chromosomes & Karyotyping" },
  { id: "histology", title: "Lab 4-5-9 _ Histology Practical 2026.pdf", displayName: "Labs 4/5/9 — Histology" },
  { id: "lab6-cardiopulmonary", title: "Lab 6 _ Cardiopulmonary lab.pdf", displayName: "Lab 6 — Cardiopulmonary" },
  { id: "lab7-sensation", title: "Lab 7 _ Sensation.pdf", displayName: "Lab 7 — Sensation" },
  { id: "lab8-dna", title: "Lab 8 _ DNA Extraction and Gel electrophoresis.pdf", displayName: "Lab 8 — DNA & Gel Electrophoresis" },
  { id: "lab9-retal", title: "Lab 9.pdf", displayName: "Lab 9 — Culture Media & Tools" },
  { id: "lab10-culture", title: "Lab 10 _ Culture Media and Aseptic Techniques.pdf", displayName: "Lab 10 — Culture Media" },
  { id: "lab10-images", title: "Lab 10 _ Images.pdf", displayName: "Lab 10 — Images" },
  { id: "lab11-immunology", title: "Lab 11 _ immunological practical.pdf", displayName: "Lab 11 — Immunology" },
  { id: "latest-pp-practical", title: "Latest pp.pdf", displayName: "Latest pp — Practical Pictures" },
  { id: "lab-final-pictures", title: "صور اللابات للفاينل.pdf", displayName: "Final Lab Pictures — Supplemental" }
];

const labPictureQuestions = [];
function addLabPictureQuestion(id, document, page, crop, q, options, answer, explanation, extraSource = {}) {
  const image = `data/images/lab-pictures/${id}.jpg`;
  labPictureQuestions.push({
    id: `labpic_${id}`,
    num: labPictureQuestions.length + 1,
    q,
    options,
    answer,
    explanation,
    image,
    imageAlt: "Lab-practical image for identification or interpretation.",
    source: { document, page, crop, ...extraSource }
  });
}

const tissueLabels = {
  simpleSquamous: "Simple squamous epithelium — alveoli of the lungs",
  simpleCuboidal: "Simple cuboidal epithelium — kidney tubules",
  simpleColumnar: "Simple columnar epithelium — small intestine",
  pseudostratified: "Pseudostratified ciliated columnar epithelium — trachea",
  stratifiedKeratinized: "Keratinized stratified squamous epithelium — epidermis",
  stratifiedNonkeratinized: "Nonkeratinized stratified squamous epithelium — esophagus",
  stratifiedCuboidal: "Stratified cuboidal epithelium — sweat-gland ducts",
  stratifiedColumnar: "Stratified columnar epithelium — large ducts or parts of the urethra",
  transitional: "Transitional epithelium — urinary bladder",
  adipose: "Adipose tissue — subcutaneous tissue",
  collagen: "Collagen fibers — tendon",
  elasticFibers: "Elastic fibers — walls of large arteries",
  reticular: "Reticular fibers — lymph nodes or spleen",
  denseRegular: "Dense regular connective tissue — tendon",
  denseIrregular: "Dense irregular connective tissue — dermis",
  hyaline: "Hyaline cartilage — tracheal rings",
  elasticCartilage: "Elastic cartilage — external ear",
  fibrocartilage: "Fibrocartilage — intervertebral discs",
  compactBone: "Compact bone — outer cortex of bone",
  spongyBone: "Spongy bone — trabeculae within bone",
  erythrocyte: "Erythrocyte — circulating blood",
  leukocyte: "Leukocyte — circulating blood",
  platelet: "Platelet — circulating blood",
  reticulocyte: "Reticulocyte — circulating blood",
  skeletalMuscle: "Skeletal muscle — attached to the skeleton",
  cardiacMuscle: "Cardiac muscle — myocardium",
  smoothMuscle: "Smooth muscle — walls of hollow organs",
  neuron: "Neuron — nervous tissue",
  skin: "Skin — epidermis and dermis",
  melanocyte: "Melanocyte — basal layer of the epidermis",
  langerhans: "Langerhans cell — epidermis"
};
const tissueFamilies = {
  epithelium: ["simpleSquamous", "simpleCuboidal", "simpleColumnar", "pseudostratified", "stratifiedKeratinized", "stratifiedNonkeratinized", "stratifiedCuboidal", "stratifiedColumnar", "transitional"],
  connective: ["adipose", "collagen", "elasticFibers", "reticular", "denseRegular", "denseIrregular"],
  cartilageBone: ["hyaline", "elasticCartilage", "fibrocartilage", "compactBone", "spongyBone"],
  blood: ["erythrocyte", "leukocyte", "platelet", "reticulocyte"],
  muscle: ["skeletalMuscle", "cardiacMuscle", "smoothMuscle"],
  skin: ["skin", "melanocyte", "langerhans"],
  neural: ["neuron", "skeletalMuscle", "cardiacMuscle", "smoothMuscle"]
};
const tissueNames = Object.fromEntries(
  Object.entries(tissueLabels).map(([key, label]) => [key, label.split(" — ")[0]])
);
const histologyQuestionTemplates = {
  squamousLocation: {
    q: "The labeled layer consists of very thin, flattened cells with centrally located nuclei. What is the most likely location of such a lining?",
    options: ["Kidney tubules", "Skin surface", "Alveolar walls or endothelium", "Intestinal lining"],
    answer: 2,
    explanation: "The source identifies alveolar walls or endothelium."
  },
  squamousType: {
    q: "The cells labeled in the slide form a single thin layer of flat cells. What type of epithelium is shown?",
    options: ["Simple cuboidal epithelium", "Simple squamous epithelium", "Stratified squamous epithelium", "Simple columnar epithelium"],
    answer: 1,
    explanation: "The source identifies simple squamous epithelium."
  },
  cuboidalDescription: {
    q: "The labeled area represents which type of epithelium?",
    options: [
      "Single layer of flat cells allowing diffusion",
      "Single layer of cube-shaped cells with central nuclei",
      "Single layer of tall, column-shaped cells with basal nuclei",
      "Several layers of flattened cells forming a protective surface"
    ],
    answer: 1,
    explanation: "Simple cuboidal epithelium consists of a single layer of cube-shaped cells."
  },
  cuboidalType: {
    q: "The labeled cells form a single layer of cube-shaped cells with centrally placed nuclei. What type of epithelium is shown?",
    options: ["Simple columnar epithelium", "Stratified squamous epithelium", "Simple cuboidal epithelium", "Transitional epithelium"],
    answer: 2,
    explanation: "The source identifies simple cuboidal epithelium."
  },
  columnarSmallIntestine: {
    q: "The labeled cells line the inner surface of the small intestine. What type of epithelium is shown?",
    options: ["Stratified squamous epithelium", "Simple cuboidal epithelium", "Simple columnar epithelium", "Pseudostratified columnar epithelium"],
    answer: 2,
    explanation: "The source identifies simple columnar epithelium lining the small intestine."
  },
  columnarDescription: {
    q: "The labeled tissue consists of tall cells arranged in a single layer along the basement membrane. Which of the following best identifies this epithelium?",
    options: [
      "Cells are flat and thin, allowing diffusion",
      "Cells are cube-shaped with central nuclei",
      "Cells are tall and column-shaped with basal nuclei",
      "Several layers of flattened cells are present"
    ],
    answer: 2,
    explanation: "Simple columnar cells are tall and column-shaped, with basal nuclei."
  },
  pseudostratifiedDescription: {
    q: "The labeled epithelium can be identified as:",
    options: [
      "Single layer of keratinized cells",
      "Single layer of columnar cells with nuclei at varying heights and often cilia on the surface",
      "Single layer of squamous cells lining the alveoli",
      "Multiple layers of cuboidal cells forming ducts"
    ],
    answer: 1,
    explanation: "The source identifies pseudostratified columnar ciliated epithelium."
  },
  transitionalDescription: {
    q: "The labeled area represents which type of epithelium?",
    options: [
      "Several layers of flat cells allowing diffusion",
      "Multiple layers of cells that change shape depending on organ distension",
      "Single layer of cube-shaped cells with central nuclei",
      "Single layer of tall cells with nuclei near the base"
    ],
    answer: 1,
    explanation: "Transitional epithelial cells change shape as the organ distends."
  },
  adiposeDescription: {
    q: "The labeled tissue is most likely:",
    options: [
      "Large cells with a single lipid droplet, pushing the nucleus to the periphery",
      "Thin, branching fibers forming a supportive mesh",
      "Multi-layered cells lining ducts",
      "Flat cells forming a diffusion surface"
    ],
    answer: 0,
    explanation: "The source identifies adipose tissue."
  },
  fiberFunction: {
    q: "The main function of the labeled fibers is:",
    options: [
      "Providing strength and resistance to stretching",
      "Forming a supportive mesh for cells in soft tissues",
      "Allowing elasticity and recoil in tissues",
      "Transporting nutrients"
    ],
    answerForKey: { collagen: 0, reticular: 1, elasticFibers: 2 },
    explanationForKey: {
      collagen: "Collagen fibers provide strength and resistance to stretching.",
      reticular: "Reticular fibers form a supportive mesh for cells in soft tissues.",
      elasticFibers: "Elastic fibers allow elasticity and recoil in tissues."
    }
  },
  hyalineLocation: {
    q: "The tissue is commonly found in which location?",
    options: ["Tracheal rings, articular surfaces, and nose", "Intervertebral discs", "External ear and epiglottis", "Diaphysis of long bones"],
    answer: 0,
    explanation: "The source identifies hyaline cartilage at tracheal rings, articular surfaces, and the nose."
  },
  hyalineChondrocyte: {
    q: "Identify the marked cell.",
    options: ["Chondrocyte in hyaline cartilage", "Chondrocyte in elastic cartilage", "Chondrocyte in fibrocartilage", "Osteocyte in bone"],
    answer: 0,
    explanation: "The source identifies a chondrocyte in hyaline cartilage."
  },
  elasticPerichondrium: {
    q: "Identify the labeled structure.",
    options: ["Perichondrium of elastic cartilage", "Chondrocyte in elastic cartilage", "Perichondrium of hyaline cartilage", "Periosteum of bone"],
    answer: 0,
    explanation: "The source identifies the perichondrium of elastic cartilage."
  },
  elasticChondrocyte: {
    q: "Identify the marked cell.",
    options: ["Chondrocyte in hyaline cartilage", "Chondrocyte in elastic cartilage", "Chondrocyte in fibrocartilage", "Osteocyte in bone"],
    answer: 1,
    explanation: "The source identifies a chondrocyte in elastic cartilage."
  },
  leukocyte: {
    q: "Identify the marked cells.",
    options: ["White blood cells", "Red blood cells", "Platelets", "Epithelial cells"],
    answer: 0,
    explanation: "The source identifies the marked cells as white blood cells."
  },
  erythrocyte: {
    q: "Identify the marked cells.",
    options: ["White blood cells", "Red blood cells", "Platelets", "Epithelial cells"],
    answer: 1,
    explanation: "The source identifies the marked cells as RBCs."
  },
  muscleFeatures: {
    q: "Identify the tissue. Which description matches its site, nuclei, and special features?",
    options: [
      "Skeletal muscle: attached to bones by tendons; multiple peripheral nuclei; long, cylindrical, unbranched, striated fibers",
      "Cardiac muscle: found only in the heart; single central nuclei; branched, striated fibers with intercalated discs",
      "Smooth muscle: walls of the GIT and blood vessels; central nuclei; spindle-shaped, non-striated fibers",
      "Connective tissue: attached to bones by tendons; multiple peripheral nuclei; striated fibers"
    ],
    answerForKey: { skeletalMuscle: 0, cardiacMuscle: 1, smoothMuscle: 2 },
    explanationForKey: {
      skeletalMuscle: "The source describes skeletal muscle as attached to bones by tendons, with multiple peripheral nuclei and long, cylindrical, unbranched, striated fibers.",
      cardiacMuscle: "The source describes cardiac muscle as found only in the heart, with single central nuclei, branching, striations, and intercalated discs.",
      smoothMuscle: "The source describes smooth muscle in organ walls, with central nuclei and spindle-shaped, non-striated fibers."
    }
  },
  neuron: {
    q: "Cell? Types? Histological features?",
    options: [
      "Neuron; motor and sensory types; dendrites, a cell body, and an axon",
      "Chondrocyte; hyaline, elastic, and fibrocartilage types; located in lacunae",
      "Erythrocyte; mature and immature types; biconcave and anucleate",
      "Epithelial cell; simple and stratified types; arranged in sheets"
    ],
    answer: 0,
    explanation: "The source identifies a neuron and describes dendrites, a cell body, and an axon."
  },
  skin: {
    q: "Identify this organ. What are its different layers and the tissue type in each layer?",
    options: [
      "Skin: epidermis is keratinized stratified squamous epithelium; dermis is dense irregular connective tissue; hypodermis is loose connective tissue",
      "Skin: epidermis is simple cuboidal epithelium; dermis is dense regular connective tissue; hypodermis is cartilage",
      "Trachea: epithelium is simple squamous; middle layer is dense regular connective tissue; outer layer is bone",
      "Urinary bladder: epidermis is transitional epithelium; dermis is smooth muscle; hypodermis is cartilage"
    ],
    answer: 0,
    explanation: "The source identifies the epidermis and dermis; the hypodermis lies beneath the skin and is technically not part of it."
  },
  melanocyte: {
    q: "Identify this tissue. It contains cells that produce the main pigment responsible for skin color. These cells are called:",
    options: ["Keratinocytes", "Melanocytes", "Macrophages", "Dendritic cells"],
    answer: 1,
    explanation: "The source identifies melanocytes as the pigment-producing cells."
  },
  langerhans: {
    q: "Identify this tissue. It has antigen-presenting immune cells. These cells are called:",
    options: ["Keratinocytes", "Melanocytes", "Macrophages", "Dendritic cells"],
    answer: 3,
    explanation: "The source identifies epidermal dendritic cells (Langerhans cells)."
  }
};
const histologyQuestionTemplateById = {
  "histo-simple-squamous-1": "squamousLocation",
  "histo-simple-squamous-2": "squamousType",
  "histo-simple-squamous-3": "squamousType",
  "histo-simple-cuboidal-1": "cuboidalDescription",
  "histo-simple-cuboidal-2": "cuboidalType",
  "histo-simple-cuboidal-3": "cuboidalType",
  "histo-simple-columnar-1": "columnarSmallIntestine",
  "histo-simple-columnar-2": "columnarDescription",
  "histo-simple-columnar-3": "columnarSmallIntestine",
  "histo-pseudostratified-3": "pseudostratifiedDescription",
  "histo-pseudostratified-1": "pseudostratifiedDescription",
  "histo-pseudostratified-2": "pseudostratifiedDescription",
  "histo-transitional-1": "transitionalDescription",
  "histo-adipose-1": "adiposeDescription",
  "histo-adipose-2": "adiposeDescription",
  "histo-adipose-3": "adiposeDescription",
  "histo-collagen-function": "fiberFunction",
  "histo-hyaline-cartilage": "hyalineLocation",
  "histo-chondrocyte-hyaline": "hyalineChondrocyte",
  "histo-perichondrium-elastic": "elasticPerichondrium",
  "histo-chondrocyte-elastic": "elasticChondrocyte",
  "histo-blood-leukocyte": "leukocyte",
  "histo-blood-erythrocyte": "erythrocyte",
  "histo-skeletal-muscle": "muscleFeatures",
  "histo-cardiac-muscle": "muscleFeatures",
  "histo-smooth-muscle": "muscleFeatures",
  "histo-neuron": "neuron",
  "histo-skin": "skin",
  "histo-melanocyte": "melanocyte",
  "histo-langerhans": "langerhans"
};
let histologyIndex = 0;
function addHistology(id, page, family, answerKey, crop = [0.58, 0.28, 0.39, 0.45]) {
  const template = histologyQuestionTemplates[histologyQuestionTemplateById[id]];
  if (template) {
    const answer = template.answerForKey?.[answerKey] ?? template.answer;
    const explanation = template.explanationForKey?.[answerKey] ?? template.explanation;
    addLabPictureQuestion(id, "histology", page, crop, template.q, template.options, answer, explanation);
    histologyIndex++;
    return;
  }
  const familyKeys = tissueFamilies[family];
  const distractorKeys = familyKeys.filter(key => key !== answerKey);
  while (distractorKeys.length < 3) distractorKeys.push(...Object.keys(tissueLabels).filter(key => key !== answerKey && !distractorKeys.includes(key)));
  const distractors = [0, 1, 2].map(offset => tissueNames[distractorKeys[(histologyIndex + offset) % distractorKeys.length]]);
  const answer = histologyIndex % 4;
  const options = distractors.slice();
  options.splice(answer, 0, tissueNames[answerKey]);
  const stems = {
    epithelium: "Which type of epithelium is shown?",
    connective: "Which connective tissue or fibers are shown?",
    cartilageBone: "Which cartilage or bone tissue is shown?",
    blood: "Identify the marked blood cell.",
    muscle: "Identify the muscle tissue shown.",
    neural: "Which cell is shown?",
    skin: "Which skin tissue or cell is shown?"
  };
  addLabPictureQuestion(
    id, "histology", page, crop,
    stems[family], options, answer, tissueNames[answerKey]
  );
  histologyIndex++;
}

addLabPictureQuestion("lab1-image-cocci", "lab1-images", 1, [0.16, 0.25, 0.68, 0.47],
  "Which bacterial arrangement is shown in this microscope field?",
  ["Cocci arranged in clusters", "Cocci arranged in chains", "Bacilli arranged in chains", "Spiral-shaped bacteria"], 0,
  "Cocci arranged in clusters.");
addLabPictureQuestion("lab1-image-bacilli", "lab1-images", 2, [0.17, 0.25, 0.68, 0.47],
  "Which bacterial shape predominates in this microscope field?",
  ["Bacilli", "Cocci", "Vibrios", "Spirochetes"], 0, "Bacilli are rod-shaped.");
addLabPictureQuestion("lab1-virus-influenza", "lab1-microscopy", 1, [0.582, 0.782, 0.099, 0.058],
  "Identify the virus shown in this electron-microscope image.",
  ["Influenza virus", "Human papillomavirus (HPV)", "Human immunodeficiency virus (HIV)", "Adenovirus"], 0, "Influenza virus.",
  { imageSource: { file: "Lab Microscopy and Staining Retal Osama Med27.pdf", page: 1, crop: [0.582, 0.782, 0.099, 0.058] } });
addLabPictureQuestion("lab1-virus-hpv", "lab1-microscopy", 1, [0.708, 0.765, 0.086, 0.061],
  "Identify the virus shown in this electron-microscope image.",
  ["Influenza virus", "Human papillomavirus (HPV)", "Human immunodeficiency virus (HIV)", "Adenovirus"], 1, "Human papillomavirus (HPV).",
  { imageSource: { file: "Lab Microscopy and Staining Retal Osama Med27.pdf", page: 1, crop: [0.708, 0.765, 0.086, 0.061] } });
addLabPictureQuestion("lab1-virus-hiv", "lab1-microscopy", 1, [0.828, 0.763, 0.121, 0.057],
  "Identify the virus shown in this electron-microscope image.",
  ["Influenza virus", "Human papillomavirus (HPV)", "Human immunodeficiency virus (HIV)", "Adenovirus"], 2, "Human immunodeficiency virus (HIV).",
  { imageSource: { file: "Lab Microscopy and Staining Retal Osama Med27.pdf", page: 1, crop: [0.828, 0.763, 0.121, 0.057] } });

addLabPictureQuestion("microscope-brightfield", "lab1-microscopy", 5, [0.06, 0.35, 0.23, 0.35],
  "Which microscope view is shown?",
  ["Bright-field microscopy", "Dark-field microscopy", "Fluorescence microscopy", "Electron microscopy"], 0, "Bright-field microscopy.");
addLabPictureQuestion("microscope-darkfield", "lab1-microscopy", 5, [0.28, 0.35, 0.22, 0.35],
  "Which microscope view is shown?",
  ["Dark-field microscopy", "Bright-field microscopy", "Fluorescence microscopy", "Electron microscopy"], 0, "Dark-field microscopy.");
addLabPictureQuestion("microscope-fluorescence", "lab1-microscopy", 5, [0.52, 0.35, 0.22, 0.35],
  "Which microscope view is shown?",
  ["Fluorescence microscopy", "Bright-field microscopy", "Dark-field microscopy", "Phase-contrast microscopy"], 0, "Fluorescence microscopy.");
addLabPictureQuestion("microscope-electron", "lab1-microscopy", 5, [0.75, 0.35, 0.20, 0.35],
  "Which microscope view is shown?",
  ["Electron microscopy", "Bright-field microscopy", "Dark-field microscopy", "Fluorescence microscopy"], 0, "Electron microscopy.");
addLabPictureQuestion("microscopy-stain-gram", "lab1-microscopy", 10, [0.59, 0.25, 0.36, 0.5],
  "Which staining method is represented by the purple and pink bacterial field?",
  ["Gram stain", "Acid-fast stain", "Endospore stain", "Capsule stain"], 0, "Gram stain.");
addLabPictureQuestion("microscopy-stain-spore", "lab1-microscopy", 14, [0.58, 0.24, 0.38, 0.5],
  "Which staining method is represented by the stained bacterial rods?",
  ["Endospore stain", "Gram stain", "Acid-fast stain", "Capsule stain"], 0, "Endospore (spore) stain.");
addLabPictureQuestion("microscopy-stain-acidfast", "lab1-microscopy", 15, [0.59, 0.25, 0.37, 0.5],
  "Which staining method is represented by this field?",
  ["Acid-fast stain", "Gram stain", "Endospore stain", "Capsule stain"], 0, "Acid-fast stain.");
addLabPictureQuestion("microscopy-stain-capsule", "lab1-microscopy", 16, [0.55, 0.23, 0.41, 0.53],
  "Which staining method is represented by the halo-like outlines around the cells?",
  ["Capsule stain", "Gram stain", "Acid-fast stain", "Endospore stain"], 0, "Capsule stain.");

addLabPictureQuestion("lab2-autoclave-model", "lab2-images", 2, [0.28, 0.18, 0.48, 0.63],
  "Identify the sterilization device shown.",
  ["Autoclave", "Hot-air oven", "Incubator", "Water bath"], 0, "Autoclave (steam under pressure).");
addLabPictureQuestion("lab2-hotair-oven", "lab2-images", 4, [0.18, 0.17, 0.34, 0.62],
  "Identify the dry-heat sterilization device shown.",
  ["Hot-air oven", "Autoclave", "Incinerator", "Laminar-flow cabinet"], 0, "Hot-air oven.");
addLabPictureQuestion("lab2-uv-cabinet", "lab2-images", 5, [0.1875, 0.1042, 0.6625, 0.3458],
  "Identify the enclosed device used for ultraviolet decontamination.",
  ["UV sterilizing cabinet", "Hot-air oven", "Autoclave", "Incubator"], 0, "UV sterilizing cabinet.");
addLabPictureQuestion("lab2-waterbath", "lab2-images", 6, [0.2469, 0.475, 0.4594, 0.3083],
  "Identify the bench-top device shown.",
  ["Water bath", "Centrifuge", "Autoclave", "Hot plate"], 0, "Water bath.");
addLabPictureQuestion("lab2-loop", "lab2-images", 8, [0.5594, 0.3167, 0.2281, 0.2125],
  "Identify the inoculation instrument shown.",
  ["Inoculating loop", "Forceps", "Spreader", "Pipette"], 0, "Inoculating loop.");
addLabPictureQuestion("lab2-bunsen", "lab2-images", 9, [0.46, 0.2, 0.44, 0.56],
  "Identify the flame-producing laboratory device shown.",
  ["Bunsen burner", "Hot-air oven", "Incinerator", "Spirit lamp"], 0, "Bunsen burner.");
addLabPictureQuestion("lab2-filter", "lab2-images", 11, [0.2, 0.18, 0.6, 0.6],
  "Identify the apparatus used for vacuum membrane filtration.",
  ["Membrane filtration apparatus", "Centrifuge", "Autoclave", "Water bath"], 0, "Membrane filtration apparatus.");

addLabPictureQuestion("sterilization-incinerator", "lab2-sterilization", 8, [0.08, 0.16, 0.82, 0.68],
  "Identify the waste-treatment equipment shown.",
  ["Incinerator", "Hot-air oven", "Autoclave", "UV cabinet"], 0, "Incinerator.", { mediaFile: "image12.png" });
addLabPictureQuestion("sterilization-autoclave", "lab2-sterilization", 10, [0.08, 0.12, 0.82, 0.76],
  "Identify the steam-under-pressure sterilizer shown.",
  ["Autoclave", "Hot-air oven", "Incinerator", "Incubator"], 0, "Autoclave.", { mediaFile: "image16.png" });
addLabPictureQuestion("sterilization-uv", "lab2-sterilization", 13, [0.12, 0.08, 0.76, 0.82],
  "Identify the ultraviolet sterilization unit shown.",
  ["UV sterilizer", "Hot-air oven", "Autoclave", "Filtration unit"], 0, "Ultraviolet sterilization unit.", { mediaFile: "image27.png" });
addLabPictureQuestion("sterilization-hepa", "lab2-sterilization", 16, [0.06, 0.12, 0.85, 0.76],
  "Identify the air-cleaning component shown.",
  ["HEPA filter", "Membrane filter", "Cotton plug", "Chemical indicator"], 0, "HEPA filter.", { mediaFile: "image32.png" });
addLabPictureQuestion("sterilization-filtration-unit", "lab2-sterilization", 12, [0.07, 0.1, 0.84, 0.78],
  "Identify the device used to filter a liquid sample.",
  ["Vacuum filtration apparatus", "Autoclave", "Incinerator", "Water bath"], 0, "Vacuum filtration apparatus.", { mediaFile: "image21.png" });
addLabPictureQuestion("sterilization-uv-room", "lab2-sterilization", 17, [0.04, 0.12, 0.88, 0.72],
  "Which sterilization method is illustrated by the ceiling-mounted lamps?",
  ["Ultraviolet radiation", "Dry heat", "Steam under pressure", "Membrane filtration"], 0, "Ultraviolet radiation.", { mediaFile: "image35.jpeg" });

addLabPictureQuestion("chromosome-metacentric", "lab3-chromosome", 7, [0.132, 0.368, 0.136, 0.558],
  "Classify the chromosome shown by centromere position.",
  ["Metacentric", "Submetacentric", "Acrocentric", "Telocentric"], 0, "Metacentric chromosome.");
addLabPictureQuestion("chromosome-submetacentric", "lab3-chromosome", 7, [0.366, 0.517, 0.13, 0.404],
  "Classify the chromosome shown by centromere position.",
  ["Submetacentric", "Metacentric", "Acrocentric", "Telocentric"], 0, "Submetacentric chromosome.");
addLabPictureQuestion("chromosome-acrocentric", "lab3-chromosome", 7, [0.625, 0.433, 0.144, 0.225],
  "Classify the chromosome shown by centromere position.",
  ["Acrocentric", "Metacentric", "Submetacentric", "Telocentric"], 0, "Acrocentric chromosome.");
addLabPictureQuestion("chromosome-karyotype-female", "lab3-chromosome", 14, [0.055, 0.30, 0.75, 0.585],
  "Which sex-chromosome complement is shown in this normal human karyotype?",
  ["46, XX", "46, XY", "45, X", "47, XXY"], 0, "46, XX.");
addLabPictureQuestion("chromosome-karyotype-male", "lab3-chromosome", 15, [0.055, 0.30, 0.75, 0.585],
  "Which sex-chromosome complement is shown in this normal human karyotype?",
  ["46, XY", "46, XX", "45, X", "47, XXY"], 0, "46, XY.");
addLabPictureQuestion("chromosome-metaphase", "lab3-chromosome", 16, [0.48, 0.3, 0.42, 0.48],
  "At which stage are these condensed chromosomes being examined?",
  ["Metaphase", "Interphase", "Anaphase", "Telophase"], 0, "Metaphase chromosomes.");

const histologyItems = [
  ["histo-simple-squamous-1", 2, "epithelium", "simpleSquamous"],
  ["histo-simple-squamous-2", 4, "epithelium", "simpleSquamous"],
  ["histo-simple-squamous-3", 6, "epithelium", "simpleSquamous"],
  ["histo-simple-cuboidal-1", 8, "epithelium", "simpleCuboidal"],
  ["histo-simple-cuboidal-2", 10, "epithelium", "simpleCuboidal"],
  ["histo-simple-cuboidal-3", 12, "epithelium", "simpleCuboidal"],
  ["histo-simple-columnar-1", 14, "epithelium", "simpleColumnar"],
  ["histo-simple-columnar-2", 16, "epithelium", "simpleColumnar"],
  ["histo-simple-columnar-3", 18, "epithelium", "simpleColumnar"],
  ["histo-pseudostratified-3", 20, "epithelium", "pseudostratified"],
  ["histo-pseudostratified-1", 22, "epithelium", "pseudostratified"],
  ["histo-pseudostratified-2", 24, "epithelium", "pseudostratified"],
  ["histo-stratified-keratinized-1", 26, "epithelium", "stratifiedKeratinized"],
  ["histo-stratified-keratinized-2", 28, "epithelium", "stratifiedKeratinized"],
  ["histo-stratified-keratinized-3", 30, "epithelium", "stratifiedKeratinized"],
  ["histo-stratified-nonkeratinized-1", 32, "epithelium", "stratifiedNonkeratinized"],
  ["histo-stratified-nonkeratinized-2", 34, "epithelium", "stratifiedNonkeratinized"],
  ["histo-stratified-nonkeratinized-3", 36, "epithelium", "stratifiedNonkeratinized"],
  ["histo-stratified-cuboidal-1", 38, "epithelium", "stratifiedCuboidal"],
  ["histo-stratified-cuboidal-2", 40, "epithelium", "stratifiedCuboidal"],
  ["histo-stratified-cuboidal-3", 41, "epithelium", "stratifiedCuboidal"],
  ["histo-stratified-columnar-1", 42, "epithelium", "stratifiedColumnar"],
  ["histo-stratified-columnar-2", 43, "epithelium", "stratifiedColumnar", [0.59, 0.585, 0.28, 0.38]],
  ["histo-transitional-1", 48, "epithelium", "transitional"],
  ["histo-adipose-1", 50, "connective", "adipose"],
  ["histo-adipose-2", 52, "connective", "adipose"],
  ["histo-adipose-3", 53, "connective", "adipose"],
  ["histo-collagen-function", 54, "connective", "collagen"],
  ["histo-collagen-fibers-1", 56, "connective", "collagen"],
  ["histo-collagen-fibers-2", 57, "connective", "collagen"],
  ["histo-elastic-fibers-1", 58, "connective", "elasticFibers"],
  ["histo-elastic-fibers-2", 60, "connective", "elasticFibers"],
  ["histo-reticular-fibers-1", 61, "connective", "reticular"],
  ["histo-reticular-fibers-2", 62, "connective", "reticular"],
  ["histo-reticular-fibers-3", 63, "connective", "reticular"],
  ["histo-dense-regular", 64, "connective", "denseRegular"],
  ["histo-dense-irregular", 65, "connective", "denseIrregular"],
  ["histo-hyaline-cartilage", 67, "cartilageBone", "hyaline"],
  ["histo-chondrocyte-hyaline", 70, "cartilageBone", "hyaline"],
  ["histo-perichondrium-elastic", 71, "cartilageBone", "elasticCartilage"],
  ["histo-chondrocyte-elastic", 72, "cartilageBone", "elasticCartilage"],
  ["histo-fibrocartilage", 73, "cartilageBone", "fibrocartilage"],
  ["histo-compact-bone", 74, "cartilageBone", "compactBone"],
  ["histo-spongy-bone", 75, "cartilageBone", "spongyBone"],
  ["histo-blood-leukocyte", 77, "blood", "leukocyte"],
  ["histo-blood-erythrocyte", 79, "blood", "erythrocyte"],
  ["histo-skeletal-muscle", 82, "muscle", "skeletalMuscle"],
  ["histo-cardiac-muscle", 84, "muscle", "cardiacMuscle"],
  ["histo-smooth-muscle", 86, "muscle", "smoothMuscle"],
  ["histo-neuron", 89, "neural", "neuron"],
  ["histo-skin", 92, "skin", "skin"],
  ["histo-melanocyte", 94, "skin", "melanocyte"],
  ["histo-langerhans", 96, "skin", "langerhans"]
];
histologyItems.forEach(([id, page, family, key, crop]) => addHistology(id, page, family, key, crop));

addLabPictureQuestion("cardio-stethoscope", "lab6-cardiopulmonary", 2, [0.18, 0.2, 0.48, 0.6],
  "Identify the instrument shown.",
  ["Stethoscope", "Sphygmomanometer", "Otoscope", "Peak-flow meter"], 0, "Stethoscope.");
addLabPictureQuestion("cardio-aortic-area", "lab6-cardiopulmonary", 6, [0.28, 0.2, 0.38, 0.63],
  "Which valve auscultation site is located at the upper right sternal border?",
  ["Aortic area", "Pulmonic area", "Tricuspid area", "Mitral area"], 0, "Aortic area, at the right second intercostal space.");
addLabPictureQuestion("cardio-pulmonic-area", "lab6-cardiopulmonary", 6, [0.28, 0.2, 0.38, 0.63],
  "Which valve auscultation site is located at the upper left sternal border?",
  ["Pulmonic area", "Aortic area", "Tricuspid area", "Mitral area"], 0, "Pulmonic area, at the left second intercostal space.");
addLabPictureQuestion("cardio-mitral-area", "lab6-cardiopulmonary", 6, [0.28, 0.2, 0.38, 0.63],
  "Which valve auscultation site is located at the cardiac apex?",
  ["Mitral area", "Aortic area", "Pulmonic area", "Tricuspid area"], 0, "Mitral area.");
addLabPictureQuestion("cardio-tricuspid-area", "lab6-cardiopulmonary", 6, [0.28, 0.2, 0.38, 0.63],
  "Which valve auscultation site is located at the lower left sternal border?",
  ["Tricuspid area", "Aortic area", "Pulmonic area", "Mitral area"], 0, "Tricuspid area.");
addLabPictureQuestion("cardio-rib-landmark", "lab6-cardiopulmonary", 14, [0.31, 0.2, 0.42, 0.62],
  "Identify the anatomical landmark used to locate the second intercostal space.",
  ["Sternal angle", "Xiphoid process", "Clavicle", "Costal margin"], 0, "Sternal angle (angle of Louis).");

addLabPictureQuestion("sensation-cotton", "lab7-sensation", 7, [0.68, 0.24, 0.28, 0.56],
  "Which item is used to test light touch?",
  ["Cotton wisp", "Tuning fork", "Two-point discriminator", "Warm test tube"], 0, "Cotton wisp.");
addLabPictureQuestion("sensation-sharp-dull", "lab7-sensation", 9, [0.68, 0.24, 0.28, 0.56],
  "Which test is being performed with the pointed stimulus?",
  ["Sharp-versus-dull discrimination", "Vibration sense", "Temperature discrimination", "Two-point discrimination"], 0, "Sharp-versus-dull discrimination.");
addLabPictureQuestion("sensation-temperature", "lab7-sensation", 10, [0.68, 0.24, 0.28, 0.56],
  "Which sensory modality is tested by the paired warm and cool tubes?",
  ["Temperature sensation", "Vibration sense", "Light touch", "Joint position sense"], 0, "Temperature sensation.");
addLabPictureQuestion("sensation-tuning-fork", "lab7-sensation", 11, [0.69, 0.24, 0.27, 0.56],
  "Identify the instrument used to test vibration sensation.",
  ["Tuning fork", "Cotton wisp", "Two-point discriminator", "Reflex hammer"], 0, "Tuning fork.");
addLabPictureQuestion("sensation-two-point", "lab7-sensation", 15, [0.67, 0.23, 0.3, 0.58],
  "Identify the instrument used for two-point discrimination.",
  ["Two-point discriminator (calipers)", "Tuning fork", "Cotton wisp", "Reflex hammer"], 0, "Two-point discriminator (calipers).");
addLabPictureQuestion("sensation-stereognosis", "lab7-sensation", 16, [0.67, 0.22, 0.3, 0.6],
  "Which sensory test is demonstrated by identifying an object by touch?",
  ["Stereognosis", "Vibration sense", "Temperature sensation", "Sharp-dull discrimination"], 0, "Stereognosis.");

addLabPictureQuestion("dna-micropipette", "latest-pp-practical", 57, [0.3438, 0.5451, 0.3375, 0.2557],
  "Identify the instrument used to transfer microliter volumes.",
  ["Micropipette", "Serological pipette", "Centrifuge", "Vortex mixer"], 0, "Micropipette.",
  { documents: ["lab8-dna"] });
addLabPictureQuestion("dna-tube-rack", "lab8-dna", 9, [0.28, 0.25, 0.42, 0.33],
  "Identify the holder used to organize small laboratory tubes.",
  ["Tube rack", "Microcentrifuge", "Vortex mixer", "Gel tray"], 0, "Tube rack.");
addLabPictureQuestion("dna-microcentrifuge-tubes", "lab8-dna", 9, [0.74, 0.22, 0.19, 0.41],
  "Identify the small capped tubes shown.",
  ["Microcentrifuge tubes", "Culture tubes", "Cuvettes", "Serological pipettes"], 0, "Microcentrifuge tubes.");
addLabPictureQuestion("dna-vortex", "lab8-dna", 10, [0.107, 0.2606, 0.3455, 0.303],
  "Identify the device used to mix small sample tubes rapidly.",
  ["Vortex mixer", "Centrifuge", "Thermal cycler", "Spectrophotometer"], 0, "Vortex mixer.");
addLabPictureQuestion("dna-centrifuge", "lab8-dna", 10, [0.55, 0.23, 0.30, 0.42],
  "Identify the device used to separate sample components by spinning.",
  ["Centrifuge", "Vortex mixer", "Incubator", "Gel documentation system"], 0, "Centrifuge.");
addLabPictureQuestion("dna-extraction-kit", "lab8-dna", 20, [0.1364, 0.2182, 0.6, 0.5333],
  "Identify the packaged set of reagents and tubes shown.",
  ["DNA extraction kit", "PCR kit", "Gram-staining kit", "ELISA kit"], 0, "DNA extraction kit.");
addLabPictureQuestion("dna-nanodrop", "lab8-dna", 23, [0.65, 0.34, 0.23, 0.44],
  "Identify the instrument used to assess nucleic-acid concentration and purity.",
  ["NanoDrop spectrophotometer", "Gel electrophoresis chamber", "Vortex mixer", "Microcentrifuge"], 0, "NanoDrop spectrophotometer.");
addLabPictureQuestion("dna-gel-chamber", "lab8-dna", 27, [0.25, 0.25, 0.54, 0.54],
  "Identify the apparatus used to separate DNA fragments in an agarose gel.",
  ["Gel electrophoresis chamber", "Thermal cycler", "Centrifuge", "Microscope"], 0, "Gel electrophoresis chamber.");
addLabPictureQuestion("dna-uv-transilluminator", "lab8-dna", 28, [0.27, 0.25, 0.53, 0.52],
  "Identify the device used to visualize fluorescent DNA bands in a gel.",
  ["UV transilluminator", "Autoclave", "Vortex mixer", "Water bath"], 0, "UV transilluminator.");
addLabPictureQuestion("dna-gel-ladder", "lab8-dna", 29, [0.12, 0.31, 0.76, 0.42],
  "Which technique separates DNA fragments into bands like those shown?",
  ["Agarose gel electrophoresis", "PCR amplification", "DNA sequencing", "Centrifugation"], 0, "Agarose gel electrophoresis.");

addLabPictureQuestion("culture-nutrient-agar", "lab10-culture", 8, [0.57, 0.2, 0.34, 0.45],
  "Identify the culture medium shown.",
  ["Nutrient agar", "Blood agar", "MacConkey agar", "Chocolate agar"], 0, "Nutrient agar.");
addLabPictureQuestion("culture-blood-agar", "lab10-culture", 9, [0.68, 0.22, 0.24, 0.43],
  "Identify the red culture medium shown.",
  ["Blood agar", "Nutrient agar", "MacConkey agar", "Sabouraud agar"], 0, "Blood agar.");
addLabPictureQuestion("culture-macconkey", "lab10-culture", 10, [0.63, 0.21, 0.3, 0.45],
  "Identify the pink-purple selective and differential medium shown.",
  ["MacConkey agar", "Blood agar", "Nutrient agar", "Chocolate agar"], 0, "MacConkey agar.");
addLabPictureQuestion("culture-broth", "lab10-culture", 11, [0.68, 0.24, 0.2, 0.5],
  "Identify the liquid culture medium in the tube.",
  ["Nutrient broth", "Nutrient agar", "Blood agar", "MacConkey agar"], 0, "Nutrient broth.");
addLabPictureQuestion("culture-bunsen-burner", "lab10-culture", 13, [0.02, 0.55, 0.12, 0.3],
  "Identify the flame source used for loop sterilization.",
  ["Bunsen burner", "Hot-air oven", "Incubator", "Autoclave"], 0, "Bunsen burner.",
  { documents: ["lab9-retal"] });
addLabPictureQuestion("culture-inoculating-loop", "lab10-culture", 13, [0.14, 0.5, 0.18, 0.18],
  "Identify the tool used to transfer an inoculum to culture medium.",
  ["Inoculating loop", "Cotton swab", "Pipette", "Forceps"], 0, "Inoculating loop.",
  { documents: ["lab9-retal"] });
addLabPictureQuestion("culture-surgical-mask", "lab10-culture", 14, [0.34, 0.2, 0.28, 0.38],
  "Identify the personal protective equipment shown.",
  ["Surgical mask", "Nitrile gloves", "Lab coat", "Face shield"], 0, "Surgical mask.");
addLabPictureQuestion("culture-biohazard-bin", "lab10-culture", 15, [0.57, 0.59, 0.17, 0.23],
  "Identify the container used for infectious laboratory waste.",
  ["Biohazard waste container", "Sharps container", "Autoclave basket", "Culture incubator"], 0, "Biohazard waste container.");

addLabPictureQuestion("lab10-image-liquid-medium", "lab10-images", 1, [0.23, 0.18, 0.46, 0.58],
  "Identify the agar medium shown in the deep tubes.",
  ["Deep agar", "Slope agar", "Nutrient broth", "Semisolid agar"], 0, "Deep agar.",
  { documents: ["lab9-retal"], imageSource: { document: "lab9-retal", page: 2, crop: [0.14, 0.133, 0.09, 0.082] } });
addLabPictureQuestion("lab10-image-semisolid", "lab10-images", 2, [0.25, 0.18, 0.48, 0.58],
  "Identify the agar medium prepared as a slant.",
  ["Slope agar", "Deep agar", "Nutrient broth", "Semisolid agar"], 0, "Slope agar.",
  { documents: ["lab9-retal"], imageSource: { document: "lab9-retal", page: 2, crop: [0.431, 0.143, 0.12, 0.073] } });
addLabPictureQuestion("lab10-image-peptone-water", "lab10-images", 3, [0.12, 0.18, 0.65, 0.58],
  "Identify the liquid culture medium shown in the bottle.",
  ["Peptone water", "Nutrient agar", "Blood agar", "MacConkey agar"], 0, "Peptone water.",
  { documents: ["lab9-retal"], imageSource: { document: "lab9-retal", page: 2, crop: [0.905, 0.197, 0.065, 0.057] } });
addLabPictureQuestion("lab10-image-nutrient-broth", "lab10-images", 4, [0.16, 0.18, 0.62, 0.58],
  "Identify the general-purpose liquid medium shown.",
  ["Nutrient broth", "Peptone water", "Blood agar", "MacConkey agar"], 0, "Nutrient broth.",
  { documents: ["lab9-retal"], imageSource: { document: "lab10-culture", page: 11, crop: [0.68, 0.24, 0.2, 0.5] } });
addLabPictureQuestion("lab10-image-blood-agar", "lab10-images", 5, [0.25, 0.14, 0.5, 0.6],
  "Identify the red agar plate shown.",
  ["Blood agar", "Nutrient agar", "MacConkey agar", "Sabouraud agar"], 0, "Blood agar.",
  { documents: ["lab9-retal"], imageSource: { document: "lab9-retal", page: 2, crop: [0.476, 0.323, 0.1, 0.045] } });
addLabPictureQuestion("lab10-image-nutrient-agar", "lab10-images", 7, [0.25, 0.14, 0.5, 0.6],
  "Identify the pale general-purpose agar plate shown.",
  ["Nutrient agar", "Blood agar", "MacConkey agar", "Chocolate agar"], 0, "Nutrient agar.",
  { documents: ["lab9-retal"], imageSource: { document: "lab9-retal", page: 2, crop: [0.136, 0.57, 0.11, 0.077] } });
addLabPictureQuestion("lab10-image-macconkey-1", "lab10-images", 8, [0.24, 0.15, 0.5, 0.58],
  "Identify the differential medium shown for urine culture.",
  ["CLED agar", "MacConkey agar", "Blood agar", "Nutrient agar"], 0, "CLED agar.",
  { documents: ["lab9-retal"], imageSource: { document: "lab9-retal", page: 2, crop: [0.763, 0.579, 0.115, 0.073] } });
addLabPictureQuestion("lab10-image-macconkey-2", "lab10-images", 12, [0.22, 0.16, 0.54, 0.55],
  "Which selective and differential medium is represented by this plate?",
  ["MacConkey agar", "Blood agar", "Nutrient agar", "Chocolate agar"], 0, "MacConkey agar.",
  { documents: ["lab9-retal"], imageSource: { document: "lab9-retal", page: 2, crop: [0.45, 0.574, 0.095, 0.062] } });

addLabPictureQuestion("lab9-chocolate-agar", "lab9-retal", 2, [0.77, 0.35, 0.12, 0.08],
  "Identify the enriched agar medium shown.",
  ["Chocolate agar", "Blood agar", "Nutrient agar", "MacConkey agar"], 0, "Chocolate agar.");
addLabPictureQuestion("lab9-api-20e", "lab9-retal", 2, [0.087, 0.84, 0.194, 0.035],
  "Identify the biochemical identification strip shown.",
  ["API 20E strip", "ELISA plate", "Antibiotic susceptibility disk", "Hemocytometer"], 0, "API 20E strip.");
addLabPictureQuestion("lab9-stuart-transport", "lab9-retal", 2, [0.39, 0.9, 0.246, 0.035],
  "Identify the swab transport system shown.",
  ["Stuart transport medium", "Nutrient broth", "Blood culture bottle", "Anaerobic jar"], 0, "Stuart transport medium.");
addLabPictureQuestion("lab9-anaerobic-jar", "lab9-retal", 2, [0.832, 0.776, 0.086, 0.08],
  "Identify the container used to culture organisms in an oxygen-free atmosphere.",
  ["Anaerobic jar", "Autoclave", "Incubator", "Desiccator"], 0, "Anaerobic jar.");

addLabPictureQuestion("immunology-serial-dilution", "lab11-immunology", 10, [0.4, 0.28, 0.55, 0.52],
  "Identify the laboratory setup used to prepare a series of decreasing sample concentrations.",
  ["Serial dilution", "Agarose gel electrophoresis", "Gram staining", "Differential centrifugation"], 0, "Serial dilution.");
addLabPictureQuestion("immunology-agglutination", "lab11-immunology", 20, [0.12, 0.26, 0.35, 0.52],
  "Which visible reaction is shown by the clumped red-cell spots?",
  ["Agglutination", "Precipitation", "Hemolysis", "Fluorescence"], 0, "Agglutination.");
addLabPictureQuestion("immunology-precipitation", "lab11-immunology", 21, [0.06, 0.24, 0.42, 0.55],
  "Identify the antigen-antibody reaction method shown.",
  ["Precipitation test", "Agglutination test", "ELISA", "Complement fixation"], 0, "Precipitation test.");
addLabPictureQuestion("immunology-radial-immunodiffusion", "lab11-immunology", 22, [0.08, 0.3, 0.36, 0.48],
  "Identify the plate-based method that forms circular precipitin rings.",
  ["Radial immunodiffusion", "Slide agglutination", "ELISA", "Immunoblotting"], 0, "Radial immunodiffusion.");
addLabPictureQuestion("immunology-elisa-plate", "lab11-immunology", 25, [0.08, 0.32, 0.38, 0.48],
  "Identify the multiwell plate used in this immunoassay.",
  ["ELISA microplate", "Agar plate", "Counting chamber", "Electrophoresis tray"], 0, "ELISA microplate.");
addLabPictureQuestion("immunology-microplate-reader", "lab11-immunology", 25, [0.45, 0.28, 0.30, 0.29],
  "Identify the instrument that reads absorbance from microplate wells.",
  ["Microplate reader", "Nephelometer", "Spectrophotometer cuvette", "Centrifuge"], 0, "Microplate reader.");
addLabPictureQuestion("immunology-nephelometer", "lab11-immunology", 28, [0.48, 0.03, 0.46, 0.34],
  "Identify the instrument used to measure light scattered by particles in suspension.",
  ["Nephelometer", "Microplate reader", "Colorimeter", "Fluorometer"], 0, "Nephelometer.");
addLabPictureQuestion("immunology-turbidimeter", "lab11-immunology", 28, [0.07, 0.80, 0.22, 0.18],
  "Identify the instrument used to estimate cloudiness by measuring transmitted light.",
  ["Turbidimeter", "Nephelometer", "ELISA reader", "Hemocytometer"], 0, "Turbidimeter.");
addLabPictureQuestion("immunology-serum-titer", "lab11-immunology", 14, [0.18, 0.28, 0.58, 0.5],
  "Identify the method used to estimate antibody concentration from a sequence of dilutions.",
  ["Serum antibody titer", "Direct agglutination only", "Radial immunodiffusion", "ELISA substrate reaction"], 0, "Serum antibody titer.");

addLabPictureQuestion("latestpp-microscope-stage", "latest-pp-practical", 12, [0.3438, 0.0965, 0.3063, 0.2436],
  "Which microscope component is indicated by the arrow?",
  ["Stage", "Revolving nosepiece", "Condenser", "Arm"], 0, "Stage.",
  { documents: ["lab1-microscopy"] });
addLabPictureQuestion("latestpp-bunsen-purpose", "latest-pp-practical", 16, [0.4094, 0.1664, 0.2125, 0.2436],
  "What is the main laboratory purpose of the device shown?",
  ["Incubate bacterial cultures", "Measure fluid volume", "Help maintain an aseptic environment", "Homogenize tissue samples"], 2,
  "A Bunsen burner helps maintain an aseptic environment.", { documents: ["lab2-images"] });
addLabPictureQuestion("latestpp-blood-agar-use", "latest-pp-practical", 16, [0.3438, 0.547, 0.3156, 0.2339],
  "What practical use is represented by this blood-agar plate?",
  ["Demonstrating hemolysis", "Antibiotic disk-diffusion testing", "Viral plaque assay", "Fungal spore germination"], 0,
  "Blood agar can be used to demonstrate hemolysis.", { documents: ["lab9-retal", "lab10-images"] });
addLabPictureQuestion("latestpp-dna-integrity", "latest-pp-practical", 57, [0.2938, 0.1713, 0.4094, 0.2364],
  "What does this agarose-gel result support about the DNA sample?",
  ["DNA integrity", "Protein denaturation", "Lipid purity", "Carbohydrate concentration"], 0,
  "The gel pattern is used to assess DNA integrity.", { documents: ["lab8-dna"] });
addLabPictureQuestion("latestpp-microtome", "latest-pp-practical", 60, [0.3188, 0.1182, 0.3563, 0.2074],
  "Identify the instrument shown.",
  ["Microtome", "Centrifuge", "Autoclave", "Spectrophotometer"], 0, "Microtome.", { documents: ["histology"] });
addLabPictureQuestion("latestpp-elastic-fibers", "latest-pp-practical", 65, [0.25, 0.2219, 0.5, 0.181],
  "Which feature best describes the fibers indicated in this histological image?",
  ["Thin and branching", "Calcified and rigid", "Highly vascularized with fluid matrix", "Avascular with lacunae"], 0,
  "Elastic fibers are thin and branching.", { documents: ["histology"] });
addLabPictureQuestion("latestpp-skeletal-muscle", "latest-pp-practical", 71, [0.325, 0.4245, 0.35, 0.2412],
  "What type of tissue is shown in this histological image?",
  ["Cardiac muscle", "Smooth muscle", "Dense regular connective tissue", "Skeletal muscle"], 3,
  "Skeletal muscle tissue.", { documents: ["histology"] });

addLabPictureQuestion("labfinal-chromosome-heterochromatin", "lab-final-pictures", 27, [0.15, 0.07, 0.39, 0.27],
  "Which chromosome structure is indicated by the arrow?",
  ["Heterochromatin", "Euchromatin", "Centromere", "Telomere"], 0, "The arrow indicates a dark-staining heterochromatin band.");
addLabPictureQuestion("labfinal-dna-amount", "lab-final-pictures", 51, [0.08, 0.08, 0.44, 0.30],
  "Which DNA sample contains the greatest amount, as shown by its band intensity?",
  ["λ-DNA, 30 ng", "λ-DNA, 100 ng", "λ-DNA, 300 ng", "The marker lane"], 2,
  "A greater amount of DNA produces a brighter band.");
addLabPictureQuestion("labfinal-blood-agar-hemolysis", "lab-final-pictures", 53, [0.06, 0.07, 0.88, 0.148],
  "Which plate shows complete (beta) hemolysis?",
  ["The left plate", "The center plate", "The right plate", "None of the plates"], 0,
  "The left plate shows beta hemolysis, with a clear zone around growth.");
addLabPictureQuestion("labfinal-blood-grouping", "lab-final-pictures", 66, [0.07, 0.10, 0.31, 0.29],
  "Which blood type is demonstrated by the first row of agglutination results?",
  ["A positive", "B positive", "O positive", "AB positive"], 0,
  "Agglutination with anti-A and anti-D, but not anti-B, indicates A-positive blood.");
addLabPictureQuestion("labfinal-rapid-test", "lab-final-pictures", 68, [0.20, 0.07, 0.63, 0.25],
  "Which sample shows both a control line and a test line?",
  ["Sample 53", "Sample 54", "Sample 55", "None of the samples"], 0,
  "Sample 53 shows both the control and test lines.");
addLabPictureQuestion("labfinal-immunofluorescence", "lab-final-pictures", 68, [0.07, 0.47, 0.46, 0.25],
  "Which technique is represented by the fluorescently labeled image?",
  ["Immunofluorescence", "ELISA", "Agglutination", "Nephelometry"], 0,
  "Immunofluorescence detects binding using fluorescent labels.");
addLabPictureQuestion("labfinal-complement-fixation", "lab-final-pictures", 69, [0.13, 0.07, 0.83, 0.265],
  "What result indicates a positive complement fixation test?",
  ["No hemolysis", "Hemolysis", "A visible precipitin ring", "Agglutination"], 0,
  "A positive complement fixation test has no hemolysis because complement was fixed.");

const microscopeParts = [
  ["microscope-part-ocular-lenses", ["Ocular lenses", "Objective lenses", "Body tube", "Stage"], 0, [0.0592, 0.1949, 0.0947, 0.0865]],
  ["microscope-part-objective-lenses", ["Body tube", "Objective lenses", "Condenser", "Diaphragm"], 1, [0.0723, 0.3346, 0.1373, 0.0949]],
  ["microscope-part-body-tube", ["Objective lenses", "Body tube", "Stage", "Base"], 1, [0.7254, 0.1955, 0.1156, 0.0692]],
  ["microscope-part-stage", ["Stage", "Base", "Diaphragm", "Condenser"], 0, [0.7240, 0.3545, 0.2030, 0.0840]],
  ["microscope-part-focus-knobs", ["Objective lenses", "Coarse and fine focus knobs", "Stage", "Body tube"], 1, [0.7254, 0.5378, 0.1257, 0.0782]],
  ["microscope-part-base", ["Body tube", "Stage", "Base", "Light source"], 2, [0.7262, 0.7327, 0.1785, 0.0724]],
  ["microscope-part-condenser", ["Condenser", "Diaphragm", "Light source", "Stage"], 0, [0.0658, 0.6058, 0.1012, 0.0628]],
  ["microscope-part-diaphragm", ["Condenser", "Stage", "Diaphragm", "Light source"], 2, [0.0665, 0.7141, 0.1026, 0.0654]],
  ["microscope-part-light-source", ["Diaphragm", "Condenser", "Light source", "Base"], 2, [0.0679, 0.8115, 0.1033, 0.0596]]
];
for (const [id, options, answer, crop] of microscopeParts) {
  const component = options[answer];
  addLabPictureQuestion(
    id, "lab1-microscopy", null, crop,
    "Which light-microscope component is shown?",
    options, answer, `${component}.`,
    { imageSource: { file: "Screenshot 2026-12-28 at 3.55.31 AM.png", crop } }
  );
}
addLabPictureQuestion("lab2-hospital-autoclave", "lab2-sterilization", 1, [0.809, 0.321, 0.074, 0.307],
  "Identify the large sterilization unit shown.",
  ["Hospital autoclave", "Hot-air oven", "Incubator", "Water bath"], 0, "Hospital autoclave.",
  { imageSource: { file: "Screenshot 2026-12-28 at 3.55.12 AM.png", crop: [0.809, 0.321, 0.074, 0.307] } });

window.MEDBIO_LAB_PICTURES = {
  id: "medbio_lab_pictures",
  code: "LAB PICTURES",
  title: "Lab Picture Identification",
  week: "Laboratory Practical",
  department: "Medical Biology",
  subtitle: "Image-only practice across supplied practical materials and past-paper practicals.",
  description: "Choose Flashcards or MCQ before starting.",
  documents: labPictureDocuments,
  questions: labPictureQuestions
};
