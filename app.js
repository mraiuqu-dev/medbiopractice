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
  const MEDBIO_REMOVED_QUESTION_IDS = new Set([
    "medbio_new_l37_q16",
    "medbio_expand_l38_past_02",
    "medbio_popcorn_l25_2",
    "medbio_expand_l38_past_04",
    "medbio_popcorn_l25_3",
    "medbio_popcorn_l15_3",
    "medbio_popcorn_l21_3",
    "medbio_new_l22_q12",
    "medbio_popcorn_l25_4",
    "medbio_expand_l38_past_05",
    "medbio_expand_l38_past_01",
    "medbio_popcorn_l21_2",
    "medbio_expand_l38_past_08",
    "medbio_new_l22_q13",
    "medbio_popcorn_l25_6",
    "medbio_popcorn_l25_5"
  ]);
  const MEDBIO_WRONG_REASON_OVERRIDES = {
    medbio_new_l09_q8: {
      0: "Growth factors are external signals that bind cell-surface receptors; they can influence progression but are not the cell's internal checkpoint machinery.",
      1: "The extracellular matrix is outside cells and provides tissue support and signals; it does not monitor DNA or cell-cycle events from within the cell.",
      2: "Hormones are external chemical signals delivered to target cells, unlike checkpoints, which internally monitor whether the cell can safely progress."
    },
    medbio_new_l09_q7: {
      1: "p53 is a protein that can enforce a checkpoint response, but it is one control molecule rather than the set of cell-cycle control points asked for.",
      2: "Growth factors are external signals that influence a cell through receptors; they are not the internal control points that halt cycle progression.",
      3: "Hormones act as external signals on target cells, whereas checkpoints monitor the cell's own cycle events."
    },
    medbio_new_l09_q1: {
      2: "Sister chromatids separate during anaphase; the G1 checkpoint instead evaluates conditions before DNA replication and division.",
      3: "Cytokinesis divides the cytoplasm after nuclear division; the G1 checkpoint acts much earlier, before commitment to division."
    },
    medbio_new_l05_q9: {
      0: "Exocytosis releases vesicle contents outside the cell; phagocytosis instead encloses a large particle for uptake.",
      1: "Passive transport does not engulf large particles; phagocytosis uses the membrane to enclose a particle in a vesicle.",
      2: "Facilitated diffusion moves small solutes across the membrane down a gradient; it does not engulf a large particle into a vesicle."
    },
    medbio_doctor_tutorial1_l07_q1: {
      0: "This reverses the terms: chromatin is the less-condensed DNA–protein material, while chromosomes are the condensed form visible during division.",
      2: "Chromatin contains DNA and proteins, not RNA alone; chromosomes also contain DNA packaged with proteins.",
      3: "Both chromatin and chromosomes occur in eukaryotic cells; they describe different packaging states of DNA."
    },
    medbio_doctor_tutorial1_l07_q2: {
      0: "DNA replication occurs at replication origins during S phase, not at the centromere, which joins sister chromatids and supports spindle attachment.",
      2: "Ribosomal RNA is transcribed mainly in the nucleolus; the centromere organizes the kinetochore for chromosome movement.",
      3: "Telomeres are chromosome-end repeats maintained in part by telomerase; they are distinct from the centromere."
    },
    medbio_doctor_tutorial1_l07_q3: {
      1: "A normal somatic cell has 44 autosomes plus 2 sex chromosomes, not 46 autosomes in addition to sex chromosomes.",
      2: "A human gamete has 22 autosomes and one sex chromosome; a somatic-cell karyotype has 44 autosomes and two sex chromosomes.",
      3: "Humans have 23 chromosome pairs, not 23 autosomes plus 23 sex chromosomes."
    },
    medbio_doctor_tutorial1_l07_q4: {
      0: "Human telomeres repeat TTAGGG; ATCGAT is not the canonical human telomere repeat.",
      2: "Human telomeres repeat TTAGGG, not GCGCGA.",
      3: "Human telomeres repeat TTAGGG, not AATTCC."
    },
    medbio_doctor_tutorial1_l07_q5: {
      0: "Chromosomal analysis can help diagnose Down syndrome, unlike seasonal allergies, which are not caused by a chromosome abnormality.",
      1: "Recurrent miscarriage can warrant evaluation for chromosomal abnormalities; seasonal allergies do not.",
      2: "Fertility problems may be investigated with chromosome analysis, whereas seasonal allergies are not an indication."
    },
    medbio_doctor_tutorial1_l07_q17_diagram: {
      1: "This reverses the definitions: homologs come from different parents, while sister chromatids are replicated copies of one chromosome.",
      2: "Homologous chromosomes exist as a parental pair before crossing-over; sister chromatids are replicated copies, not unreplicated DNA.",
      3: "Homologous chromosomes are a pair of maternal and paternal chromosomes; sister chromatids are copies of one replicated chromosome."
    },
    medbio_past_l07_q9_image: {
      0: "A metacentric chromosome has a near-central centromere and similarly sized arms; the image's unequal arms indicate a submetacentric chromosome.",
      2: "An acrocentric chromosome has a centromere close to one end and very short p arms; the shown centromere is less eccentric.",
      3: "A telocentric chromosome has its centromere at the end; the image shows a centromere offset from, but not at, the end."
    },
    medbio_doctor_tutorial1_l08_q14: {
      0: "Cytokinesis separates cell contents but is not the source of meiotic genetic variation; crossing-over and independent assortment reshuffle alleles.",
      2: "Polar bodies are products of unequal oocyte divisions, not the variation-generating events of meiosis I.",
      3: "Metaphase II arrest occurs after meiosis I; variation in meiosis I comes from crossing-over and independent assortment."
    },
    medbio_doctor_tutorial1_l08_q10_diagram: {
      1: "The labels are reversed: the diagram marks blue as meiosis II and green as meiosis I.",
      2: "The diagram shows two different divisions: blue indicates meiosis II and green indicates meiosis I.",
      3: "The diagram distinguishes the divisions; it does not label both arrows as meiosis II."
    },
    medbio_doctor_tutorial1_l08_q17_recombinant: {
      0: "Homologous chromatids belong to homologous chromosomes; chromatids altered by crossing-over are specifically recombinant.",
      2: "Kinetochore fibers attach chromosomes to spindle poles; they are not the exchanged chromosome segments produced by crossing-over.",
      3: "Polar bodies are small cells produced during oogenesis, not chromatids altered by crossing-over."
    },
    medbio_doctor_tutorial1_l10_q13: {
      0: "The acrosome contains enzymes that help sperm penetrate the egg; mitochondria in the midpiece supply energy for motility.",
      1: "The tail propels sperm, but the midpiece's mitochondria provide ATP that powers this movement.",
      2: "The nucleus carries the sperm's genetic material; it does not provide the ATP for motility."
    },
    medbio_doctor_pathogenesis_l38_q7: {
      0: "A fomite is a contaminated inanimate object; a zoonosis is an infection naturally maintained in animals and transmissible to humans.",
      2: "A secondary infection follows another infection; zoonotic describes transmission from an animal reservoir to a human.",
      3: "A subclinical infection lacks obvious symptoms; zoonotic describes an animal-to-human infection source."
    },
    medbio_past_l13_q8_image: {
      1: "The marked fibers are thin and branching, not mineralized and rigid as bone matrix is.",
      2: "A fluid matrix with abundant cells is characteristic of blood; the image indicates fine branching fibers.",
      3: "Lacunae in an avascular matrix characterize cartilage, whereas the indicated fibers are thin and branching."
    },
    medbio_past_l16_q3_image: {
      1: "Mature human red blood cells lose their nuclei; a nucleated cell would not be a mature human RBC.",
      2: "Lymphocytes are nucleated immune cells, unlike the biconcave, enucleated cells shown.",
      3: "Platelets are small cell fragments, not the large biconcave cells shown."
    },
    medbio_past_l17_q3_image: {
      0: "Cardiac muscle branches and has intercalated discs; the image's long parallel fibers are characteristic of skeletal muscle.",
      1: "Smooth muscle lacks striations and has spindle-shaped cells; the image shows striated skeletal fibers.",
      2: "Dense regular connective tissue has parallel collagen bundles, not the striated muscle fibers shown."
    },
    "medbio_added_l25_somatic-reflex": {
      3: "Somatic motor pathways target skeletal muscle; autonomic motor pathways, not somatic pathways, regulate glands."
    },
    "medbio_added_l25-hearing-application": {
      3: "The inner ear detects sound and sends afferent signals to the brain; muscles receive outgoing motor commands rather than sending the sensory signal."
    },
    "medbio_added_l27-positive-feedback": {
      3: "Positive feedback amplifies a stimulus toward an endpoint; it is not restricted to low hormone levels."
    },
    "medbio_added_l28-testis-androgens": {
      3: "FSH and LH are pituitary gonadotropins; the testicular androgens named here are testosterone and dihydrotestosterone."
    },
    "medbio_added_l29-gene-chromosome-organization": {
      3: "Chromosomes are DNA–protein structures that organize genes; they are not short RNA segments."
    },
    "medbio_added_l30-mrna-location": {
      2: "Most mRNA is transcribed in the nucleus and then used at cytoplasmic ribosomes; it is not made in the cytoplasm for mitochondrial-only use."
    },
    "medbio_added_l30-rna-composition": {
      1: "RNA generally has ribose and uracil and is usually single-stranded; it does not have DNA's deoxyribose and thymine combination.",
      3: "RNA and DNA differ in sugar and bases as well as usual strand structure; they are not distinguished only by location."
    },
    "medbio_added_l30-small-rna-types": {
      1: "DNA is not an RNA type, and mRNA, rRNA, and tRNA are not the four small-RNA classes asked for.",
      2: "This set includes DNA, mRNA, and rRNA instead of the four small-RNA types: snRNA, snoRNA, miRNA, and siRNA.",
      3: "This set includes DNA, tRNA, and rRNA; only miRNA belongs to the requested set of small RNAs."
    },
    "medbio_added_l31-alternative-splicing": {
      1: "Alternative splicing changes which exons are joined in an RNA transcript; it does not copy DNA or replace DNA replication."
    },
    "medbio_added_l31-ribosome-sites": {
      1: "The A site receives aminoacyl-tRNA, the P site holds the growing peptide, and the E site releases tRNA; DNA does not enter a ribosome site."
    },
    "medbio_added_l31-transcription-factors": {
      2: "DNA ligase seals Okazaki-fragment nicks during replication; transcription factors bind regulatory DNA to control transcription."
    },
    "medbio_added_l32-crispr-repair-and-applications": {
      3: "Cas9 cuts DNA and repair alters the target sequence; antibodies bind antigens and are not inserted in place of a gene."
    },
    "medbio_added_l32-gene-cloning-applications": {
      3: "Gene cloning creates or studies DNA copies and products; antibody staining visualizes targets but does not replace those applications."
    },
    "medbio_added_l32-reproductive-therapeutic-cloning": {
      2: "PCR amplifies DNA in a tube; reproductive and therapeutic cloning instead differ by whether an organism or cells/tissues are produced."
    },
    "medbio_added_l32-str-electrophoresis": {
      3: "STR profiles compare DNA-fragment lengths across loci; antibody staining is not the method for sizing those fragments."
    },
    "medbio_added_l32-str-profiling": {
      3: "DNA profiling analyzes STR length variation in DNA; mitochondrial enzymes measured in plasma are not the genetic markers used."
    },
    "medbio_added_l39-adverse-effects": {
      1: "Antimicrobials can affect patients through allergy or toxicity; bacterial resistance is a microbial response, not the only possible adverse effect."
    },
    "medbio_added_l39-antibiotics-viral-infection": {
      3: "A common cold is viral, not fungal; antibacterial drugs target bacterial structures or processes rather than viral replication."
    },
    "medbio_added_l39-antiviral-antifungal": {
      1: "Antivirals act on viral replication, not bacterial peptidoglycan; antifungals target fungal structures or pathways, not human ribosomes.",
      2: "Antivirals and antifungals are not interchangeable with antibiotics; each drug group targets different pathogens or life-cycle processes.",
      3: "Antifungals act against fungi and antivirals against viruses; neither drug class is defined by treating the other pathogen type."
    },
    "medbio_added_l42-inflammation-tissue-damage": {
      3: "Inflammation is a local defense response involving vessels and immune cells; it is not DNA replication and can both help and injure tissue."
    },
    "medbio_added_l42-microbiota-barrier": {
      1: "Protective microbiota compete with pathogens and can reinforce barriers; they do not eliminate all immunity or destroy the epithelium."
    },
    "medbio_added_l42-neutrophil-macrophage-roles": {
      3: "Neutrophils are recruited phagocytes and macrophages detect and engulf microbes; neither role is lymph filtration or DNA-primer synthesis."
    },
    "medbio_added_l42-phagocytosis-sequence": {
      1: "Phagocytosis is a cellular process of engulfing and digesting particles; antibody secretion and antigen presentation are not its ordered steps.",
      2: "Phagocytosis begins with chemotaxis and microbial recognition before engulfment; antibody production and phagocyte maturation are not steps in that sequence.",
      3: "After recognition, the phagocyte engulfs and digests the microbe; bacterial replication and cytokine breakdown are not phagocytosis stages."
    },
    medbio_expand_l38_past_07: {
      1: "Some RNA viruses have segmented genomes, so segmentation is possible; each virus nevertheless has either DNA or RNA as its genome.",
      2: "RNA genomes may be linear or segmented; circular RNA is not a feature shared by all viruses."
    },
    medbio_expand_l38_slide_10: {
      2: "A fomite is a contaminated nonliving object; an antibody is an immune protein, not a transmission surface."
    },
    medbio_expand_l38_slide_12: {
      1: "An adhesin binds a host-cell receptor to promote attachment; destroying bacterial DNA is not its attachment function."
    },
    medbio_expand_l38_slide_13: {
      1: "Peptidoglycan forms bacterial cell walls, not the capsule; capsules are usually polysaccharide.",
      2: "Bacterial capsules are usually polysaccharide (sometimes polypeptide), not host DNA.",
      3: "Phospholipids form membranes, whereas the bacterial capsule is usually polysaccharide."
    },
    medbio_expand2_l10_slide_02: {
      0: "Primary oocytes form during fetal development and arrest before birth; menopause ends reproductive cycling, not their initial formation.",
      2: "Primary oocytes are already present before birth; adulthood is when selected oocytes resume development, not when they first form."
    },
    medbio_expand2_l10_slide_04: {
      3: "Haploid gametes still contain one chromosome set and DNA; halving the set prevents chromosome number from doubling at fertilization."
    },
    medbio_expand2_l11_slide_05: {
      2: "Staining adds contrast to reveal tissue structures; removing wax is a separate preparation step and is not the purpose of the dye."
    },
    medbio_expand2_l11_slide_09: {
      3: "Hematoxylin is a basic dye that colors acidic structures; it is not a fluorescent antibody reagent."
    },
    medbio_expand2_l13_slide_02: {
      0: "Adipocytes store lipid rather than engulfing bacteria; macrophages are the connective-tissue phagocytes that remove bacteria and debris.",
      1: "Fibroblasts make connective-tissue matrix rather than engulfing bacteria and debris; macrophages perform that phagocytic role.",
      2: "Erythrocytes transport respiratory gases rather than engulfing bacteria and debris; macrophages are the tissue phagocytes."
    },
    medbio_expand2_l13_slide_03: {
      1: "Microtubules are cytoskeletal polymers, not connective-tissue fibers; collagen fibers provide tensile strength in the matrix."
    },
    medbio_expand2_l23_slide_03: {
      0: "IgE is associated with allergy and parasite defense; secretory IgA is the immunoglobulin commonly present in saliva.",
      1: "IgM is prominent early in a primary blood response; mucosal secretions such as saliva contain secretory IgA.",
      3: "IgD is mainly a B-cell surface receptor; secretory IgA protects mucosal surfaces including the mouth."
    },
    medbio_expand2_l23_slide_06: {
      1: "Pepsin is a protease that begins protein digestion; emulsifying fat is a role of bile salts, not pepsin."
    },
    medbio_expand2_l24_slide_10: {
      0: "Atrial natriuretic peptide promotes sodium and water excretion; ADH instead increases collecting-duct water reabsorption."
    },
    medbio_expand2_l24_slide_11: {
      3: "Atrial natriuretic peptide favors sodium excretion; aldosterone promotes renal sodium reabsorption."
    },
    medbio_expand2_l32_slide_01: {
      1: "Cas9 is a DNA-cutting nuclease; lipid-synthesizing enzymes make lipids rather than cleaving the targeted DNA.",
      2: "Antibodies bind specific antigens in immune defense; Cas9 is a nuclease that cuts the selected DNA target.",
      3: "Cas9 cuts DNA as a nuclease; ribosomes translate RNA into proteins and do not cut DNA."
    },
    medbio_expand2_l32_slide_02: {
      0: "PCR primers bind the target boundaries to define the segment amplified; they do not digest the product."
    },
    medbio_expand2_l32_slide_03: {
      1: "Denaturation separates DNA strands by heat; ribosomes translate mRNA and do not participate in this PCR step."
    },
    medbio_expand2_l32_slide_04: {
      0: "Taq polymerase extends primers with DNA nucleotides; removing guide RNA is not its role in PCR.",
      3: "Taq extends primers during PCR; heat separates DNA strands during denaturation, not polymerase."
    },
    medbio_expand2_l39_slide_02: {
      2: "Broad versus narrow spectrum describes the range of bacteria affected; swallowing versus injection is the route of administration."
    },
    medbio_expand2_l39_slide_04: {
      0: "A changed target can reduce drug binding and effectiveness; it does not make the drug act on a wider range of bacteria."
    },
    medbio_expand2_l39_slide_05: {
      1: "Metabolic bypass uses an alternative route around the inhibited pathway; antibodies bind antigens and do not destroy antibiotics.",
      3: "Metabolic bypass changes the pathway used to make a needed product; removing ribosomes is not an alternative metabolic route."
    },
    medbio_expand2_l44_slide_04: {
      0: "IgD is mainly a B-cell surface receptor; maternal IgG is the class that crosses the placenta.",
      2: "IgA protects mucosal surfaces and is transferred in secretions such as milk; placental transfer is chiefly IgG.",
      3: "IgE is associated with allergy and parasite defense; maternal placental antibody transfer is chiefly IgG."
    },
    medbio_expand2_l44_slide_05: {
      1: "IgD mainly serves as a B-cell surface receptor; secretory IgA in breast milk provides mucosal protection.",
      2: "IgE is associated with allergic and parasite responses; breast-milk mucosal protection is provided mainly by IgA."
    },
    medbio_expand2_l44_slide_14: {
      0: "Virus-like particles resemble viral structures but lack the genome needed to replicate; they are not replicating viruses.",
      2: "Virus-like particles can present viral antigens and stimulate antibodies despite lacking a viral genome."
    },
    medbio_expand2_l44_slide_15: {
      0: "Vaccination stimulates immune protection rather than permanently removing immune memory; mild pain or fever is a common reaction.",
      1: "Vaccination can cause mild local pain or fever; it does not cause an immediate bacterial infection in every recipient.",
      3: "Transplant rejection is a response to donor tissue; anaphylaxis is a rare severe vaccine reaction, not one expected in most recipients."
    },
    medbio_expand2_l6_slide_01: {
      1: "Chromosomes store genetic information in the nucleus; glycogen is a carbohydrate that can be stored in cytoplasmic inclusions.",
      2: "Ribosomal RNA is part of ribosomes, not a stored nutrient; glycogen is a nutrient reserve found in cytoplasmic inclusions."
    },
    medbio_expand2_l6_slide_03: {
      1: "The trans face sorts and ships Golgi products; ribosomes synthesize proteins and are not a Golgi exit face."
    },
    medbio_expand2_l6_slide_04: {
      0: "Lysosomal enzymes digest material in endocytic vesicles after fusion; the mitochondrial matrix is not their site of action."
    },
    medbio_expand2_l6_slide_05: {
      1: "Lysosomes contain hydrolytic enzymes that digest macromolecules; DNA polymerases copy DNA and are not their main enzymes.",
      2: "Hemoglobin transports oxygen in red cells; lysosomes instead use hydrolytic enzymes to digest cellular material."
    },
    medbio_expand2_l6_slide_06: {
      0: "Ribosomes translate mRNA into proteins; peroxisomes oxidize fatty acids and amino acids and help detoxify substances."
    },
    medbio_expand2_l6_slide_07: {
      3: "The mitochondrial intermembrane space lies between its two membranes; lysosomes are separate digestive organelles."
    },
    medbio_expand2_l6_slide_09: {
      1: "Centrosomes organize microtubules; lysosomes digest material and do not organize the spindle.",
      3: "Peroxisomes oxidize substrates and detoxify compounds; the centrosome, not a peroxisome, organizes microtubules."
    },
    medbio_expand2_l6_slide_11: {
      0: "Microtubules form the structural core of cilia and flagella; DNA strands store information and do not drive their movement."
    },
    medbio_expand3_l15_slide_11: {
      1: "An osteon's central canal is surrounded by concentric bone lamellae; epithelial cilia do not form the osteon."
    },
    medbio_expand3_l16_slide_03: {
      0: "A thrombocyte is a platelet; a red blood cell is an erythrocyte.",
      1: "A chondrocyte is a cartilage cell; a red blood cell is an erythrocyte."
    },
    medbio_expand3_l16_slide_04: {
      0: "Osteocytes are mature bone cells, whereas leukocytes are white blood cells involved in immune defense.",
      3: "A thrombocyte is a platelet fragment; a white blood cell is a leukocyte."
    },
    medbio_expand3_l16_slide_05: {
      1: "An erythrocyte is a red blood cell; a platelet is a thrombocyte.",
      2: "A chondrocyte maintains cartilage; a platelet is a thrombocyte.",
      3: "Osteoblasts form bone matrix; platelets are thrombocytes that help stop bleeding."
    },
    medbio_expand3_l16_slide_06: {
      2: "An osteon is a structural unit of compact bone, not a cell shape; a mature erythrocyte is a biconcave disc."
    },
    medbio_expand3_l17_slide_02: {
      1: "Muscle contraction depends on actin and myosin filaments sliding; DNA and RNA carry genetic information and are not contractile filaments."
    },
    medbio_expand3_l17_slide_09: {
      3: "Skeletal-muscle striations are alternating sarcomere bands; a bacterial capsule is unrelated to the muscle's banding."
    },
    medbio_expand3_l17_slide_11: {
      0: "Cardiac muscle pumps blood involuntarily; voluntary movement of bones is the role of skeletal muscle."
    },
    medbio_expand3_l18_slide_02: {
      0: "An osteon is a structural unit of compact bone; a neuron is the functional signaling cell of the nervous system."
    },
    medbio_expand3_l19_slide_04: {
      2: "Antibodies are immune proteins that bind antigens; keratin is a structural, water-resistant protein made by epidermal keratinocytes.",
      3: "Keratin is a structural protein produced by keratinocytes; thyroid hormones are signaling molecules, not keratin."
    },
    medbio_expand3_l19_slide_09: {
      2: "Melanin is transferred from melanocytes to neighboring epidermal cells; it is not carried away only through the kidneys."
    },
    medbio_expand3_l20_slide_03: {
      1: "Hypodermal fat insulates beneath the skin; it does not replace the epidermis, which remains the outer epithelial barrier."
    },
    medbio_expand3_l20_slide_05: {
      2: "Excess energy is stored in adipose tissue as fat; an alveolus is a lung air sac and does not store energy."
    },
    medbio_expand3_l21_slide_04: {
      0: "The heart has four chambers, not six.",
      2: "The heart has four chambers, not two."
    },
    medbio_expand3_l21_slide_17: {
      3: "Purkinje fibers conduct cardiac impulses rapidly; capillary endothelial cells form vessel walls and do not conduct the heartbeat."
    },
    medbio_expand3_l22_slide_07: {
      0: "Alveoli are gas-exchange units; the diaphragm and other respiratory muscles generate the pressure changes that ventilate them."
    },
    medbio_expand3_l22_slide_13: {
      1: "Quiet inspiration is active because the diaphragm and external intercostals contract; it is not passive with no muscle activity.",
      2: "Abdominal muscles are mainly recruited in forced expiration; quiet inspiration is driven chiefly by the diaphragm and external intercostals."
    },
    medbio_expand3_l22_slide_18: {
      1: "Gas exchange across the respiratory membrane occurs by diffusion down partial-pressure gradients; muscle contraction ventilates lungs but does not move gases across the barrier."
    },
    medbio_expand3_l26_slide_01: {
      3: "Sensation begins when receptors detect a stimulus; hormone production is an endocrine function, not sensory detection."
    },
    medbio_expand3_l26_slide_15: {
      0: "A receptive field is the area sensed by one sensory neuron; the distance between bones is not a sensory field."
    },
    medbio_expand3_l27_slide_06: {
      2: "The testes produce sperm and androgens; the thyroid regulates metabolism and contributes to heat production."
    },
    medbio_expand3_l27_slide_18: {
      0: "Negative feedback reduces the initiating stimulus and limits further secretion; indefinite amplification describes positive feedback."
    },
    "medbio_added_l27-hormone-potency": {
      1: "Hormones can act at pico- to nanomolar concentrations; a full molar concentration is vastly higher than the effective range described."
    },
    medbio_expand3_l27_slide_02: {
      0: "Cell size alone does not determine hormone responsiveness; the cell must express a receptor that recognizes the hormone.",
      1: "A cell's distance from the lungs does not determine whether it responds; response depends on expression of the specific hormone receptor."
    },
    medbio_expand3_l27_slide_08: {
      0: "Autocrine signaling acts on the cell that released the messenger; hormones are not restricted to bone targets."
    },
    medbio_expand3_l27_slide_10: {
      0: "A signal acting only on its secreting cell describes autocrine signaling; endocrine hormones travel in blood to distant targets.",
      2: "Cell membranes do not block all substances; endocrine signaling carries hormones through blood to distant target cells."
    },
    medbio_expand3_l27_slide_13: {
      3: "Peptide hormones and catecholamines are generally water-soluble; phospholipids are membrane lipids, not hormones."
    },
    medbio_new_l27_q4: {
      0: "Hormones can act on distant target cells with the matching receptor; they are not restricted to the cells that produce them.",
      3: "Hormone responses vary in onset and duration; they are not always rapid and short-lived."
    },
    medbio_new_l27_q11: {
      0: "As blood glucose returns toward normal, the stimulus for insulin secretion falls; it does not keep increasing independently of glucose."
    },
    medbio_new_l27_q13: {
      0: "Peptides are a hormone class, but adrenal cortex hormones are primarily steroids derived from cholesterol.",
      3: "Glycoproteins are a different hormone class; the adrenal cortex primarily secretes steroid hormones."
    },
    medbio_expand3_l29_slide_01: {
      1: "A gene is a segment of DNA carrying hereditary information; a ribosome is a protein-synthesizing complex.",
      2: "A gene is a DNA segment with information for a trait; a protein that seals DNA is a molecule encoded or produced by genes, not a gene itself.",
      3: "A phospholipid is a membrane lipid, not a hereditary DNA segment containing information for a trait."
    },
    medbio_expand3_l29_slide_02: {
      2: "A chromosome packages DNA and genes; an enzyme is a catalyst, not a chromosome."
    },
    medbio_expand3_l29_slide_06: {
      0: "A DNA nucleotide contains deoxyribose, phosphate, and a base; ribose belongs to RNA, while amino acids and fatty acids are not nucleotide components.",
      1: "Proteins, cholesterol, and water are not the three parts of a DNA nucleotide; its parts are deoxyribose, phosphate, and a nitrogenous base.",
      2: "A DNA nucleotide contains deoxyribose, phosphate, and a base; glucose, triglyceride, and calcium are not its components."
    },
    medbio_expand3_l29_slide_09: {
      1: "Antiparallel describes opposite strand directions; DNA strands contain complementary bases rather than only unrelated bases.",
      2: "DNA strands are made of nucleotides, not protein; antiparallel means the two nucleotide chains run in opposite directions."
    },
    medbio_expand3_l29_slide_13: {
      1: "A finished protein is a product of gene expression; during replication, each original DNA strand templates a complementary DNA strand.",
      2: "A cell membrane surrounds the cell but cannot copy DNA; each original DNA strand serves as the template for a new complementary strand.",
      3: "Each parental DNA strand templates a complementary DNA strand; a ribosomal subunit does not serve as the replication template."
    },
    medbio_expand3_l29_slide_15: {
      1: "Ribosomal RNA is part of ribosomes; DNA ligase seals breaks in the DNA backbone."
    },
    medbio_expand3_l29_slide_16: {
      2: "Ligase seals DNA breaks; primase synthesizes the RNA primer that starts DNA synthesis."
    },
    medbio_expand3_l29_slide_19: {
      0: "Accurate replication produces two DNA double helices with the original sequence, not four unrelated DNA molecules.",
      3: "DNA replication copies DNA to produce two matching double helices; making one protein and one RNA molecule describes neither the replication product nor its purpose."
    },
    medbio_expand3_l30_slide_05: {
      3: "rRNA forms the ribosome's structural and catalytic core; DNA stores genetic information rather than forming that core."
    },
    medbio_expand3_l30_slide_06: {
      1: "tRNA delivers amino acids to the ribosome; DNA stores hereditary information and is not the amino-acid carrier."
    },
    medbio_expand3_l30_slide_11: {
      1: "A functional ribosome assembles from large and small ribosomal subunits; lysosomes and peroxisomes are separate membrane-bound organelles."
    },
    medbio_expand3_l30_slide_13: {
      2: "tRNA delivers a specific amino acid to the ribosome; it participates in translation but does not replace the ribosome."
    },
    medbio_expand3_l30_slide_15: {
      0: "tRNA is transcribed from DNA in the nucleus; lysosomes digest material and are not sites of tRNA synthesis."
    },
    medbio_expand3_l30_slide_16: {
      0: "DNA and mRNA are not both noncoding; rRNA, tRNA, and small RNAs are the noncoding RNA classes listed."
    },
    medbio_expand3_l30_slide_18: {
      3: "tRNAs are not translated into enzymes; each type carries its corresponding amino acid to the growing polypeptide."
    },
    medbio_expand3_l30_slide_19: {
      0: "RNA can fold into complementary regions; being usually single-stranded does not mean it cannot base-pair.",
      1: "RNA is made of nucleotides; it is usually single-stranded but can form paired regions.",
      3: "RNA is generally a single RNA strand that can fold; it is not made of two DNA strands."
    },
    medbio_expand3_l30_slide_20: {
      0: "Peroxisomes oxidize substrates and detoxify compounds; ribosomes provide the site where proteins are assembled.",
      2: "Lysosomes digest cellular material; ribosomes translate mRNA into proteins.",
      3: "Centrioles organize microtubules; ribosomes translate mRNA and assemble proteins."
    },
    medbio_expand3_l31_slide_01: {
      1: "Nucleotides are the building blocks of nucleic acids; proteins are polymers of amino acids."
    },
    medbio_expand3_l31_slide_03: {
      1: "DNA repair fixes DNA damage; translation reads mRNA to build a polypeptide.",
      3: "DNA replication copies DNA; translation uses an mRNA message to synthesize protein."
    },
    medbio_expand3_l31_slide_05: {
      2: "A stop codon terminates translation; initiating DNA replication is a different process."
    },
    medbio_expand3_l31_slide_07: {
      0: "Pre-transcriptional control depends on accessible DNA; introns are removed from RNA during processing, not translated to open a chromosome.",
      1: "Ribosomes translate mRNA, not DNA; transcription requires accessible DNA rather than ribosomal digestion."
    },
    medbio_expand3_l31_slide_08: {
      0: "DNA replication copies the genome; post-transcriptional control regulates RNA processing and export."
    },
    medbio_expand3_l31_slide_09: {
      2: "Post-translational control acts on a synthesized polypeptide; it does not occur before DNA replication.",
      3: "Transcription produces RNA; post-translational regulation occurs after the polypeptide is made."
    },
    medbio_expand3_l31_slide_10: {
      0: "A spliceosome is an RNA–protein complex; DNA and lipid alone cannot carry out RNA splicing."
    },
    medbio_expand3_l31_slide_11: {
      0: "Splicing removes introns and joins exons in mature mRNA; DNA chromosomes are not the sequences left joined in the transcript."
    },
    medbio_expand3_l31_slide_12: {
      2: "Transcription elongation adds complementary RNA nucleotides; ribosomes release proteins during translation, not transcription."
    },
    medbio_expand3_l36_slide_05: {
      1: "Gut microbes can supplement digestion by processing some fibers; they do not replace the stomach and its digestive functions."
    },
    medbio_expand3_l36_slide_06: {
      2: "Microbiota can strengthen mucosal barrier function; epithelium itself is the cell sheet, not the protective microbial action."
    },
    medbio_expand3_l36_slide_12: {
      3: "Hormonal changes can shift microbial community composition; they do not permanently stop all bacterial reproduction."
    },
    medbio_expand3_l37_slide_01: {
      1: "A host is the organism providing a habitat for a microbe; an antibody is an immune protein, not a host."
    },
    medbio_expand3_l37_slide_02: {
      1: "A pathogen is a disease-causing microorganism; an antibody is a host immune molecule."
    },
    medbio_expand3_l37_slide_12: {
      3: "Entry occurs when a microbe crosses into the host; antibody production is an immune response, not the pathogen's entry step."
    },
    medbio_expand3_l37_slide_14: {
      0: "Invasion and spread involve microbial multiplication and movement into tissues or blood; DNA removal does not define spread."
    },
    medbio_expand3_l37_slide_19: {
      1: "Inflammation can contribute to disease through excessive tissue injury; kidney functions are unrelated to that host-damage mechanism."
    },
    medbio_expand3_l40_slide_01: {
      3: "A reservoir is the place or population where a pathogen normally persists; an antibody is a host defense molecule."
    },
    medbio_expand3_l40_slide_02: {
      0: "A drug tablet is non-living and cannot carry a pathogen between hosts; a vector is a living carrier.",
      1: "A vector is a living carrier that transmits a pathogen; a human antibody is an immune molecule, not a carrier.",
      2: "A tissue biopsy is a diagnostic sample, not a living carrier that transfers a pathogen between hosts."
    },
    medbio_expand3_l40_slide_04: {
      0: "Vaccines can reduce risk but do not prevent every infection; re-emergence means cases rise again after control.",
      2: "A newly identified disease is emerging, whereas re-emergence is a disease returning or increasing after it had been controlled.",
      3: "Re-emergence means cases return or rise after control; lysosome formation is unrelated to infectious-disease patterns."
    },
    medbio_expand3_l40_slide_10: {
      0: "An animal reservoir is a host population where a pathogen persists; a hospital room is an environment for care or isolation, not an animal host.",
      1: "A medicine treats infection; an animal reservoir is the population in which the pathogen normally persists.",
      2: "An antibody is a host defense protein; an animal reservoir is a population that maintains the pathogen."
    },
    medbio_expand3_l40_slide_14: {
      0: "Animal-health work includes testing and vaccination; human antibody production is not an animal-health intervention.",
      1: "Treating drinking water is an environmental-health action; animal-health work includes testing and vaccinating animals.",
      2: "Animal-health diagnosis requires assessing animals; genetic profiles do not replace observation and testing in animals."
    },
    medbio_expand3_l40_slide_15: {
      1: "Environmental infection control includes clean water, sanitation, and vector control; sequencing human genes is not an environmental measure."
    },
    medbio_expand3_l40_slide_16: {
      2: "Sharing surveillance data can reveal unusual cases early; kidney physiology does not explain the value of cross-sector outbreak reporting."
    },
    medbio_expand3_l41_slide_01: {
      2: "DNA, triglycerides, and urea are not the protective immune-molecule group; antibodies, cytokines, and complement participate in defense."
    },
    medbio_expand3_l41_slide_03: {
      1: "Autoimmunity is an immune attack on self tissues; bacterial capsule formation is a microbial trait, not an autoimmune outcome."
    },
    medbio_expand3_l41_slide_05: {
      3: "Innate immunity rapidly recognizes shared microbial patterns; antibody memory belongs to adaptive immunity."
    },
    medbio_expand3_l41_slide_09: {
      3: "Adaptive immunity retains antigen-specific memory, so repeat exposure is usually faster and stronger rather than nonspecific."
    },
    medbio_expand3_l42_slide_01: {
      3: "Innate defenses respond within minutes to hours; they do not wait for antibody production, which is an adaptive response."
    },
    medbio_expand3_l42_slide_04: {
      3: "Intact skin blocks entry as a physical barrier; phagolysosomes digest microbes only after a phagocyte has engulfed them."
    },
    medbio_expand3_l42_slide_05: {
      2: "Airway mucus traps particles and microbes; carrying DNA to ribosomes is not a mucosal barrier function."
    },
    medbio_expand3_l42_slide_06: {
      2: "Cilia move mucus toward the throat for clearance; bacterial capsules protect bacteria and are not part of airway clearance."
    },
    medbio_expand3_l42_slide_10: {
      0: "A phagosome encloses an engulfed microbe; ribosomes make proteins and are not vesicles formed during phagocytosis.",
      1: "An antibody binds an antigen; the membrane vesicle enclosing an engulfed microbe is a phagosome."
    },
    medbio_expand3_l42_slide_11: {
      1: "Phagosome–lysosome fusion creates a phagolysosome; the pathogen is digested rather than converted into an antibody."
    },
    medbio_expand3_l42_slide_16: {
      2: "Residual debris can be released after digestion; phagocytes do not turn that waste into an antibody."
    },
    medbio_expand3_l43_slide_01: {
      1: "An epitope is the antigenic determinant recognized by an antibody; an isotype describes the antibody class."
    },
    medbio_expand3_l43_slide_02: {
      0: "The paratope is part of an antibody's antigen-binding site, not inside the antigen's nucleic acid.",
      1: "Platelets form hemostatic plugs; the paratope is a binding site on an antibody, not on a platelet membrane.",
      2: "The paratope is on the antibody's antigen-binding site; a bacterial capsule is not an antibody structure."
    },
    medbio_expand3_l43_slide_05: {
      2: "MHC genes and other genetic factors can shape antigen responses; bone number is not an immune-response determinant."
    },
    medbio_expand3_l43_slide_06: {
      0: "The antibody hinge provides flexibility between its arms; it does not encode viral DNA.",
      2: "The hinge gives the antibody arms flexibility; removing heavy chains is not its function."
    },
    medbio_expand3_l43_slide_08: {
      2: "A basic Y-shaped antibody has two Fab antigen-binding arms, not one."
    },
    medbio_expand3_l43_slide_10: {
      1: "IgD is mainly a B-cell surface receptor; IgM is the isotype typically secreted as a pentamer.",
      2: "IgE is involved in allergy and parasite defense; IgM is the antibody commonly found as a pentamer."
    },
    medbio_expand3_l43_slide_11: {
      0: "IgD functions mainly as a B-cell receptor; secreted IgA commonly forms dimers.",
      3: "IgE mediates allergic responses and parasite defense; secretory IgA is commonly dimeric."
    },
    medbio_expand3_l43_slide_12: {
      0: "IgA protects mucosal surfaces; IgM is usually the first antibody produced in a primary response.",
      2: "IgE is associated with allergy and parasites; IgM typically appears first in an initial response.",
      3: "IgD acts mainly as a B-cell receptor; IgM is the first major antibody class released in a primary response."
    },
    medbio_expand3_l43_slide_13: {
      2: "Secretory IgA blocks microbial attachment at mucosal surfaces; forming bacterial spores is not an antibody function."
    },
    medbio_expand3_l7_slide_01: {
      2: "Chromatin is DNA associated with histone and non-histone proteins; ribosomal RNA is only one component of ribosomes."
    },
    medbio_expand3_l7_slide_04: {
      2: "The kinetochore assembles at the centromere for spindle attachment; a lysosome digests material and does not attach chromosomes."
    },
    medbio_expand3_l7_slide_10: {
      0: "Human sex determination involves the X and Y chromosomes; chromosomes 1 and 2 are autosomes."
    },
    medbio_expand3_l9_slide_03: {
      1: "A, P, and E label ribosome sites; the cell-cycle checkpoints emphasized here are G1, G2, and mitotic."
    },
    medbio_gap_l25_slide_q7: {
      0: "Astrocytes support the CNS environment; Schwann cells, not astrocytes, form myelin around peripheral axons."
    },
    medbio_gap_l30_slide_q4: {
      0: "tRNA delivers an amino acid to the ribosome; rRNA, not tRNA, forms the ribosome's core."
    },
    medbio_gap_l34_slide_q5: {
      3: "Heterotrophs obtain carbon from organic compounds; nitrogen gas is a nitrogen source, not their main carbon source."
    },
    medbio_gap_l36_slide_q3: {
      3: "Lactobacillus limits pathogen growth by acidifying the local environment; antibody production is an immune function, not its microbial mechanism."
    },
    medbio_gap_l36_slide_q4: {
      3: "Dysbiosis is a community imbalance associated with some disorders; it does not mean every bacterial species disappears."
    },
    medbio_gap_l39_slide_q3: {
      2: "Beta-lactamase acts on beta-lactam antibiotics; antifungal drugs target fungi, not the bacterial resistance mechanism.",
      3: "Beta-lactamase hydrolyzes beta-lactam drugs; it does not convert an antibiotic into an antibody."
    },
    medbio_gap_l39_slide_q4: {
      3: "Resistance genes can move between bacteria on plasmids; antibody production is not a bacterial gene-transfer mechanism."
    },
    medbio_gap_l39_slide_q7: {
      2: "An inhibition zone measures bacterial growth around an antibiotic disk; serum antibody concentration is a different test."
    },
    medbio_gap_l40_slide_q1: {
      1: "Emergence and re-emergence describe disease patterns over time, not whether the pathogen is bacterial or viral."
    },
    medbio_gap_l43_slide_q1: {
      1: "Red-cell blood-group antigens can trigger mismatched transfusion reactions; ribosomal RNA is not a red-cell surface antigen.",
      2: "Mucus proteins are not red-cell blood-group markers; mismatched blood-group antigens on red cells can trigger transfusion reactions.",
      3: "Bacterial pili are microbial attachment structures, not red-cell antigens; blood-group antigens can trigger reactions when mismatched."
    },
    medbio_new_l05_q1: {
      3: "DNA stores hereditary information inside cells; surface glycoproteins, not DNA, commonly mediate cell recognition."
    },
    medbio_new_l05_q8: {
      3: "DNA is a nucleic acid, not a membrane lipid; phospholipids form the bilayer."
    },
    medbio_new_l06_q1: {
      3: "Lysosomes digest macromolecules; glycolysis and many metabolic reactions occur in the cytoplasm."
    },
    medbio_new_l06_q11: {
      1: "The mitochondrial matrix hosts parts of aerobic metabolism; gluconeogenesis occurs mainly in the cytosol."
    },
    medbio_new_l06_q13: {
      0: "Lysosomes hydrolyze cellular material; peroxisomes oxidize toxins and break down hydrogen peroxide."
    },
    medbio_new_l06_q2: {
      0: "Mitochondria make ATP and peroxisomes oxidize substrates; the Golgi cis face receives ER cargo.",
      2: "Peroxisomes perform oxidation and detoxification; the Golgi apparatus receives and modifies ER cargo."
    },
    medbio_new_l06_q23: {
      3: "The endomembrane system makes, modifies, and transports products; cellular DNA synthesis is not its role."
    },
    medbio_new_l06_q27: {
      1: "Ribosomes and nucleoli are not both membrane-bound organelles; mitochondria and peroxisomes each have a membrane.",
      3: "Proteasomes and ribosomes are not membrane-bound; mitochondria and peroxisomes are membrane-bound organelles."
    },
    medbio_new_l06_q29: {
      1: "Tubulin forms microtubules; microfilaments are mainly actin-based and do not form the mitochondrial matrix."
    },
    medbio_new_l06_q5: {
      2: "Lysosomes digest cellular material; mitochondria generate most ATP through oxidative phosphorylation."
    },
    medbio_new_l06_q9: {
      2: "Ribosomes are non-membranous; the nucleus has a double membrane.",
      3: "Lysosomes have a single limiting membrane; the nucleus is enclosed by a double membrane."
    },
    medbio_new_l07_q1: {
      0: "XX cells can recombine between homologous X chromosomes, but “pseudoautosomal region” refers to the shared region specifically on X and Y chromosomes; the question asks about that region.",
      2: "Two Y chromosomes are not a normal homologous sex-chromosome pair; X and Y share pseudoautosomal regions.",
      3: "Chromosomes 21 and 22 are autosomes; the shared pseudoautosomal regions enabling pairing are on X and Y."
    },
    medbio_new_l07_q19: {
      1: "Chromosome analysis needs nucleated cells, not cells exclusively from skin; many tissue sources can provide suitable cells.",
      3: "The collection age is not the requirement; cells need nuclei containing chromosomes to be analyzed."
    },
    medbio_new_l07_q22: {
      0: "G-banding uses trypsin followed by Giemsa stain; DNA replication is not part of the staining sequence."
    },
    medbio_new_l07_q3: {
      2: "Chromosome analysis can reveal abnormalities relevant to recurrent miscarriage or infertility; bacterial identification requires microbiologic testing.",
      3: "Chromosome analysis evaluates chromosome number or structure; serum electrolytes are measured by blood chemistry tests."
    },
    medbio_new_l07_q7: {
      0: "p and q denote chromosome arms; telomeres are the protective structures at the ends of those arms.",
      1: "The q arm is the long arm, not an end-protecting structure; telomeres protect chromosome ends."
    },
    medbio_new_l07_q8: {
      2: "The p and q arms are chromosome segments; spindle microtubules attach through the kinetochore assembled at the centromere.",
      3: "Neither chromosome arm is the spindle attachment site; the kinetochore at the centromere connects to spindle fibers."
    },
    medbio_new_l08_q16: {
      1: "DNA replication occurs in S phase; G2 follows replication and includes synthesis of proteins needed for division."
    },
    medbio_new_l08_q17: {
      1: "G0 is outside the active cycle; DNA replication occurs during S phase, not during this non-cycling state."
    },
    medbio_new_l08_q18: {
      0: "Cell division consists of mitosis and cytokinesis; DNA replication and transcription occur during interphase."
    },
    medbio_new_l08_q19: {
      0: "The centrosome organizes spindle microtubules and poles; DNA replication takes place earlier in S phase."
    },
    medbio_new_l08_q25: {
      2: "Polar and kinetochore fibers act on the spindle during anaphase; they do not replicate DNA or form the nuclear envelope."
    },
    medbio_new_l08_q26: {
      2: "Spindle microtubules grow or shrink by tubulin subunit dynamics; they do not replicate DNA."
    },
    medbio_new_l08_q27: {
      0: "DNA replicates once before meiosis I; meiosis II separates sister chromatids without a second replication.",
      2: "Meiosis has one premeiotic DNA replication followed by two divisions, not a separate replication before each division."
    },
    medbio_new_l08_q35: {
      3: "Prophase II occurs before gametes fuse; fertilization restores diploidy after meiosis is complete."
    },
    medbio_new_l08_q37: {
      2: "DNA replication precedes meiosis I; anaphase II separates sister chromatids."
    },
    medbio_new_l08_q39: {
      1: "Fertilization restores diploidy by fusing haploid gametes; an individual gamete is not diploid and does not double its own chromosome set."
    },
    medbio_new_l08_q6: {
      0: "S-phase replication copies DNA; cytokinesis divides the cytoplasm after nuclear division."
    },
    medbio_new_l08_q41: {
      1: "Random fertilization increases variation by combining different gametes; it does not cause a second round of DNA replication."
    },
    medbio_new_l08_q44: {
      3: "Apoptosis removes cells to balance tissue cell numbers; gametes are produced by meiosis, not programmed cell death."
    },
    medbio_new_l09_q3: {
      3: "Growth signals can regulate checkpoints through receptors and signaling pathways; they do not replace the internal checkpoints that monitor the cycle."
    },
    medbio_new_l09_q4: {
      3: "Checkpoints regulate progression through the cycle; DNA replication is an S-phase event, not the primary purpose of checkpoints."
    },
    medbio_new_l09_slide_q1: {
      3: "Kinetochores and centromeres are chromosome structures involved in mitosis; growth factors and hormones are the external cycle regulators."
    },
    medbio_new_l09_slide_q2: {
      1: "p53 can halt progression and support repair; repeated DNA replication would propagate damage rather than protect the cell."
    },
    medbio_new_l09_slide_q7: {
      2: "External signaling proceeds from receptor activation to intracellular transduction and gene regulation; DNA replication and receptor destruction are not that pathway."
    },
    medbio_new_l10_slide_q3: {
      3: "Oogenesis yields one functional ovum; the other meiotic products are polar bodies, not four ova."
    },
    medbio_new_l11_q2: {
      2: "Hematoxylin colors acidic structures blue-purple; it is not the reagent used to remove water from tissue."
    },
    medbio_new_l11_slide_q3: {
      1: "Normal histology provides a reference for recognizing abnormalities; microscopy is still needed to examine tissue structure."
    },
    medbio_new_l12_q10: {
      0: "Intestinal epithelium is not the typical location of stratified cuboidal tissue; sweat-gland ducts are a common site."
    },
    medbio_new_l13_q1: {
      3: "Connective-tissue extracellular matrix consists of fibers and ground substance; DNA and histones make chromatin."
    },
    medbio_new_l13_slide_q17: {
      3: "Red blood cells transport oxygen and are not antibody-secreting cells; they are biconcave and lack a nucleus when mature."
    },
    medbio_new_l14_slide_q4: {
      1: "Intervertebral discs, pubic symphysis, and menisci contain fibrocartilage; hyaline cartilage is found at articular surfaces and in the nose and airways."
    },
    medbio_new_l14_slide_q6: {
      0: "Fibrocartilage is found in discs, symphysis, and menisci; nose and tracheal rings are classic hyaline-cartilage sites."
    },
    medbio_new_l15_slide_q2: {
      2: "Bone provides support, protection, attachment, mineral storage, and marrow; fat storage and insulation alone do not describe its major roles."
    },
    medbio_new_l15_slide_q6: {
      2: "Osteoporosis weakens bone through loss of bone mass/mineralization; epithelial-junction inflammation is not its cause."
    },
    medbio_new_l16_slide_q7: {
      2: "Platelets are cell fragments derived from marrow megakaryocytes; antibody-secreting cells are plasma cells."
    },
    medbio_new_l17_q6: {
      3: "A sarcomere is the repeating contractile unit of a muscle fiber; an osteon is a structural unit of compact bone."
    },
    medbio_new_l18_slide_q10: {
      0: "Conscious sensation is processed in the brain and motor output can activate muscle or glands; spinal nerves do not produce antibodies."
    },
    medbio_new_l19_q2: {
      2: "Adipocytes store lipids; melanocytes synthesize melanin that contributes to pigmentation and UV protection.",
      3: "Osteocytes maintain bone matrix; melanocytes produce melanin in the epidermis for pigmentation and UV protection."
    },
    medbio_new_l20_slide_q3: {
      1: "Acne involves inflammation around sebaceous glands, often influenced by hormones; a nail-bed infection is a different condition."
    },
    medbio_new_l21_q6: {
      2: "Calcium binding to troponin exposes actin sites for myosin and enables contraction; it does not dissolve the sarcomere."
    },
    medbio_new_l21_q9: {
      1: "Calcium binds troponin to permit actin–myosin interaction; sodium mainly supports membrane depolarization.",
      2: "Calcium triggers the contractile interaction with troponin; potassium mainly helps establish resting membrane potential.",
      3: "Calcium initiates the contractile response; chloride contributes to electrical and osmotic balance rather than triggering sarcomere contraction."
    },
    medbio_new_l22_q11: {
      2: "The respiratory system exchanges oxygen and carbon dioxide; hormone production is primarily an endocrine-system function."
    },
    medbio_new_l22_q5: {
      1: "Quiet inspiration is driven chiefly by the diaphragm and external intercostals; internal intercostals and abdominal muscles are recruited mainly for forced expiration."
    },
    medbio_new_l22_slide_q4: {
      2: "Respiratory functions include airway defense, smell, speech, and acid–base support; blood clotting and antibody secretion are not its listed secondary roles."
    },
    medbio_new_l23_q20: {
      0: "Lipase digests triglycerides; pepsin is the stomach protease that begins protein digestion."
    },
    medbio_new_l23_q21: {
      1: "Lipase digests fats; amylase begins starch digestion."
    },
    medbio_new_l23_slide_q1: {
      0: "Alveoli exchange gases and villi increase intestinal absorptive area; salivary glands are made of secretory acini and ducts.",
      2: "Nephrons and glomeruli are kidney structures for urine formation, not salivary-gland components; salivary glands contain acini and ducts.",
      3: "Intestinal crypts and bone osteons are not salivary-gland units; salivary glands are organized into acini and ducts."
    },
    medbio_new_l25_q2: {
      2: "Afferent pathways carry sensory information toward the CNS; muscle-to-bone attachment describes a tendon."
    },
    medbio_new_l26_q6: {
      1: "Stereognosis is recognizing an object by touch; sensory adaptation is reduced sensitivity during a sustained stimulus."
    },
    medbio_new_l26_q7: {
      3: "Perception interprets and gives meaning to sensory input; adaptation is the reduced response to an unchanged stimulus."
    },
    medbio_new_l27_q10: {
      0: "Negative feedback reduces the initiating stimulus; continuous amplification is positive feedback.",
      1: "Negative feedback limits secretion to maintain homeostasis; it does not hold a hormone at maximum output."
    },
    medbio_new_l27_q14: {
      0: "PTH raises blood calcium and promotes bone resorption; stimulating osteoblasts to lower calcium would have the opposite effect."
    },
    medbio_new_l27_q6: {
      1: "Growth hormone is a peptide, whereas cortisol is a steroid derived from cholesterol."
    },
    medbio_new_l28_q8: {
      3: "Leydig cells produce testosterone in the testes; chondrocytes maintain cartilage."
    },
    medbio_new_l28_slide_q9: {
      1: "Seminal-vesicle fluid supplies nutrients to sperm; meiosis produces haploid cells and does not describe that glandular secretion."
    },
    medbio_new_l29_q3: {
      1: "Semiconservative replication leaves one parental strand in each new DNA molecule; both strands are not newly synthesized."
    },
    medbio_new_l29_q7: {
      1: "DNA has two antiparallel strands; it is not single-stranded."
    },
    medbio_new_l29_q8: {
      1: "Topoisomerase relieves DNA twisting and supercoiling; ligase seals backbone breaks."
    },
    medbio_new_l29_slide_q1: {
      0: "G1 is growth before DNA synthesis; replication occurs in S phase.",
      2: "G2 follows DNA synthesis and prepares for mitosis; the replication phase is S."
    },
    medbio_new_l29_slide_q2: {
      0: "Helicase unwinds DNA; primase makes short RNA primers to initiate new-strand synthesis.",
      3: "Primase makes RNA primers; it does not remove parental DNA strands."
    },
    medbio_new_l30_q7: {
      1: "mRNA carries the coding message to a ribosome; rRNA forms ribosomal structure rather than serving as the message."
    },
    medbio_new_l32_q11: {
      3: "Improved food quality is the category for changes to food properties; disease-combat applications are a separate heading."
    },
    medbio_new_l32_q12: {
      3: "Food is the second listed category for engineered bacteria; disease-combat applications are a separate category."
    },
    medbio_new_l32_q13: {
      1: "Gene pharming uses transgenic animals to produce pharmaceutical products; disease control is a different application category."
    },
    medbio_new_l32_q14: {
      3: "DNA polymerase extends primers to copy DNA in PCR; ligase joins DNA fragments rather than synthesizing the new strand."
    },
    medbio_new_l32_q15: {
      3: "Cas9 is a nuclease that cuts target DNA; ligase joins DNA ends instead of cutting them."
    },
    medbio_new_l32_q16: {
      2: "PCR amplifies viral nucleic acid directly; culture requires viable virus to replicate in cells and is less sensitive for tiny amounts."
    },
    medbio_new_l32_q5: {
      1: "Guide RNA base-pairs with the selected DNA target to direct Cas9; ligase seals DNA breaks and does not choose the target.",
      2: "Antibodies recognize antigens in immune responses; guide RNA base-pairs with a chosen DNA sequence to direct Cas9.",
      3: "A ribosome synthesizes protein during translation; guide RNA directs Cas9 to DNA rather than making the target protein."
    },
    medbio_new_l32_q8: {
      2: "Engineered animals can be used for food, disease-related applications, gene pharming, and research; bacterial antibiotics are not the listed animal-product set.",
      3: "PCR and sequencing are methods, not the four application categories for engineered animals listed in the product table."
    },
    medbio_new_l32_slide_q1: {
      2: "Restriction enzymes cut DNA at specific recognition sites; guide RNA directs Cas9 to a target without performing the restriction-enzyme cut.",
      3: "DNA ligase seals compatible DNA ends after cutting; restriction enzymes create the ends and do not seal them."
    },
    medbio_new_l34_q11: {
      1: "Acidophiles prefer low pH, so 8–10.5 is too alkaline; neutrophiles grow near neutral pH.",
      2: "Alkaliphiles prefer high pH, so 0–5.5 is too acidic; the stated neutrophile range is near neutral.",
      3: "Neutrophiles prefer near-neutral pH; 0–2 is extremely acidic."
    },
    medbio_new_l34_q12: {
      2: "Psychrophiles grow best in cold conditions; 20–40°C is in the mesophile range rather than the stated cold-adapted range.",
      3: "Hyperthermophiles prefer extreme heat; organisms growing at or below 15°C are psychrophiles."
    },
    medbio_new_l34_q19: {
      3: "Autotrophs use carbon dioxide as their major carbon source; an alveolus is a lung air sac and supplies no microbial carbon classification."
    },
    medbio_new_l36_q4: {
      2: "Dysbiosis describes an altered microbial community; antibodies are immune proteins and do not define microbiota imbalance."
    },
    medbio_new_l37_q3: {
      1: "E. coli remains a bacterium when it reaches the urinary tract; it can cause an opportunistic infection at a new body site."
    },
    medbio_new_l37_q8: {
      1: "Ribosomes synthesize proteins; a bacterial capsule can reduce phagocytosis and is the virulence factor asked for."
    },
    medbio_new_l39_q3: {
      2: "Penicillins and cephalosporins inhibit bacterial peptidoglycan synthesis; fungal ergosterol is targeted by antifungals.",
      3: "Beta-lactams target bacterial cell-wall synthesis, not human DNA replication."
    },
    medbio_new_l39_q7: {
      2: "Kirby–Bauer measures bacterial inhibition around antibiotic disks; serum antibody concentration is unrelated to susceptibility.",
      3: "The inhibition-zone diameter reflects susceptibility; generation time is not what the disk-diffusion test measures."
    },
    medbio_new_l39_q8: {
      1: "Unnecessary broad-spectrum use can select resistance and disrupt normal microbiota; it does not improve diagnostic accuracy.",
      2: "Antibiotics do not prevent all future infections; unnecessary broad-spectrum use can select resistance and disrupt normal microbiota.",
      3: "Broad-spectrum exposure can select resistant bacteria and disrupt normal microbiota; it does not make bacterial targets more specific."
    },
    medbio_new_l42_q6: {
      1: "B cells belong to adaptive immunity and can make antibodies; complement is part of the innate defense system."
    },
    medbio_new_l43_q13: {
      0: "IgA protects mucosal surfaces; IgG is the isotype abundant in blood and able to cross the placenta.",
      1: "IgD mainly serves as a B-cell receptor; circulating maternal IgG crosses the placenta.",
      2: "IgE is associated with allergy and parasite defense; IgG is abundant in blood and crosses the placenta."
    },
    medbio_new_l43_q14: {
      1: "IgD is mainly a B-cell receptor; secretions such as tears, saliva, and milk contain prominent IgA.",
      2: "IgE mediates allergy and parasite responses; IgA is the isotype prominent in mucosal secretions."
    },
    medbio_new_l43_q15: {
      0: "IgA protects mucosal surfaces; pentameric IgM is especially effective at agglutination and complement activation.",
      1: "IgD is mainly a B-cell receptor; IgM is the pentamer that strongly agglutinates and activates complement.",
      3: "IgE mediates allergy and parasite defense; IgM is the pentamer associated with strong agglutination and complement activation."
    },
    medbio_new_l43_q16: {
      2: "IgE is associated with allergy and parasites; IgD is an immunoglobulin receptor on B cells.",
      3: "IgA is secreted at mucosal surfaces; IgD serves as a B-cell surface receptor."
    },
    medbio_new_l43_q17: {
      3: "IgD is mainly a B-cell receptor; IgE mediates allergic responses and defense against parasites."
    },
    medbio_new_l43_q20: {
      0: "IgA is prominent at mucosal surfaces; IgM is usually the first antibody produced in an acute primary response.",
      1: "IgE is associated with allergy and parasites; IgM generally appears first in an acute primary response."
    },
    medbio_new_l43_q23: {
      0: "IgA is mainly a mucosal antibody; IgG is associated with long-term immunity and past exposure.",
      3: "IgE is involved in allergy and parasite defense; IgG commonly persists after infection and supports long-term immunity."
    },
    medbio_new_l44_q2: {
      3: "An immunogen is a substance that elicits an adaptive response; transferred placental antibody is a passive immune product, not an immunogen."
    },
    medbio_new_l44_q4: {
      1: "Vaccination induces the recipient's own antibody response (active immunity); natural passive immunity transfers maternal antibodies.",
      3: "Injected antibody is artificial passive immunity; the question asks natural passive transfer from mother to infant."
    },
    medbio_new_l44_q6: {
      3: "Memory lymphocytes persist after vaccination and respond on re-exposure; kidney functions do not explain the faster secondary immune response."
    },
    medbio_new_l44_q7: {
      2: "Whole-organism vaccines use live-attenuated or inactivated pathogens; antibody products provide antibodies rather than whole organisms."
    },
    medbio_pad_l06_1: {
      1: "Ribosomes synthesize proteins; intermediate filaments resist mechanical stress and help stabilize cell structure."
    },
    medbio_pad_l08_1: {
      2: "Anaphase I separates homologous chromosomes; replicated DNA strands within a chromatid are not the units moving apart at that stage."
    },
    medbio_pad_l11_1: {
      3: "Eosin stains cytoplasm and many extracellular proteins pink; DNA is not the eosin-stained component asked for."
    },
    medbio_pad_l22_1: {
      3: "The diaphragm contracts and descends during quiet inspiration; it is not inactive while abdominal muscles drive the breath."
    },
    medbio_pad_l26_1: {
      2: "Fingertip precision comes from dense receptors and small receptive fields; sensory adaptation is not the reason for better two-point discrimination."
    },
    medbio_pad_l39_1: {
      1: "Beta-lactams inhibit bacterial peptidoglycan synthesis, not human ribosomes; they act on the bacterial cell wall.",
      2: "Beta-lactams block bacterial peptidoglycan synthesis; fungal ergosterol is a target of antifungal drugs.",
      3: "Beta-lactams inhibit bacterial cell-wall synthesis; preventing viral attachment is an antiviral mechanism, not their action."
    },
    medbio_pad_l44_1: {
      1: "IgE is associated with allergy and parasite defense; IgA in breast milk helps protect the infant's mucosal surfaces.",
      3: "IgD mainly serves as a B-cell receptor; breast milk transfers secretory IgA for mucosal protection."
    },
    medbio_popcorn_l26_3: {
      0: "The autonomic system controls involuntary smooth muscle and glands; voluntary skeletal-muscle control is somatic."
    },
    medbio_tutorial2_l30_q7: {
      3: "Eukaryotic mRNA is transcribed in the nucleus; lysosomes digest cellular material rather than make transcripts."
    },
    medbio_tutorial2_l31_q8: {
      0: "Translation begins at AUG, so the upstream CCA is not part of the translated reading frame.",
      2: "The codon UUU specifies phenylalanine; leucine is encoded by different codons."
    },
    medbio_user_doctor_l39_q3: {
      2: "The 30S subunit is targeted by tetracyclines and aminoglycosides; macrolides and clindamycin bind the 50S subunit."
    },
    medbio_user_doctor_l39_q6: {
      1: "Polymyxins disrupt bacterial membranes; 30S inhibition is the mechanism of tetracyclines and aminoglycosides."
    },
    medbio_user_doctor_l41_q6: {
      0: "Macrophages are important phagocytes, especially in tissues; neutrophils are the most common circulating white cell and rapid first responders."
    },
    medbio_pad_l05_2: {
      0: "Simple diffusion moves particles down their concentration gradient without energy; moving against a gradient requires active transport.",
      1: "Osmosis is water movement across a selectively permeable membrane; it does not move a solute against its concentration gradient.",
      3: "Facilitated diffusion uses channels or carriers but still moves down a gradient without energy; active transport moves against a gradient."
    },
    medbio_new_l07_q12: {
      1: "This reverses the definitions: sperm and eggs are gametes, while somatic cells are the other body cells.",
      2: "Reproductive cells are gametes; somatic cells make up the non-reproductive tissues of the body.",
      3: "Gametes and somatic cells are different: gametes are reproductive cells, while somatic cells are the rest of the body's cells."
    },
    medbio_new_l07_q13: {
      0: "This reverses the chromosome and pair counts: a typical human cell has 46 chromosomes arranged in 23 pairs.",
      1: "Chromosome number and morphology vary among species; the human count is 46 chromosomes in 23 pairs.",
      3: "Forty-six pairs would mean 92 chromosomes; human somatic cells normally contain 46 chromosomes total."
    },
    medbio_new_l07_q14: {
      0: "The counts are reversed and inflated: humans have 44 autosomes (22 pairs) and two sex chromosomes, not 22 autosomes plus 44 sex-chromosome pairs.",
      2: "Two of the 46 chromosomes are sex chromosomes, so not all 46 are autosomes.",
      3: "Humans have 22 autosome pairs, not 44 pairs; the other pair is the sex chromosomes."
    },
    medbio_new_l07_q15: {
      0: "SRY is on the Y chromosome and is not the X-linked pseudoautosomal gene described here.",
      1: "A telomere repeat protects a chromosome end; it is not the Y-linked gene that initiates testes development.",
      3: "The centromere is a chromosome region involved in kinetochore formation and segregation, not the testes-determining gene."
    },
    medbio_new_l07_q16: {
      1: "This swaps the arm names: p is the short arm and q is the long arm.",
      2: "A chromosome has two named arms: p is the short arm, while q is the long arm.",
      3: "Chromosomes have p and q arms; the p arm is short and the q arm is long."
    },
    medbio_new_l07_q21: {
      0: "Banding patterns reveal chromosome identity and structure; they are not a measurement of cell volume.",
      1: "ATP production is assessed by metabolic measurements, while chromosome banding identifies chromosomes and helps match homologues.",
      2: "Protein synthesis is not measured by chromosome banding; the band pattern is used to identify chromosomes and pair homologues."
    },
    medbio_expand3_l7_slide_09: {
      1: "Twenty-three pairs includes the one sex-chromosome pair; humans have 22 autosome pairs.",
      2: "One pair refers to the sex chromosomes, not all autosomes; there are 22 autosome pairs.",
      3: "Forty-six is the number of chromosomes, not chromosome pairs; 44 autosomes make 22 pairs."
    },
    medbio_new_l08_q20: {
      0: "This starts at metaphase and places prometaphase after telophase; the order is prophase, prometaphase, metaphase, anaphase, then telophase.",
      1: "Anaphase cannot precede prometaphase, and telophase is not followed by metaphase; the stages progress in the stated correct order.",
      3: "This puts telophase before the earlier mitotic stages; mitosis proceeds from prophase through prometaphase, metaphase, anaphase, and telophase."
    },
    medbio_new_l08_q42: {
      1: "Nondisjunction is failed chromosome separation, the opposite of normal separation into gametes.",
      2: "Meiosis normally produces haploid gametes; nondisjunction can leave them with an extra or missing chromosome rather than a normal complement.",
      3: "A change in cell size does not describe nondisjunction; nondisjunction is an error in chromosome separation that changes chromosome number."
    },
    medbio_new_l11_slide_q7: {
      1: "Fixation preserves and supports tissue; it does not increase the tissue's water content.",
      2: "Routine fixed tissue can be examined by light microscopy; stabilization is needed because soft tissue deforms during sectioning.",
      3: "Fixation preserves tissue structure but kills the cells; it does not create a living culture."
    },
    medbio_new_l11_slide_q13: {
      1: "Removing paraffin from a cut section is deparaffinization; clearing occurs earlier, replacing alcohol with a paraffin-compatible solvent.",
      2: "A microtome cuts thin sections from the embedded block; clearing is the earlier solvent-exchange step.",
      3: "Hematoxylin is applied during staining after sections are cut; clearing replaces alcohol before paraffin embedding."
    },
    medbio_new_l11_slide_q14: {
      0: "Dehydration removes water before clearing and embedding; it is not the step in which molten wax fills the tissue.",
      1: "A microtome cuts the hardened block; it does not stain tissue, and staining follows sectioning.",
      2: "During clearing, xylene replaces alcohol; during embedding, paraffin replaces the clearing agent and supports the tissue."
    },
    medbio_expand2_l11_slide_08: {
      0: "Staining and microtomy happen after embedding; preparation starts with fixation, then dehydration, clearing, and embedding.",
      2: "Clearing cannot precede fixation, and staining is a later step after sectioning; the early sequence is fixation, dehydration, clearing, embedding.",
      3: "Embedding is not first: tissue must be fixed, dehydrated, and cleared before paraffin can infiltrate it."
    },
    medbio_new_l11_q5: {
      1: "Transmission electron microscopy shows internal ultrastructure in thin sections; scanning electron microscopy images the specimen's surface in 3D.",
      2: "Atomic force microscopy maps surface topography with a probe, not the electron-beam surface imaging meant by scanning electron microscopy.",
      3: "Confocal microscopy builds optical sections and can reconstruct depth; scanning electron microscopy is the technique specifically used for a 3D surface view."
    },
    medbio_new_l11_q6: {
      0: "Clearing must follow dehydration, not precede it; the correct order is fixation, dehydration, clearing, embedding, microtomy, staining, mounting.",
      1: "Fixation comes before dehydration so tissue structure is preserved before water is removed; this sequence fixes tissue too late.",
      3: "Embedding follows fixation, dehydration, and clearing; mounting is the final step after sectioning and staining."
    },
    medbio_pad_l12_1: {
      1: "Epithelium is avascular; vessels in the underlying connective tissue supply it by diffusion across the basement membrane.",
      2: "The basement membrane supports the basal side of epithelium; the apical surface is the free surface facing a lumen or exterior.",
      3: "Epithelial cells produce their own nuclei; the basement membrane is extracellular support and does not make cell structures."
    },
    medbio_new_l12_q7: {
      0: "Epithelia are closely packed but avascular; underlying connective tissue, not the epithelium, contains blood vessels.",
      2: "This option is wrong on both features: epithelial cells are tightly packed and the tissue lacks blood vessels.",
      3: "Epithelial cells are tightly packed, not loose; their close arrangement forms continuous coverings and linings."
    },
    medbio_new_l12_q9: {
      0: "Destruction of the basement membrane disrupts epithelial support and polarity; connective-tissue atrophy is not the defining direct effect.",
      1: "Basement-membrane loss does not mean connective tissue rapidly proliferates; it removes support and polarity cues for the epithelium.",
      2: "Epithelium remains avascular even when the basement membrane is damaged; the direct consequence asked here is loss of epithelial polarity."
    },
    medbio_new_l12_q11: {
      0: "Barrett's esophagus replaces normal squamous epithelium with columnar epithelium; this option reverses that direction.",
      1: "Barrett's change is from squamous to columnar epithelium, not from cuboidal to columnar.",
      2: "The metaplasia in Barrett's esophagus is squamous-to-columnar, not squamous-to-cuboidal."
    },
    medbio_expand2_l8_slide_01: {
      1: "Mitosis normally gives both daughter nuclei the same genetic material, not unrelated chromosome sets.",
      2: "Mitosis preserves the mother cell's chromosome number; halving it occurs in meiosis to form gametes.",
      3: "Mitosis copies chromosomes from both parental homologues; daughter nuclei do not contain only paternal chromosomes."
    },
    medbio_expand3_l9_slide_12: {
      0: "The G2 checkpoint verifies completed, intact DNA before mitosis; it does not require chromosomes to be absent.",
      2: "Saliva production is unrelated to the G2 checkpoint, which checks DNA replication and damage before mitosis.",
      3: "Entry into the bloodstream is not assessed by the G2 checkpoint; it verifies DNA before the cell enters mitosis."
    },
    medbio_pad_l09_1: {
      0: "G1 occurs before DNA synthesis and checks growth conditions and DNA integrity; G2 checks completed replication before mitosis.",
      2: "Cytokinesis divides the cytoplasm after nuclear division; the G2 checkpoint acts before mitosis to assess replicated DNA.",
      3: "G0 is a non-dividing state, not the pre-mitotic checkpoint that checks DNA replication and damage."
    },
    medbio_new_l09_q6: {
      0: "G2 checks DNA replication before mitosis; spindle attachment and chromosome alignment are checked later by the M checkpoint.",
      1: "G1 checks readiness before DNA replication; the M checkpoint verifies chromosome attachment and alignment before anaphase.",
      2: "G0 is a non-dividing state rather than a spindle checkpoint; the M checkpoint checks alignment before anaphase."
    },
    medbio_new_l10_q8: {
      0: "Primary spermatocytes enter meiosis I; meiosis II later produces spermatids from secondary spermatocytes.",
      2: "Spermatogonia are the germ-cell precursors before meiosis, not the direct products of meiosis II.",
      3: "A zygote forms when gametes fuse at fertilization; meiosis II in spermatogenesis produces spermatids."
    },
    medbio_new_l10_slide_q5: {
      0: "This reverses the order: spermatogonia precede primary spermatocytes, and spermatids mature into spermatozoa.",
      2: "This places the later spermatid before the primary spermatocyte and spermatogonium; spermatogenesis proceeds from spermatogonia toward spermatozoa.",
      3: "Secondary spermatocytes arise after primary spermatocytes, not before them; spermatogonia are the earliest listed stage."
    },
    medbio_new_l10_slide_q9: {
      0: "Ovarian reserve declines with age rather than increasing.",
      2: "The primary-oocyte supply is established before birth and decreases over time; puberty does not add new primary oocytes.",
      3: "Meiosis II is completed by an oocyte only after fertilization, not in every oocyte at puberty."
    },
    medbio_new_l10_q14: {
      0: "Gametogenesis reduces the chromosome complement to haploid; fertilization later restores diploidy.",
      1: "Somatic-cell division produces body cells; gametogenesis instead forms haploid reproductive cells.",
      3: "Diploidy is restored when gametes fuse at fertilization; gametogenesis produces the haploid gametes first."
    },
    medbio_new_l10_q17: {
      0: "Oogenesis yields one functional ovum plus polar bodies, not four functional gametes; spermatogenesis yields four sperm.",
      1: "This reverses the outcomes: oogenesis produces one functional ovum, while spermatogenesis produces four functional sperm.",
      3: "Oogenesis does not produce two functional ova, and spermatogenesis does not yield only two functional sperm."
    },
    medbio_new_l11_q3: {
      1: "Scanning electron microscopy images specimen surfaces in 3D; routine teaching slides are commonly viewed with a light compound microscope.",
      2: "Transmission electron microscopy resolves internal ultrastructure in thin sections, not ordinary teaching slides.",
      3: "X-ray microscopy is not the routine method for teaching histology slides; a light compound microscope is commonly used."
    },
    medbio_new_l13_q4: {
      0: "Areolar tissue is loose connective tissue that supports and binds; adipose tissue specializes in fat storage, cushioning, and insulation.",
      2: "Dense regular tissue has aligned collagen for tensile strength, as in tendons; adipose tissue stores fat and cushions organs.",
      3: "Reticular cartilage is not a cartilage type; cartilage supports tissue, while adipose tissue stores fat and insulates."
    },
    medbio_new_l13_slide_q8: {
      0: "Blood and lymph are fluid connective tissues; fibrous connective tissue is classified as loose or dense.",
      1: "Bone and cartilage are supportive connective tissues, not fibrous tissue; tendons are dense fibrous tissue, not fluid tissue.",
      2: "Connective tissue also includes fibrous and fluid forms; bone and cartilage are only the supportive category."
    },
    medbio_new_l13_q9: {
      0: "Muscle attaches to bone through a tendon; a ligament connects bone to bone.",
      1: "Muscles generate force and may attach through tendons; ligaments stabilize joints by joining bones.",
      2: "A tendon connects muscle to bone; a ligament connects bone to bone."
    },
    medbio_new_l14_q5: {
      1: "Hyaline cartilage supports joint surfaces and other structures; the flexible cartilage of the external ear and epiglottis is elastic.",
      2: "Fibrocartilage resists compression and tensile stress, as in discs; elastic cartilage bends and recoils in the ear and epiglottis.",
      3: "Articular cartilage is hyaline cartilage covering joint surfaces; it is not the elastic cartilage of the ear and epiglottis."
    },
    medbio_new_l15_q2: {
      1: "A chondrocyte is a mature cartilage cell in a lacuna; an osteon is the organized structural unit of compact bone.",
      2: "A trabecula is a strut or plate of spongy bone; an osteon is the concentric unit of compact bone.",
      3: "An osteoclast resorbs bone; an osteon is a structural arrangement of bone matrix around a central canal."
    },
    medbio_new_l15_slide_q1: {
      1: "Elastin provides stretch and recoil, while mineral salts—not elastin—give bone hardness and rigidity.",
      2: "Ground substance is part of the matrix but does not provide all bone strength; collagen resists tension and mineral salts add hardness.",
      3: "Keratin is a structural protein of epidermal derivatives; bone rigidity comes mainly from mineral salts, while collagen provides tensile strength."
    },
    medbio_new_l15_slide_q10: {
      0: "Sodium and chloride are major fluid electrolytes, not the principal minerals stored in bone; bone stores calcium and phosphorus.",
      2: "Iron is used in heme and iodine in thyroid hormones; the mineral pair stored in bone is calcium and phosphorus.",
      3: "Potassium and magnesium have other physiological roles; the lecture's principal bone mineral reserve is calcium and phosphorus."
    },
    medbio_expand3_l15_slide_01: {
      1: "Blood is fluid connective tissue with a liquid matrix; bone is a calcified, rigid supportive connective tissue.",
      2: "Epithelium covers and lines surfaces; bone is connective tissue with a mineralized extracellular matrix.",
      3: "Nervous tissue conducts signals; bone is rigid, calcified connective tissue that supports and protects."
    },
    medbio_expand3_l15_slide_14: {
      0: "The shaft is the diaphysis; the epiphysis is an end of a long bone.",
      1: "The vessel-containing channel is the central canal of an osteon; an epiphysis is a long-bone end.",
      2: "A cartilage cell is a chondrocyte; an epiphysis is the end region of a long bone."
    },
    medbio_new_l15_q5: {
      0: "Osteoblasts form new bone matrix; osteoclasts resorb bone, while osteocytes maintain it.",
      1: "Osteoclasts resorb bone; osteoblasts synthesize the organic matrix.",
      2: "Chondrocytes maintain cartilage, not bone; osteocytes maintain existing bone matrix."
    },
    medbio_new_l15_q6: {
      1: "Cancellous bone is trabecular and is common within bone ends; the long-bone diaphysis is primarily compact bone.",
      2: "Spongy bone is another name for cancellous bone, not the compact cortex that forms most of the diaphysis.",
      3: "Flat describes a bone shape, not the tissue type in the shaft; the diaphysis is primarily compact bone."
    },
    medbio_new_l15_q8: {
      0: "Osteoblasts deposit matrix and incorporate calcium into bone; osteoclast resorption releases stored calcium into blood.",
      2: "Collagen synthesis supports matrix formation but does not directly release stored calcium; osteoclasts raise blood calcium by resorbing bone.",
      3: "Mineralization deposits calcium into osteoid and bone; resorption by osteoclasts releases calcium into the blood."
    },
    medbio_new_l16_slide_q4: {
      0: "This reverses the terms: anemia is reduced red cells or hemoglobin, while pallor is visible paleness.",
      1: "Anemia is a blood condition and pallor is a visible sign; they are related but not identical terms.",
      2: "Pallor can accompany anemia but is not proof of it; other causes can also make skin appear pale."
    },
    medbio_new_l19_slide_q1: {
      1: "The area and body-weight fraction are both too low; the lecture gives about 1.8 m² and nearly 15%.",
      2: "Both figures greatly overstate skin size and mass; the lecture gives about 1.8 m² and nearly 15% of body weight.",
      3: "The area is close to the stated value, but 1.5% is too low; the lecture says skin is nearly 15% of body weight."
    },
    medbio_new_l19_slide_q8: {
      0: "This swaps the colors: carotene contributes yellow-orange tones, while dermal hemoglobin contributes pink or red.",
      1: "Melanin is important but not the only pigment affecting appearance; carotene and dermal blood also contribute color.",
      2: "Keratin is a structural protein, not the yellow pigment; carotene contributes yellow-orange tones and hemoglobin pink or red."
    },
    medbio_expand3_l19_slide_08: {
      0: "Sunlight stimulates melanin production; it does not stop melanocytes from functioning in everyone.",
      2: "UV exposure does not permanently destroy all melanin; it stimulates additional melanin production.",
      3: "Melanin remains a pigment made by melanocytes; it does not convert into hemoglobin after sun exposure."
    },
    medbio_pad_l20_1: {
      1: "Eccrine glands secrete watery sweat for thermoregulation; sebaceous glands produce oily sebum.",
      2: "Lacrimal glands make tears for the eye; sebaceous glands release sebum into hair follicles.",
      3: "Mammary glands produce milk; sebaceous glands secrete oily sebum that lubricates skin and hair."
    },
    medbio_new_l20_q4: {
      0: "Loose connective tissue is common in the papillary dermis, but the dermis is chiefly dense connective tissue that provides tensile strength.",
      1: "Specialized connective tissues include bone, cartilage, and blood; the dermis is proper connective tissue, mainly dense.",
      2: "Adipose tissue may occur beneath the dermis, but the dermis itself is chiefly dense proper connective tissue."
    },
    medbio_new_l21_slide_q3: {
      0: "Arteries carry blood away from the heart, capillaries exchange materials, and veins return blood; this option swaps all three roles.",
      1: "Veins return blood toward the heart and capillaries exchange materials; they do not both carry blood away or store it.",
      3: "Arteries carry blood away and veins return it; capillaries are exchange vessels, not the route carrying blood from heart to body."
    },
    medbio_expand3_l21_slide_07: {
      0: "The pulmonary valve guards the right-ventricular outflow to the pulmonary trunk; the mitral valve is the left atrioventricular valve.",
      1: "The aortic valve is between the left ventricle and aorta; the mitral valve is between the left atrium and ventricle.",
      3: "The tricuspid valve is the right atrioventricular valve; the mitral valve separates the left atrium and ventricle."
    },
    medbio_expand3_l21_slide_19: {
      0: "Sodium binding to collagen is not the trigger for cardiac sarcomere contraction; calcium binds troponin to permit actin–myosin interaction.",
      1: "Potassium entering an alveolus is unrelated to cardiac muscle; calcium binding troponin initiates contraction at the sarcomere.",
      3: "Hemoglobin binds oxygen for transport; cardiac contraction is initiated when calcium binds troponin."
    },
    medbio_new_l21_q13: {
      0: "The aorta carries blood away from the heart to the systemic circulation; the vena cava returns blood toward the heart.",
      1: "The pulmonary artery carries blood away from the right ventricle to the lungs; the vena cava returns systemic blood to the heart.",
      3: "Coronary arteries supply the heart muscle; the vena cava returns blood from the body to the right atrium."
    },
    medbio_popcorn_l21_1: {
      0: "The parasympathetic system is not the main driver of systemic vasoconstriction; sympathetic activity constricts many vessels.",
      1: "The central nervous system includes control centers, but the autonomic division that commonly causes vasoconstriction is sympathetic.",
      3: "The enteric system regulates gastrointestinal activity; sympathetic output causes vasoconstriction in many systemic vessels."
    },
    medbio_new_l22_q1: {
      1: "This reverses airflow: air moves from the trachea through bronchi and bronchioles to alveoli, not from alveoli back toward the trachea.",
      2: "Bronchioles branch from bronchi after the trachea; they do not precede the trachea or place alveoli before bronchi.",
      3: "Alveoli are the gas-exchange endpoint, reached after bronchi and bronchioles; they do not come directly after the trachea."
    },
    medbio_new_l22_q6: {
      1: "Positive alveolar pressure drives air out; during inspiration it falls slightly below atmospheric pressure so air enters.",
      2: "Alveolar pressure is not positive throughout inspiration; it becomes slightly negative relative to atmosphere to draw air in.",
      3: "Intrapleural pressure is normally more negative than alveolar pressure; the two pressures are not equal during inspiration."
    },
    medbio_new_l22_q8: {
      1: "Intrapleural pressure is normally negative, not positive, during quiet breathing.",
      2: "Alveolar pressure changes around atmospheric pressure to move air; intrapleural pressure remains more negative and is not equal to it.",
      3: "Intrapleural pressure remains negative during normal inspiration and expiration; it does not become positive only during inspiration."
    },
    medbio_new_l22_q9: {
      1: "The trachea, bronchi, and alveoli are lower-tract structures; the upper tract includes the nose, nasopharynx, and larynx.",
      2: "Bronchioles and alveoli are lower respiratory structures, not the upper-tract group identified in the lecture.",
      3: "Lungs and pulmonary capillaries are in the lower tract and gas-exchange region, not the upper tract."
    },
    medbio_new_l22_slide_q2: {
      1: "This skips bronchi and bronchioles and places alveolar sacs too early; airflow progresses through branching airways to the gas-exchange region.",
      2: "The esophagus carries food, not air, and the sequence omits the successive bronchial branches leading to alveoli.",
      3: "The larynx and nose are upstream of the trachea; the lower-tract sequence proceeds from trachea through bronchi and bronchioles."
    },
    medbio_expand3_l22_slide_06: {
      0: "The trachea is upstream of the terminal bronchioles; airflow proceeds from terminal to respiratory bronchioles.",
      1: "The larynx is an upper-airway structure before the trachea; a terminal bronchiole leads into a respiratory bronchiole.",
      2: "The nose conditions incoming air before it reaches the trachea; it is not downstream of a terminal bronchiole."
    },
    medbio_new_l23_q2: {
      1: "That volume and strongly acidic pH describe gastric secretion, not saliva, which is about 1–1.5 L daily at pH 6–7.",
      2: "A pH of 8 is more alkaline than the lecture's saliva range of 6–7; the daily volume is about 1–1.5 L.",
      3: "Both the volume and pH are too low for the lecture's saliva values; it gives about 1–1.5 L daily at pH 6–7."
    },
    medbio_new_l23_q6: {
      1: "A daily volume of 1–1.5 L at pH 6–7 describes saliva, not the stomach's roughly 3 L of strongly acidic secretion.",
      2: "A pH of 8 is alkaline and does not match gastric juice, which is highly acidic at about pH 1–2.",
      3: "This volume is far below the lecture's approximate 3 L daily gastric secretion, and pH 4–5 is not its highly acidic range."
    },
    medbio_new_l23_q13: {
      1: "This reverses the usual effects: sympathetic input generally suppresses gut activity, while parasympathetic input generally stimulates it.",
      2: "The enteric plexuses provide local control, but extrinsic regulation comes from autonomic input outside the gut wall.",
      3: "Both autonomic divisions influence the gut: parasympathetic input generally stimulates and sympathetic input generally suppresses activity."
    },
    medbio_new_l23_q16: {
      1: "The sigmoid colon cannot precede the cecum and ascending colon; the sequence begins at the cecum and ends at the rectum.",
      2: "The rectum is the endpoint, not the starting segment; the order begins at the cecum and proceeds through the colon.",
      3: "The transverse colon follows the ascending colon, not the cecum directly; the rectum comes after the sigmoid colon."
    },
    medbio_new_l23_q18: {
      1: "The jejunum comes before the ileum; the correct order is duodenum, jejunum, then ileum.",
      2: "The duodenum is the first small-intestinal segment after the stomach, not after the ileum.",
      3: "The duodenum precedes the jejunum and ileum; it is not the final segment."
    },
    medbio_new_l24_q1: {
      1: "Urine flows from papilla to minor calyx, major calyx, then renal pelvis; the pelvis is downstream, not upstream.",
      2: "The glomerulus filters blood at the start of the nephron; urine drains later from the papilla through the calyces.",
      3: "Urine enters the minor calyx from a renal papilla, then moves to major calyx and pelvis; the urethra is not in this intrarenal path."
    },
    medbio_new_l24_q6: {
      1: "This reverses the hormone actions: ADH conserves water, aldosterone conserves sodium, and ANH promotes sodium and water excretion.",
      2: "ADH does not stop water reabsorption, and aldosterone does not promote glucose uptake; their listed roles differ from ANH's excretory effect.",
      3: "The hormones have distinct effects: ADH increases water reabsorption, aldosterone sodium reabsorption, and ANH sodium and water excretion."
    },
    medbio_new_l24_q9: {
      1: "Urine leaves the kidney through a ureter before reaching the bladder; the bladder does not send urine back to the kidney.",
      2: "The ureters carry urine from kidneys to bladder; the urethra is the final passage out of the body.",
      3: "Urine goes from kidney into ureter, not from ureter back into kidney; it then reaches bladder and exits via urethra."
    },
    medbio_new_l24_slide_q1: {
      1: "The liver and gallbladder are digestive organs; the urinary system consists of kidneys, ureters, bladder, and urethra.",
      2: "The colon and rectum are parts of the digestive tract, not components of the urinary system.",
      3: "Nephrons are kidney units, but pancreas and spleen are not urinary organs; the system includes kidneys, ureters, bladder, and urethra."
    },
    medbio_expand2_l24_slide_02: {
      0: "The ureter transports urine after filtration; filtration begins in glomerular capillaries into Bowman's space.",
      1: "The collecting duct carries and concentrates filtrate later; blood filtration starts at the glomerulus.",
      2: "The renal pelvis collects urine after it leaves the nephron; filtration begins in glomerular capillaries."
    },
    medbio_expand2_l24_slide_03: {
      0: "Pulmonary veins return blood from the lungs to the heart; peritubular capillaries surround nephron tubules.",
      1: "Portal veins carry blood between capillary beds in the portal system; peritubular capillaries surround nephron tubules.",
      3: "Coronary arteries supply heart muscle; peritubular capillaries surround nephron tubules and receive reabsorbed substances."
    },
    medbio_expand2_l24_slide_04: {
      0: "The collecting duct is downstream of the PCT, loop, and DCT; it cannot be the first segment in filtrate flow.",
      2: "Filtrate reaches the DCT after the PCT and loop of Henle; the ureter and glomerulus are not in this tubular sequence.",
      3: "Filtrate begins at the glomerulus and later reaches the bladder after leaving the kidney; the loop follows the PCT."
    },
    medbio_gap_l25_slide_q2: {
      1: "This reverses the roles: the brain interprets and coordinates, while the spinal cord carries signals and coordinates reflexes.",
      2: "The brain and spinal cord process information and support movement and reflexes; their roles are not limited to gland control.",
      3: "The brain also interprets sensory information and coordinates responses; it does more than relay signals to the spinal cord."
    },
    medbio_gap_l25_slide_q3: {
      1: "This swaps the definitions: a neuron is one cell, a nerve bundles PNS axons, and a ganglion is a PNS cluster of cell bodies.",
      2: "A nerve is a bundle of axons and a ganglion is a cluster of cell bodies; neither is a single neuron.",
      3: "A ganglion is a cluster of neuronal cell bodies in the PNS, not a collection of contractile muscle cells."
    },
    medbio_gap_l25_slide_q10: {
      1: "A neuron can receive subthreshold signals without firing; a local depolarization must reach threshold to initiate an action potential.",
      2: "The resting state alone does not initiate a spike; a local signal must depolarize the membrane to threshold.",
      3: "Neurotransmitter clearance follows synaptic signaling; an action potential starts when local depolarization reaches threshold."
    },
    medbio_gap_l25_slide_q11: {
      0: "Action-potential amplitude is all-or-none rather than larger with stronger input; strength is generally encoded by firing frequency.",
      2: "A stronger input generally raises firing frequency, not by making each action potential smaller.",
      3: "Graded potentials vary with input strength; action potentials remain all-or-none and encode stronger input by higher frequency."
    },
    "medbio_added_l25-sodium-potassium-pump": {
      1: "Neurotransmitter release occurs at a synapse after an action potential; the Na+/K+ pump maintains ion gradients across the membrane.",
      2: "Ligand-gated channels respond to transmitter binding; the Na+/K+ pump uses ATP to maintain ion gradients rather than initiate each spike.",
      3: "Schwann cells make PNS myelin; the Na+/K+ pump maintains the neuronal sodium and potassium gradients."
    },
    medbio_new_l25_q11: {
      1: "Motor output follows sensory input and CNS integration; this option puts the response pathway in reverse order.",
      2: "Integration follows sensory input in the CNS; it does not precede the information that must be integrated.",
      3: "The pathway ends with motor output to an effector, not a second sensory output."
    },
    medbio_new_l26_slide_q1: {
      0: "Vision, hearing, and smell are special senses; somatic sensation includes touch, pressure, vibration, temperature, pain, and proprioception.",
      2: "Taste and smell are special senses, not the broad somatic modalities listed in the correct choice.",
      3: "Pain and temperature are somatic sensations, but the option omits touch, pressure, vibration, and proprioception."
    },
    "medbio_added_l26-sensation-perception": {
      1: "This reverses the terms: receptors detect stimuli (sensation), while the brain interprets them (perception).",
      2: "Sensation and perception are related but distinct steps: receptor detection precedes the brain's interpretation.",
      3: "Perception is the brain's interpretation; sensation begins with receptors and is not confined to the spinal cord."
    },
    medbio_expand3_l26_slide_14: {
      0: "Hearing detects sound; tactile discrimination is the ability to distinguish nearby points of touch.",
      1: "Color vision is a visual function, not tactile discrimination between two nearby touch points.",
      2: "Digestion processes food; tactile discrimination is a sensory ability to distinguish nearby touches."
    },
    medbio_expand3_l26_slide_18: {
      0: "More receptor density improves spatial discrimination rather than abolishing sensation.",
      1: "Receptor density affects how finely touch can be localized; it is not unrelated to tactile precision.",
      2: "Fewer receptors usually provide less spatial detail; higher density generally improves discrimination."
    },
    "medbio_added_l27-solubility-receptors": {
      1: "This reverses the usual pattern: water-soluble hormones commonly use surface receptors, while lipid-soluble hormones can bind intracellular receptors.",
      2: "Hormones circulate in blood but bind receptors on or in target cells; the bloodstream itself is not a receptor location.",
      3: "Hormones require specific receptors to affect target cells; they do not all enter cells and act without binding."
    },
    "medbio_added_l27-hormone-transport": {
      1: "This reverses the usual transport pattern: water-soluble hormones often travel freely, while lipid-soluble hormones commonly bind carrier proteins.",
      2: "Hormones are carried in plasma, either free or protein-bound; they do not circulate only inside blood cells.",
      3: "Hormones circulate through blood to reach targets; lipid-soluble hormones often need carriers rather than being unable to circulate."
    },
    "medbio_added_l27-hormone-response-sequence": {
      1: "Receptor binding follows hormone secretion and transport, and feedback regulates further secretion; this option reverses the sequence and omits feedback.",
      2: "DNA replication, cell division, and antibody production are not the usual steps in endocrine signaling from secretion to target response.",
      3: "A transported hormone binds a target-cell receptor to trigger signaling and a response; breakdown before receptor formation would prevent that sequence."
    },
    medbio_expand3_l27_slide_19: {
      0: "Carrier binding does not turn every hormone into a water-soluble protein; it reversibly transports lipid-soluble hormones and buffers their availability.",
      1: "Protein binding is reversible and can prolong a hormone's circulation; it does not immediately eliminate the hormone.",
      3: "Carrier proteins help lipid-soluble hormones travel in blood; binding enables rather than prevents transport."
    },
    medbio_new_l27_q12: {
      0: "Hormones affect only cells with the matching receptor; circulating hormones do not act on every cell they contact.",
      2: "Receptor location depends on hormone solubility; hormones need not enter the nucleus before binding any receptor.",
      3: "A missing receptor prevents that cell's response but does not stop the hormone from circulating to other target cells."
    },
    medbio_new_l28_slide_q3: {
      0: "The uterine tube begins near the ovary at the infundibulum, then ampulla, then isthmus; this option reverses that order.",
      1: "The fundus and cervix are regions of the uterus, not segments of the fallopian tube.",
      3: "Fimbriae surround the infundibulum near the ovary; cervix is part of the uterus, not the tube's route."
    },
    medbio_new_l28_slide_q7: {
      0: "Milk flows from tubules to ducts, then ampulla and lactiferous duct; this option reverses that direction.",
      2: "The ovary, uterus, and vagina are reproductive-tract organs, not the duct pathway that carries milk out of the breast.",
      3: "The fallopian tube carries an oocyte, not milk; milk travels through mammary ducts to the lactiferous duct."
    },
    medbio_new_l28_slide_q8: {
      0: "Ureter and bladder carry urine; sperm travel from testis through epididymis and vas deferens to the urethra.",
      1: "The seminal vesicle adds fluid but is not in the sperm-transport sequence, and the kidney is a urinary organ.",
      3: "The prostate is an accessory gland, not an upstream duct; sperm pass through epididymis, vas deferens, ejaculatory duct, and urethra."
    },
    medbio_new_l28_slide_q10: {
      0: "The testes are kept slightly cooler than core body temperature; a higher temperature does not support spermatogenesis.",
      2: "The testes lie in the scrotum, not inside the urinary bladder, so they can be maintained cooler than core temperature.",
      3: "The epididymis stores and matures sperm; seminal vesicles add nutrient-rich fluid rather than store mature sperm."
    },
    "medbio_added_l28-cycle-control": {
      1: "Ovarian activity is regulated by hypothalamic signals to the anterior pituitary, not by an ovary-to-posterior-pituitary sequence.",
      2: "The hypothalamus signals the anterior pituitary, which regulates the ovary; the uterus and adrenal gland are not the control sequence.",
      3: "The uterus is a target organ, not the upstream controller; the hypothalamus signals the anterior pituitary to regulate ovarian activity."
    },
    "medbio_added_l28-seminal-vesicle-volume": {
      1: "About 5% is far below the lecture's more-than-60% contribution from seminal-vesicle fluid.",
      2: "About 15% is below the majority contribution described; seminal-vesicle fluid makes more than 60% of semen volume.",
      3: "Seminal vesicles contribute most, but not all, semen; other reproductive glands also add fluid."
    },
    medbio_new_l28_q6: {
      1: "This assigns urinary storage to the testes and swaps the other roles; testes make sperm and testosterone, while ducts transport sperm and glands add fluid.",
      2: "The testes produce sperm and testosterone, not most semen fluid; accessory glands add fluid, and the penis does not filter blood.",
      3: "Human male reproductive organs produce sperm, not ova; ducts transport sperm and do not store urine."
    },
    medbio_new_l29_q2: {
      1: "A–G and T–C are not complementary DNA pairs; adenine pairs with thymine and guanine pairs with cytosine.",
      2: "A–C and G–T are not the DNA complementary pairs; the correct pairs are A–T and G–C.",
      3: "This reverses the bond counts: A–T has two hydrogen bonds and G–C has three."
    },
    medbio_new_l29_slide_q5: {
      0: "Helicase unwinds DNA, primase lays primers, polymerase extends strands, and ligase seals breaks; this option assigns those jobs in the wrong order.",
      2: "Primase makes primers, helicase unwinds, and ligase seals; none performs the reversed actions listed here.",
      3: "Helicase unwinds the helix and primase lays primers; polymerase extends DNA, while ligase seals remaining breaks."
    },
    medbio_new_l29_q5: {
      1: "A DNA nucleotide contains deoxyribose and a base, not ribose and an amino acid.",
      2: "Amino acids are protein building blocks, not nucleotide components; a DNA nucleotide includes deoxyribose, phosphate, and a base.",
      3: "Fatty acids are lipid components, not nucleotide bases; DNA nucleotides contain a nitrogenous base."
    },
    medbio_gap_l30_slide_q1: {
      1: "RNA uses uracil instead of thymine, so adenine pairs with uracil rather than thymine in RNA.",
      2: "Uracil pairs with adenine; cytosine pairs with guanine, not uracil.",
      3: "Guanine pairs with cytosine; it does not pair only with uracil."
    },
    medbio_expand3_l30_slide_10: {
      0: "Phospholipids are membrane lipids; ribosomal subunits form when rRNA associates with specific proteins.",
      1: "Glycogen stores glucose and is not a ribosomal structural partner; rRNA combines with proteins to form subunits.",
      2: "Cholesterol is a membrane sterol, not a ribosome component; ribosomal subunits contain rRNA and proteins."
    },
    medbio_new_l30_q4: {
      0: "RNA has ribose, but it uses uracil rather than thymine.",
      1: "Deoxyribose is the DNA sugar; RNA contains ribose and uracil.",
      2: "Deoxyribose and thymine are DNA features; RNA instead has ribose and uracil."
    },
    medbio_new_l31_q1: {
      1: "This reverses information flow; the central dogma proceeds from DNA to RNA to protein.",
      2: "RNA is translated into protein, but information does not ordinarily flow from protein back to DNA; the sequence is DNA → RNA → protein.",
      3: "The central dogma proceeds through RNA to protein; lipid is not the final product in this information-flow pathway."
    },
    medbio_new_l31_q2: {
      1: "Translation reads mRNA 5′→3′ from the first AUG; it does not read backward or translate upstream bases.",
      2: "UAA is a stop codon, not the start; translation begins at AUG and proceeds toward the 3′ end.",
      3: "AUG establishes the reading frame; ignoring it and starting at a stop codon would not translate the coding sequence."
    },
    medbio_new_l31_slide_q3: {
      0: "AUG is the usual start codon; the full stop-codon set is UAA, UAG, and UGA.",
      2: "AUG is a start codon and UGG encodes tryptophan; neither is a stop codon, which is why this set is wrong.",
      3: "UAC encodes tyrosine and is not a stop; the three termination codons are UAA, UAG, and UGA."
    },
    "medbio_added_l31-codon-reading-rule": {
      1: "The upstream CCC is ignored, but UAA follows GCU as the stop codon; the translated sequence starts at AUG.",
      2: "UAA is a termination codon and the sequence is not read backward; begin at the first AUG and proceed 5′→3′.",
      3: "Translation proceeds 5′→3′ from AUG; reversing the sequence changes the codons and reading frame."
    },
    medbio_pad_l31_1: {
      1: "UAA is a stop codon, not the usual start; AUG begins the coding sequence.",
      2: "UAG is a stop codon that terminates translation; AUG is the usual start codon.",
      3: "UGA is a stop codon, not the start; translation generally begins at AUG."
    },
    medbio_new_l31_q8: {
      1: "UAA terminates translation; AUG is the usual start codon that establishes the reading frame.",
      2: "UAG is a termination codon, not the start; translation usually begins at AUG.",
      3: "UGA is a stop codon; AUG is the usual start codon."
    },
    medbio_new_l32_q7: {
      1: "Pharmaceuticals and animal-disease treatments are associated with engineered animals, while this table lists improved crops and food quality for plants.",
      2: "Gene pharming is an engineered-animal application; the plant categories in the table are crop improvement and food quality.",
      3: "Cell-wall synthesis is a bacterial antibiotic target, not an engineered-plant product category in the table."
    },
    "medbio_added_l32-gene-cloning-definition": {
      1: "Gene cloning copies a selected gene rather than changing every cell's chromosome number; recombinant DNA is DNA, not RNA alone.",
      2: "Gene cloning amplifies a gene rather than destroying it, and recombinant DNA contains joined DNA sequences rather than protein alone.",
      3: "Translation makes protein from RNA; gene cloning copies DNA, and recombinant DNA is a DNA molecule, not a ribosome."
    },
    "medbio_added_l32-reverse-transcriptase-cdna": {
      1: "Reverse transcriptase copies processed mRNA into cDNA; it does not convert protein to DNA or remove exons.",
      2: "Reverse transcriptase makes cDNA from RNA; DNA ligase joins DNA fragments, not plasmid DNA to a protein.",
      3: "Reverse transcriptase copies RNA into cDNA; it does not cut DNA based on the presence of thymine."
    },
    medbio_new_l34_q8: {
      1: "Organisms that require atmospheric oxygen are obligate aerobes; aerotolerant anaerobes survive oxygen but do not use it.",
      2: "Obligate anaerobes are harmed by oxygen; aerotolerant anaerobes tolerate oxygen without using it for metabolism.",
      3: "Microaerophiles require low oxygen, commonly 2–10%; aerotolerant anaerobes tolerate oxygen but do not use it."
    },
    medbio_new_l34_q9: {
      1: "Microaerophiles need less oxygen than atmospheric air, not 100% oxygen.",
      2: "Organisms that require no oxygen are anaerobes; microaerophiles require a small amount, commonly 2–10%.",
      3: "Microaerophiles require reduced oxygen, not an oxygen-free carbon-dioxide atmosphere."
    },
    medbio_new_l34_q10: {
      1: "pH 0–2 is extremely acidic and pH 9–12 is alkaline; most bacteria prefer near-neutral pH and many molds/yeasts prefer more acidic conditions.",
      2: "This reverses the preferred ranges: most bacteria favor near-neutral pH, while many molds and yeasts favor pH 5–6.",
      3: "The ranges are reversed: pH 5–6 is more typical for many molds and yeasts, while most bacteria favor near-neutral pH."
    },
    medbio_new_l34_q13: {
      1: "These ranges are shifted too low: mesophiles prefer moderate temperatures, thermophiles higher temperatures, and hyperthermophiles the highest.",
      2: "This assigns hot conditions to mesophiles and moderate conditions to hyperthermophiles; the listed ranges belong to the opposite groups.",
      3: "The ranges are reversed: hyperthermophiles grow at the highest temperatures, not the mesophiles."
    },
    medbio_new_l34_q16: {
      1: "Cell counts estimate numbers, cell mass estimates biomass, and activity assays measure biochemical function—not toxins, DNA sequence, or color alone.",
      2: "Only direct cell-count methods count cells; biomass and biochemical activity are indirect measures of growth.",
      3: "Turbidity estimates total suspended biomass by light scattering; a viable count measures culturable colonies."
    },
    medbio_new_l34_q20: {
      1: "Many microbes grow without high salt; halophiles are the group that require or tolerate elevated salinity.",
      2: "Halophiles tolerate high salt, and some require it; they are not defined by inability to tolerate salt.",
      3: "Osmotic pressure affects water availability and microbial growth; it is not irrelevant."
    },
    medbio_gap_l34_slide_q4: {
      0: "An obligate halophile requires high salt; a facultative halophile can grow without it but tolerates elevated salt.",
      1: "A facultative halophile tolerates salt; inability to tolerate salt describes a salt-sensitive organism.",
      3: "Microorganisms need water for growth; facultative halophiles are defined by salt tolerance, not growth without water."
    },
    medbio_expand2_l34_slide_01: {
      1: "The death phase follows population decline after growth; the lag phase is the adaptation period before exponential division.",
      2: "Stationary phase follows exponential growth when division balances cell loss; lag phase comes before exponential growth.",
      3: "The decline/death phase occurs later, after growth; cells first adapt during lag phase."
    },
    medbio_gap_l36_slide_q6: {
      1: "An antibiotic can kill or inhibit microbes; a probiotic is a live microorganism administered in adequate amounts for a health benefit.",
      2: "A bacterial toxin can cause harm; a probiotic is a living microorganism that benefits the host when used appropriately.",
      3: "Removing all intestinal microbes is not probiotic use; probiotics add beneficial live microorganisms."
    },
    medbio_expand3_l36_slide_04: {
      0: "Vitamin A is not the vitamin identified here; some gut microorganisms synthesize vitamin K.",
      2: "Vitamin D can be produced in skin after sunlight exposure; the gut-microbe example in this lecture is vitamin K.",
      3: "Vitamin C is not the vitamin identified in the lecture; some gut microorganisms produce vitamin K."
    },
    medbio_new_l37_q2: {
      1: "This swaps the relationships: mutualism benefits both, commensalism benefits one without significant harm, and parasitism harms the host.",
      2: "Commensalism benefits one partner without significant harm to the other; it does not mean both are harmed.",
      3: "In parasitism the parasite benefits and the host is harmed, so the parasite does benefit."
    },
    medbio_new_l37_q4: {
      1: "Damage and exit occur after entry and attachment; the sequence starts with entry and ends with exit/transmission.",
      2: "Exit cannot precede entry; infection begins with entry and attachment, then invasion/spread and later damage.",
      3: "Attachment follows entry and exit is late; invasion/spread and damage occur before exit/transmission."
    },
    medbio_gap_l37_slide_q2: {
      1: "Pathogens do not always cause severe disease; opportunistic microbes take advantage of favorable conditions, while non-pathogens rarely cause disease.",
      2: "Opportunists usually cause disease when defenses are weakened or access is unusual, not only in healthy hosts.",
      3: "Non-pathogens rarely cause disease; causing disease in every host describes neither that category nor host-dependent pathogenicity."
    },
    medbio_new_l38_q9: {
      0: "Y has the higher ID50, so it takes more organisms to infect half of hosts; X, with ID50 10, is more infectious.",
      2: "X needs fewer organisms, not a higher dose, to infect half of hosts; its lower ID50 indicates greater infectivity.",
      3: "ID50 compares infectivity, not lethality; the lower ID50 shows X is more infectious, while lethality would require LD50 data."
    },
    medbio_new_l38_q13: {
      1: "Endotoxin is a structural component of Gram-negative bacteria; Gram-positive bacteria do not have this outer-membrane LPS.",
      2: "Although endotoxin is associated with Gram-negative bacteria, it is a structural component released mainly when cells disrupt, not an actively secreted protein.",
      3: "Endotoxin is not actively secreted by either group; it is the Gram-negative outer-membrane LPS released during cell-envelope disruption."
    },
    medbio_gap_l39_slide_q6: {
      1: "Mycoplasma lacks a peptidoglycan wall rather than having a thick one, so beta-lactams have no wall target.",
      2: "Beta-lactams inhibit bacterial cell-wall synthesis; they do not act only on viruses.",
      3: "Mycoplasma can replicate; its lack of a peptidoglycan wall is why beta-lactams are ineffective."
    },
    medbio_expand3_l40_slide_12: {
      0: "Laboratory technicians contribute, but One Health requires collaboration across human, veterinary, and environmental sectors.",
      2: "One Health is broader than human clinical care alone; veterinary and environmental expertise is also needed.",
      3: "Veterinarians are important partners, but One Health also includes human-health and environmental experts."
    },
    medbio_pad_l40_1: {
      1: "One Health links these domains; studying human health without animals or the environment misses those connections.",
      2: "One Health surveillance includes risks across human, animal, and environmental health, not only hospital-based disease.",
      3: "Animal health is connected to infectious-disease emergence and transmission, which is why One Health includes it."
    },
    medbio_new_l43_q1: {
      1: "That describes an antibody region or its interaction with immune cells; an antigen is the substance recognized by immune receptors.",
      2: "A B cell or plasma cell produces antibodies; an antigen is the molecule those antibodies or receptors recognize.",
      3: "Some antigens stimulate specific immune responses rather than always suppressing them."
    },
    medbio_new_l43_q2: {
      0: "Complement binds antibody Fc regions; an epitope is the specific region on an antigen that an antibody recognizes.",
      2: "An epitope is a small recognized region on an antigen, not the complete antibody molecule.",
      3: "An antibody-producing cell is a B cell or plasma cell; an epitope is the antigen region it can recognize."
    },
    medbio_new_l43_q6: {
      0: "The combined strength of multiple binding interactions is avidity; affinity describes one paratope–epitope interaction.",
      2: "The number of antibody isotypes is unrelated to affinity, which measures the strength of one binding site's interaction with one epitope.",
      3: "Antigen stimulation of T cells concerns immune activation; affinity is the strength of a single antibody binding interaction."
    },
    medbio_new_l43_q7: {
      1: "A single paratope–epitope interaction is affinity; avidity is the combined strength of multiple interactions.",
      2: "Heavy-chain number is a structural feature; avidity measures the combined strength of antigen-binding interactions.",
      3: "Antibody production rate is not binding strength; avidity is the combined strength of multiple binding interactions."
    },
    medbio_new_l43_q10: {
      1: "This reverses the roles: Fab binds antigen, while Fc mediates effector interactions and helps determine class.",
      2: "Fab contains the antigen-binding sites; Fc is the constant region involved in effector functions, not another antigen-binding site.",
      3: "Fab contains parts of both heavy and light chains; Fc is made from heavy-chain constant regions, not light chains."
    },
    medbio_new_l44_q1: {
      1: "Preformed antibody transfer is passive immunization; vaccination administers antigen to stimulate the recipient's own protective response.",
      2: "Natural passive antibody acquisition is not vaccination; vaccination introduces a vaccine to stimulate active immunity.",
      3: "Vaccination trains a protective immune response; it does not immediately destroy every pathogen in the host."
    },
    "medbio_added_l44-vaccine-safety": {
      1: "Mild injection-site soreness is common and usually self-limited; anaphylaxis is the rare emergency requiring immediate treatment.",
      2: "A brief low-grade fever is a common mild reaction, unlike anaphylaxis, which requires urgent medical care.",
      3: "Temporary fatigue can occur as a mild reaction; it is not the severe allergic emergency described by anaphylaxis."
    },
    "medbio_added_l44-live-vaccine-precautions": {
      1: "A mild runny nose alone is not severe immunodeficiency; live vaccines are generally avoided when immune defenses are severely impaired.",
      2: "A routine booster is not itself a contraindication; severe immunodeficiency is a major precaution for live vaccines.",
      3: "A previous mild local reaction is not severe immunodeficiency; the major concern is inability to control a live vaccine strain."
    },
    medbio_expand2_l44_slide_02: {
      0: "Placental antibody transfer is natural passive immunity; natural active immunity requires the recipient to mount a response after infection.",
      1: "Administered immunoglobulin supplies preformed antibodies and is artificial passive immunity, not natural active immunity.",
      2: "Breast-milk antibodies provide natural passive protection; natural active immunity develops from the recipient's own response to infection."
    },
    medbio_new_l05_q13: {
      0: "Cell walls, chloroplasts, and large vacuoles are plant-cell structures; a typical human cell instead has a plasma membrane, cytoplasm, and nucleus."
    },
    medbio_expand3_l5_slide_01: {
      3: "A water molecule is a chemical component, not a living unit; the cell is the smallest unit capable of life."
    },
    medbio_expand3_l5_slide_02: {
      1: "The mitochondrial matrix is fluid inside a mitochondrion; the plasma membrane forms the outer boundary of the whole human cell."
    },
    medbio_expand3_l5_slide_04: {
      0: "A protein receptor is not a phospholipid part; the polar phosphate-containing head is hydrophilic and faces water."
    },
    medbio_expand3_l5_slide_07: {
      0: "Neurotransmitter release uses exocytosis; pinocytosis does the opposite, bringing extracellular fluid and dissolved material into the cell."
    },
    medbio_expand3_l5_slide_09: {
      2: "Platelets form hemostatic plugs; neutrophils are phagocytes that engulf bacteria."
    },
    medbio_expand3_l5_slide_13: {
      1: "Protein translation is a cellular process; tonicity describes how a solution's effective solute concentration changes cell volume."
    },
    medbio_new_l05_q10: {
      0: "Ribosomes synthesize proteins; the plasma membrane's primary role is selective control of what enters and leaves the cell."
    },
    medbio_new_l05_q11: {
      0: "Phospholipids form the bilayer, while cholesterol fits between them to help regulate fluidity and stabilize packing."
    },
    medbio_new_l06_q16: {
      0: "The cytoplasm is the intracellular fluid where glycolysis occurs; the nucleus contains most DNA and helps regulate cellular activity."
    },
    medbio_new_l06_q17: {
      3: "The cytoplasm includes cytosol, organelles, inclusions, and cytoskeleton; it is not limited to membrane-bound vesicles."
    },
    medbio_new_l06_q19: {
      2: "Rough ER bears ribosomes and supports protein synthesis; smooth ER lacks attached ribosomes and forms interconnected tubules."
    },
    medbio_expand3_l5_slide_11: {
      1: "DNA is a macromolecule, not the solvent; osmosis specifically describes water moving across a selectively permeable membrane.",
      3: "Proteins are solutes, not the solvent; osmosis is the movement of water across a selectively permeable membrane."
    },
    medbio_expand3_l5_slide_12: {
      0: "Free-water concentration falls as solute concentration rises; it is not defined by the protein concentration.",
      3: "Free-water concentration decreases as solute concentration rises; it is not unaffected by added solute."
    },
    medbio_expand2_l6_slide_02: {
      0: "The sarcoplasmic reticulum is smooth ER that stores calcium, not a ribosome-covered membrane that packages DNA.",
      1: "The mitochondrial outer membrane encloses an ATP-producing organelle; the sarcoplasmic reticulum is specialized smooth ER that stores calcium.",
      2: "Lysosomes digest cellular material; the sarcoplasmic reticulum stores calcium for skeletal-muscle contraction."
    },
    medbio_expand2_l6_slide_08: {
      2: "Rough ER supports protein synthesis; the citric acid cycle is a mitochondrial pathway."
    },
    medbio_new_l07_q4: {
      1: "A karyogram is an arranged image of chromosomes; a protein connecting actin and myosin is unrelated to chromosome analysis.",
      2: "A karyogram arranges chromosomes by size and morphology; mitochondrial enzymes are not displayed in it."
    },
    medbio_new_l07_q11: {
      2: "Cell-adhesion proteins connect neighboring cells; a chromosome is a DNA-containing structure that carries genes."
    },
    medbio_new_l07_q23: {
      0: "Chromosome analysis examines chromosome number and structure, not the rate of protein synthesis.",
      2: "Chromosome analysis investigates possible chromosomal causes of multiple abnormalities; it does not diagnose bacterial infection."
    },
    medbio_expand3_l7_slide_02: {
      0: "Homologous chromosomes are a maternal–paternal pair with the same gene loci; unrelated RNA molecules are not chromosomes.",
      2: "A membrane receptor is a protein, not a chromosome; homologous chromosomes are similar parental chromosomes carrying the same gene types."
    },
    medbio_expand3_l7_slide_05: {
      1: "An osteon's central canal is in compact bone; a telomere is the protective region at a chromosome end.",
      2: "Hemoglobin carries oxygen; a telomere is the protective repetitive DNA region at a chromosome end.",
      3: "An RNA primer starts DNA synthesis; a telomere is a repeated DNA–protein region at a chromosome end."
    },
    medbio_expand3_l7_slide_11: {
      0: "A and B are not the standard chromosome-arm labels; the short arm is p and the long arm is q.",
      1: "The p and q labels name the short and long arms of a chromosome; X and Y name sex chromosomes."
    },
    medbio_expand3_l7_slide_12: {
      0: "A plasma protein is not a cell; conventional chromosome studies require nucleated cells containing chromosomes."
    },
    medbio_expand3_l7_slide_13: {
      3: "Chromosome banding reveals patterns used to identify chromosomes and match homologues; it does not measure temperature."
    },
    medbio_pad_l07_1: {
      0: "A karyotype shows chromosome number and large-scale structure; it does not determine every protein's amino-acid sequence.",
      3: "A karyotype shows chromosome number and large-scale structure; RNA abundance in organelles is not assessed by a karyotype."
    },
    medbio_new_l07_q6: {
      1: "Autosomes are the non-sex chromosomes; chromosomes of similar size carrying the same gene types are called homologues."
    },
    medbio_new_l08_q30: {
      0: "X and Y chromosomes share a limited pseudoautosomal region, not their entire lengths; crossing-over occurs in that shared region."
    },
    medbio_new_l08_q34: {
      1: "Pairing of homologues is synapsis in prophase I; interkinesis is the interval separating meiosis I and meiosis II."
    },
    medbio_new_l09_q2: {
      2: "Repeated chromosome duplication is not the G0 pause; G0 is a non-dividing state in which a cell may continue normal functions.",
      3: "A cell entering G0 does not become a gamete; gametes form through meiosis and later maturation in reproductive organs."
    },
    medbio_new_l09_slide_q3: {
      2: "A cell must complete DNA replication before mitosis; immediate mitosis without replication would not follow repair or checkpoint control.",
      3: "A cell in G0 may re-enter the cycle or undergo apoptosis; becoming a gamete is not the checkpoint response described."
    },
    medbio_expand3_l9_slide_04: {
      0: "Passing G1 commits the cell to proceed toward division; it does not permanently stop metabolism.",
      2: "Passing G1 allows the cell to continue toward division; it does not mean the cell loses its DNA.",
      3: "Passing G1 commits a cell toward division but does not make it become a neuron; neuronal differentiation is a separate fate decision."
    },
    medbio_expand3_l9_slide_07: {
      0: "A cell needs adequate nutrients and growth signals to pass G1; losing all nutrients would prevent progression.",
      3: "A cell needs intact DNA as well as suitable growth signals to pass G1; absence of DNA precludes normal cycle progression."
    },
    medbio_expand3_l9_slide_11: {
      1: "Unrepairable DNA damage can trigger apoptosis; checkpoints do not simply stop inspecting DNA and let damage pass.",
      0: "A hormone is a signaling molecule, not a cell fate; unrepaired DNA damage may instead trigger apoptosis."
    },
    medbio_expand3_l9_slide_17: {
      3: "The mitochondrial matrix is inside an organelle, not the cell-surface receptor site for an external signal; the signal binds the receiving cell's plasma membrane."
    },
    medbio_new_l09_q5: {
      0: "G1 precedes DNA synthesis; after S phase, the G2 checkpoint checks whether replication is complete before mitosis."
    },
    medbio_new_l10_q6: {
      3: "Seminal vesicles add fluid to semen; sperm are produced in seminiferous tubules."
    },
    medbio_new_l10_q9: {
      2: "A spermatid is an immature haploid cell that differentiates into the mature, motile spermatozoon."
    },
    medbio_new_l10_q15: {
      2: "Spermatogenesis begins at puberty, not before fertilization; fertilization occurs much later when mature gametes fuse."
    },
    medbio_new_l11_slide_q1: {
      3: "Gross anatomy studies body structures visible without microscopy; histology examines tissue structure, commonly at the microscopic level."
    },
    medbio_new_l13_q2: {
      0: "Fibroblasts make connective-tissue fibers and ground substance; mast cells release histamine in allergy and inflammation.",
      2: "Adipocytes store fat; mast cells release histamine during allergic and inflammatory responses.",
      3: "Erythrocytes transport respiratory gases; mast cells, not red blood cells, release histamine in allergy and inflammation."
    },
    medbio_expand2_l10_slide_08: {
      0: "Primary-oocyte arrest is a pause in meiosis, not restoration of diploidy; the zygote regains the diploid number when the sperm and egg nuclei fuse.",
      3: "Sperm-tail maturation helps the sperm move; it does not restore the chromosome number, which occurs when the sperm and egg nuclei fuse."
    },
    medbio_expand2_l13_slide_01: {
      1: "Platelets form clotting plugs; unlike fibroblasts, they do not produce connective-tissue fibers and ground substance.",
      2: "Erythrocytes carry respiratory gases; fibroblasts, not red blood cells, synthesize connective-tissue matrix.",
      3: "Plasma cells secrete antibodies; fibroblasts instead synthesize the fibers and ground substance of connective tissue."
    },
    medbio_expand2_l13_slide_04: {
      0: "Dense irregular connective tissue does contain fibers; they run in multiple directions rather than being absent. A nerve fiber is an axon, a different structure."
    },
    medbio_new_l14_q1: {
      3: "Osteoclasts resorb bone during bone remodeling; chondrocytes maintain cartilage matrix within lacunae."
    },
    medbio_expand3_l14_slide_03: {
      0: "A nephron is a kidney's urine-forming unit, not a space containing cartilage cells; chondrocytes sit in lacunae."
    },
    medbio_expand3_l14_slide_11: {
      0: "Hyaline cartilage contains fine collagen fibers, and collagen is a protein; it is not devoid of protein fibers.",
      1: "Microtubules are intracellular cytoskeletal structures; hyaline cartilage matrix is characterized by fine collagen fibers, not microtubules alone."
    },
    medbio_expand3_l15_slide_03: {
      1: "Fibroblasts make connective-tissue matrix, whereas osteoclasts resorb bone during remodeling."
    },
    medbio_expand3_l15_slide_08: {
      0: "Villi and microvilli increase intestinal absorptive surface; they do not attach muscles to bones or produce movement.",
      2: "Alveoli and bronchioles conduct air and support gas exchange; they are not structures that attach to bones for movement.",
      3: "Nephrons and ureters filter and transport urine; muscles, tendons, and ligaments attach to bones and support movement."
    },
    medbio_expand3_l15_slide_12: {
      3: "Tendons attach muscle to bone; they are not a location within a long bone. Spongy bone is found at the epiphyses."
    },
    medbio_expand3_l15_slide_13: {
      1: "Spongy bone is solid mineralized tissue organized as trabeculae, not fluid; unlike compact bone, it has marrow spaces between trabeculae."
    },
    medbio_new_l16_q1: {
      1: "Platelets help blood clot and neutrophils fight infection; red blood cells transport oxygen and carbon dioxide.",
      2: "Neutrophils are immune cells that engulf pathogens; red blood cells carry oxygen and carbon dioxide.",
      3: "Plasma cells produce antibodies; red blood cells transport respiratory gases."
    },
    medbio_new_l16_slide_q6: {
      0: "Leukocytes fight infection; carrying oxygen is the role of red blood cells, not the only way white blood cells protect the body.",
      1: "Platelets form plugs to limit bleeding; leukocytes protect against infection by immune actions such as phagocytosis and antibody production.",
      3: "Bone stores mineral, including calcium; leukocytes are immune cells that defend against pathogens."
    },
    medbio_new_l16_slide_q8: {
      0: "Hemoglobin is an oxygen-carrying protein inside red blood cells, not a dietary substance absorbed by intestinal lymphatics.",
      1: "Calcium salts are mineral nutrients absorbed mainly into blood; intestinal lymphatics are notable for taking up dietary fats.",
      2: "Bile pigments are waste products carried in bile, not dietary fat; intestinal lymphatic vessels absorb fat packaged into chylomicrons."
    },
    medbio_new_l16_slide_q12: {
      0: "Epithelial barriers and mucus movement are epithelial functions; blood instead distributes heat and helps regulate fluid, ions, and pH.",
      1: "Antibody production is performed by plasma cells, and fat is stored by adipocytes; those are not blood's homeostatic roles.",
      2: "Cartilage and bone provide structural support; blood helps homeostasis by distributing heat and regulating fluid, ion, and pH balance."
    },
    medbio_expand3_l16_slide_09: {
      1: "Carbon dioxide is carried from tissues toward the lungs for exhalation; transport only from lungs to tissues reverses that direction.",
      2: "Red blood cells carry carbon dioxide in blood from tissues toward the lungs; the stomach-to-bladder route describes neither gas transport nor blood flow.",
      3: "Bone marrow makes blood cells, but red blood cells carry carbon dioxide through circulation from tissues back toward the lungs."
    },
    medbio_expand3_l16_slide_14: {
      0: "Lymph nodes do not normally disappear during infection; immune activity can make them enlarge as lymphocytes respond to pathogens.",
      1: "Lymph nodes are lymphatic immune organs, not cartilage; infection can cause them to enlarge.",
      2: "Lymph nodes contain immune cells, including lymphocytes; infection does not make them stop containing white blood cells."
    },
    medbio_new_l17_q1: {
      1: "Kidneys filter blood and the bladder stores urine; muscular tissue produces movement, posture, and vital contractions.",
      2: "Antibody production and antigen recognition are immune functions; muscular tissue contracts to support movement, posture, and vital body functions.",
      3: "Vitamin synthesis and nutrient absorption are not broad muscle roles; muscular contractions support movement, posture, and vital functions."
    },
    medbio_new_l17_q2: {
      3: "A tendon is connective tissue that attaches muscle to bone, not a muscle type; smooth muscle is involuntary, non-striated, and found in hollow-organ walls."
    },
    medbio_new_l18_slide_q8: {
      0: "Motor neurons carry commands from the CNS to muscles and glands; sensory neurons carry information in the opposite direction, toward the CNS.",
      1: "Sensory neurons carry signals from receptors toward the CNS; muscle-to-muscle movement is not the direction that defines a sensory neuron.",
      2: "Heart-to-lung transport is blood flow, not a sensory nerve impulse; sensory neurons carry information from sensory organs toward the CNS."
    },
    medbio_expand3_l18_slide_12: {
      2: "Neuron cell bodies are not a peripheral nerve by themselves; peripheral nerves are bundles of axons with connective-tissue sheaths."
    },
    medbio_expand3_l18_slide_16: {
      0: "Red blood cells transport gases; sensory information is integrated in the brain and spinal cord, the CNS.",
      2: "The skin detects many stimuli, but central integration occurs in the brain and spinal cord rather than only at the surface.",
      3: "A tendon transmits force between muscle and bone; sensory information is integrated in the brain and spinal cord."
    },
    medbio_new_l18_q3: {
      0: "Myelin insulates axons and increases impulse-conduction speed; it does not decrease conductivity.",
      2: "Action potentials are regenerated at nodes along the axon; myelin insulates the axon to speed conduction rather than generating them.",
      3: "Neurotransmitters are released at synapses; myelin is an insulating sheath around axons that increases conduction speed."
    },
    medbio_new_l18_q7: {
      0: "Nodes of Ranvier are gaps between myelin segments on an axon, not connections between adjacent neurons; they enable saltatory conduction.",
      2: "Axon terminals release neurotransmitters at synapses; nodes of Ranvier let impulses jump between myelinated segments.",
      3: "Oligodendrocytes make CNS myelin; nodes are gaps in that myelin where the impulse is regenerated."
    },
    medbio_new_l19_q1: {
      3: "Fibroblasts make connective-tissue matrix, usually in the dermis; keratinocytes produce keratin in the epidermis."
    },
    medbio_new_l19_slide_q7: {
      1: "Barrett's esophagus is a change in the esophageal lining, not a change in skin pigment; sunlight stimulates increased melanin production.",
      3: "Melanin does not convert into keratin; melanocytes produce pigment that is transferred to epidermal cells, while keratin is a separate protein."
    },
    medbio_expand3_l30_slide_07: {
      0: "mRNA carries genetic instructions from DNA for translation; a phospholipid is a membrane component, not a nucleic-acid message."
    },
    medbio_expand3_l20_slide_17: {
      1: "Nail cells do not become muscle cells; as they grow outward, they accumulate keratin and become keratinized.",
      2: "Nail cells retain and accumulate keratin as they grow outward; they do not immediately lose all protein.",
      3: "Blood plasma is the liquid portion of blood, not a fate for nail cells; nail cells keratinize as they grow outward."
    },
    medbio_expand3_l21_slide_02: {
      0: "Digestive enzymes catalyze digestion in the digestive tract; circulation transports oxygen and nutrients to tissues.",
      1: "The respiratory system removes carbon dioxide, but neither it nor circulation converts carbon dioxide into oxygen; blood carries respiratory gases and delivers oxygen to tissues.",
      2: "Circulation carries metabolic wastes to the kidneys for removal; it does not prevent wastes from reaching them."
    },
    medbio_expand3_l22_slide_01: {
      1: "Alveoli exchange gases; antibodies are produced by immune cells, not in the alveoli, while respiratory oxygen uptake supplies tissue metabolism.",
      2: "Protein digestion occurs in the gastrointestinal tract, not the lungs; oxygen uptake supports tissue metabolism.",
      3: "Red blood cells are produced mainly in bone marrow; the lungs oxygenate blood so it can supply tissue metabolism."
    },
    medbio_new_l23_q11: {
      1: "Most protein digestion occurs in the stomach and small intestine, not the large intestine, whose key roles include water and electrolyte absorption and feces storage.",
      2: "Pepsin and hydrochloric acid are secreted in the stomach; the large intestine mainly absorbs water and electrolytes and stores feces.",
      3: "Most amino-acid absorption occurs in the small intestine; the large intestine mainly absorbs water and electrolytes and supports bacterial vitamin K synthesis."
    },
    medbio_new_l23_slide_q3: {
      1: "Deglutition means swallowing and moving food through the esophagus; most digestion and nutrient absorption occur farther along the digestive tract.",
      2: "Bile is made by the liver to help digest fats; deglutition is the movement of swallowed food through the esophagus.",
      3: "Kidneys filter blood to form urine; deglutition moves swallowed food from the mouth through the esophagus to the stomach."
    },
    medbio_expand2_l24_slide_12: {
      0: "Atrial natriuretic hormone promotes sodium and water excretion; it does not convert them into glucose.",
      2: "ANP does not stop all glomerular filtration; it promotes sodium and water excretion by the kidneys.",
      3: "ANP promotes sodium and water excretion rather than complete reabsorption."
    },
    medbio_new_l25_q5: {
      2: "Neutrophils are immune cells that fight infection, not glial cells; oligodendrocytes form myelin around axons in the CNS.",
      3: "Erythrocytes carry respiratory gases and are not glial cells; CNS myelin is formed by oligodendrocytes."
    },
    medbio_expand3_l26_slide_07: {
      0: "Taste receptors detect chemicals in food; proprioceptors detect body position and muscle stretch.",
      1: "Olfactory receptors detect odor molecules; proprioceptors signal body position and muscle stretch, not smell.",
      3: "Thermoreceptors detect temperature changes; proprioceptors detect body position and muscle stretch."
    },
    medbio_expand3_l26_slide_10: {
      0: "Bone is structural connective tissue, not the result of sensory transduction; a sensory receptor converts a stimulus into an electrical signal.",
      1: "Hormones are chemical messengers, not the electrical signal produced by sensory transduction.",
      2: "Red blood cells transport respiratory gases; sensory transduction converts a stimulus into an electrical signal."
    },
    medbio_new_l34_q15: {
      1: "Dense cultures scatter and absorb more light, so less passes through; thin tissue sections do not explain culture turbidity.",
      2: "Turbidity reflects suspended cells scattering light; it does not make every cell viable.",
      3: "A denser culture generally transmits less light because cells scatter it; transmission is not independent of culture density."
    },
    medbio_new_l34_q22: {
      1: "Microbes need a carbon source and other nutrients for biosynthesis; oxygen alone cannot supply all cellular building material.",
      2: "Antibodies and hormones can signal or defend but are not the only nutrients needed to build cellular material and support metabolism.",
      3: "Water is necessary, but cells also require elements and compounds as energy sources and building blocks."
    },
    medbio_new_l36_q6: {
      1: "tRNA carries amino acids during translation; blood type alone does not determine microbiota composition.",
      2: "Height alone is not a determinant of microbiota composition; age, diet, environment, antibiotics, genetics, and immunity can influence it."
    },
    medbio_expand3_l36_slide_13: {
      1: "Reduced immune function weakens host control and can permit microbial overgrowth; it does not make the kidneys eliminate all microbes."
    },
    medbio_new_l36_q8: {
      0: "Astrocytes support the nervous system; newborns acquire early microbes through exposures such as passage during delivery.",
      1: "Solid foods are introduced later; a newborn's first microbial exposure is most directly associated with mode of delivery.",
      3: "Vaccination stimulates an immune response but does not provide the first microbial community; initial acquisition is linked to delivery."
    },
    medbio_gap_l37_slide_q4: {
      2: "Host height alone does not determine clearance or disease; outcome depends on microbial dose and virulence, entry route, and host defenses.",
      3: "The number of organs is not the determining factor; infection outcome depends on the microbe, route of entry, and host defenses."
    },
    medbio_gap_l37_slide_q5: {
      3: "Neutralism means neither organism is affected; parasitism specifically benefits the parasite while harming its host."
    },
    medbio_expand3_l37_slide_11: {
      0: "Normal flora can produce some vitamins, including vitamin K and B vitamins; they do not convert water into protein.",
      1: "Normal flora can supplement nutrition but cannot replace all dietary nutrients; they may contribute vitamins such as K and B.",
      3: "Red blood cells are produced in bone marrow; some normal flora instead contribute to nutrition by producing vitamins."
    },
    medbio_expand3_l37_slide_18: {
      0: "An antibody is a host immune protein that binds antigens; an exotoxin is a toxic protein released by bacteria."
    },
    medbio_new_l37_q17: {
      0: "A pathogen is any disease-causing agent, while a parasite specifically lives on or in a host and harms it; the terms can overlap but are not identical.",
      3: "Commensals generally live with the host without causing harm; parasites live on or in the host and cause harm."
    },
    medbio_new_l37_q18: {
      0: "Adult cestodes are typically hermaphroditic rather than having separate sexes; they live as parasites in the host's small intestine.",
      1: "Cestodes lack a complete digestive tract and absorb nutrients through their body surface; adults live in the host's small intestine.",
      2: "Adult cestodes are parasitic tapeworms in the host's small intestine, not free-living aquatic organisms."
    },
    medbio_gap_l38_slide_q7: {
      1: "A toxoid is made by detoxifying an exotoxin while retaining its antigenic properties; adding endotoxin would not perform that conversion.",
      2: "A toxoid retains recognizable antigenic structure while losing toxicity; removing all protein structure would prevent recognition.",
      3: "LPS is associated with Gram-negative bacterial outer membranes and endotoxin; a toxoid is a detoxified exotoxin protein."
    },
    medbio_expand_l38_slide_07: {
      2: "ID50 is a dose measured by the proportion infected, not a recovery time; it infects half of the exposed population.",
      3: "Antibody concentration is an immune measurement, not an infectious dose; ID50 is the dose that infects half the exposed population."
    },
    medbio_expand3_l30_slide_08: {
      0: "Glycogen stores glucose as an energy reserve; transcription instead uses DNA as the template for making mRNA.",
      2: "A protein is not the template for mRNA; RNA polymerase reads DNA during transcription.",
      3: "A lipid bilayer forms cell membranes; DNA, not the membrane, provides the sequence template for mRNA."
    },
    medbio_new_l31_slide_q5: {
      1: "Regulation prevents every gene from being active in every cell; it helps each cell express only the genes needed in its context.",
      2: "Gene-expression regulation does not prevent all RNA processing; it controls expression at multiple stages to tune which products are made.",
      3: "Regulation controls when and where genes are expressed; increasing mutation frequency would damage genetic information rather than serve this purpose."
    },
    medbio_expand3_l31_slide_02: {
      0: "Translation reads mRNA to build a polypeptide; transcription copies information from DNA into RNA.",
      1: "Protein folding shapes a polypeptide after translation; transcription is the step that copies DNA information into RNA.",
      2: "Cytokinesis separates daughter-cell cytoplasm; transcription makes RNA from a DNA template."
    },
    medbio_expand3_l31_slide_13: {
      1: "DNA polymerase copies DNA during replication; tRNA carries an anticodon that pairs with an mRNA codon during translation.",
      2: "A phospholipid is a membrane lipid, not an adaptor between codons and amino acids; tRNA carries the complementary anticodon.",
      3: "Golgi vesicles package and transport cell products; tRNA pairs its anticodon with an mRNA codon at the ribosome."
    },
    medbio_new_l32_q1: {
      1: "DNA sequencing reads nucleotide order; it does not measure how quickly a protein folds.",
      2: "A cell membrane is made from lipids and proteins; sequencing determines the order of nucleotides in DNA.",
      3: "A karyotype examines chromosome number and large-scale structure; DNA sequencing determines nucleotide order."
    },
    medbio_new_l32_q2: {
      1: "Translation uses mRNA to build a protein; PCR amplifies a selected DNA sequence into many copies.",
      2: "PCR amplifies DNA rather than digesting lipids; lipid digestion is a biochemical process, not nucleic-acid amplification.",
      3: "Density separation sorts particles or cells by density; PCR makes many copies of a specific DNA sequence."
    },
    "medbio_added_l32-sequencing-applications": {
      1: "Blood-pressure measurement and red-cell counting are clinical measurements, not DNA-sequencing applications; sequencing reads nucleotide variants and can support disease or forensic analysis.",
      2: "Sequencing reads DNA; replacing every gene with an identical copy would be genome manipulation, not sequence analysis.",
      3: "Protein concentration can be measured with protein assays; DNA sequencing reads genetic material to identify variants and support forensic or evolutionary analysis."
    },
    "medbio_added_l32-cloning-host-expression": {
      1: "A plasmid carrying a gene is copied as DNA and may direct protein production; it is not immediately converted into an antibody.",
      2: "A host bacterium can retain and replicate an inserted gene on the plasmid; removal before division is not an automatic consequence of transformation.",
      3: "A bacterial host can express an inserted gene when it has suitable regulatory elements; DNA replication alone does not prevent transcription and translation."
    },
    "medbio_added_l32-gmo-transgenic": {
      1: "Either animals or bacteria can be genetically modified or transgenic; the distinction is genome modification versus insertion of a foreign gene.",
      2: "Both terms involve genetic change; a GMO has a modified genome, while a transgenic organism carries an inserted foreign gene.",
      3: "A transgenic organism contains an inserted foreign gene in its genome, which is inherited as DNA; it is not an RNA-only organism."
    },
    medbio_expand_l38_slide_15: {
      1: "Capsular polysaccharide forms a protective outer layer; lipid A within LPS, not the capsule, is responsible for endotoxin toxicity.",
      2: "The bacterial chromosome carries genetic information; lipid A is the toxic portion of lipopolysaccharide.",
      3: "The flagellar filament enables motility; lipid A in LPS is the part responsible for endotoxin toxicity."
    },
    medbio_expand_l38_slide_16: {
      1: "In an A-B toxin, the A subunit performs the toxic action while the B subunit binds the host cell.",
      2: "The bacterial capsule is a surface structure; the B subunit binds host cells so the A subunit can act.",
      3: "Host antibodies are immune proteins; the toxin's B subunit binds the host cell and is not an antibody."
    },
    medbio_new_l39_q1: {
      2: "A vaccine stimulates immune protection and does not prevent every infection; an antimicrobial directly kills microbes or inhibits their growth.",
      3: "A bacterial nutrient supports growth rather than inhibiting it; an antimicrobial agent kills microorganisms or prevents their growth."
    },
    medbio_new_l39_q4: {
      1: "Broad-spectrum antibiotics target a wider range of bacteria, not one viral strain; antibiotics do not act against viruses.",
      2: "Broad-spectrum antibiotics act against a wider range of bacteria; drugs that work only on fungi are antifungals."
    },
    medbio_expand2_l39_slide_07: {
      0: "An inhibition zone measures bacterial growth around an antibiotic disk, not a patient's immune memory.",
      1: "Standardized breakpoints interpret the measured inhibition zone; they do not replace the laboratory test that produces it.",
      3: "A visible zone alone does not establish clinical suitability; standardized breakpoints are needed to interpret susceptibility."
    },
    medbio_expand2_l39_slide_08: {
      0: "A toxoid is an inactivated toxin used to stimulate immunity; antifungals are drugs that target fungal infections.",
      2: "Antivirals target viruses, not fungi; antifungal drugs are used to treat fungal infections.",
      3: "Antibacterial antibiotics target bacteria; antifungals target fungal infections."
    },
    medbio_new_l40_q8: {
      1: "One Health surveillance depends on communication among human, animal, and environmental sectors so they can detect and respond to outbreaks together.",
      2: "Shared surveillance supports early coordinated detection; it does not replace clinical diagnosis with animal testing.",
      3: "Surveillance cannot prevent microbial evolution; coordinated information-sharing helps detect and limit outbreaks."
    },
    medbio_new_l40_q9: {
      1: "Houseflies can mechanically spread microbes, but the lecture identifies Aedes mosquitoes as the vector for dengue.",
      2: "Ticks transmit other pathogens, but the dengue vector identified in the lecture is the Aedes mosquito.",
      3: "Fleas can vector some pathogens, but dengue transmission in the lecture is associated with Aedes mosquitoes."
    },
    medbio_gap_l40_slide_q2: {
      1: "A single infection in one person is not a pandemic; a pandemic is an epidemic spreading across countries or continents.",
      2: "A disease restricted to animals is not a pandemic in humans; pandemic describes widespread epidemic spread across countries or continents.",
      3: "Treatment availability does not define a pandemic; the term describes an epidemic's broad geographic spread."
    },
    medbio_gap_l40_slide_q3: {
      1: "Clean water alone is not the listed animal-to-human spillover route; examples include animal contact, raw products, animal waste, or vector bites.",
      2: "Human-only contact is not the animal or environmental exposure before spillover; the listed routes include animals, raw milk or meat, waste, and vectors.",
      3: "A surface that has never carried a pathogen cannot transmit it; the listed spillover exposures involve infected animals, animal products or waste, or vectors."
    },
    medbio_expand3_l40_slide_05: {
      1: "Emerging infections can be difficult to control when pathogens have not been eliminated and vaccines, drugs, or tests are not yet available.",
    },
    medbio_expand3_l40_slide_07: {
      0: "Travel can carry infected people and pathogens to new locations; it does not block routes of transmission.",
      1: "International travel can move infections beyond their original locations, so it does not ensure they remain local.",
      3: "Travel changes where infected people and pathogens can spread; it does not make microbes noninfectious."
    },
    medbio_expand3_l40_slide_17: {
      1: "Animal contact and travel help assess infectious exposures; they do not determine a patient's blood group.",
      2: "Exposure history guides which infections to consider but does not replace diagnostic testing.",
      3: "Animal contact or travel can narrow possibilities but cannot by itself identify the exact pathogen."
    },
    medbio_new_l41_q3: {
      2: "Neutrophils are innate phagocytes, not lymphocytes that mature in bone marrow and differentiate into antibody-secreting plasma cells."
    },
    medbio_expand3_l41_slide_02: {
      1: "Self-tolerance preserves immune cells while preventing attacks on healthy self tissues; it does not destroy all immune cells.",
      2: "Self-tolerance limits responses to self, not all responses to pathogens; immune defenses must still recognize and fight infections."
    },
    medbio_expand3_l41_slide_12: {
      0: "Fibroblasts make connective-tissue matrix; neutrophils are rapid phagocytes recruited early in acute inflammation.",
      2: "Plasma cells secrete antibodies; neutrophils are the rapid phagocytes characteristic of acute inflammation.",
      3: "Red blood cells carry respiratory gases; neutrophils engulf microbes during acute inflammation."
    },
    medbio_expand3_l41_slide_13: {
      1: "Platelets form hemostatic plugs; plasma cells, not platelets, secrete antibodies.",
      2: "Neutrophils are innate phagocytes that attack microbes; plasma cells secrete antibodies.",
      3: "Epithelial cells form barriers and glands; plasma cells are differentiated B cells that secrete antibodies."
    },
    medbio_pad_l41_1: {
      1: "Erythrocytes transport gases; neutrophils are the rapid phagocytes recruited early during acute inflammation.",
      2: "Plasma cells secrete antibodies; neutrophils are innate phagocytes that respond rapidly to infection.",
      3: "Mature red blood cells carry respiratory gases and lack nuclei; neutrophils are nucleated immune cells that phagocytose microbes."
    },
    medbio_expand3_l42_slide_08: {
      0: "Antibiotics do not turn bacteria into viruses; broad-spectrum drugs can remove protective bacteria and allow opportunists to overgrow.",
      2: "Broad-spectrum antibiotics do not reliably increase immune memory; they can disrupt normal microbiota that restrain opportunistic microbes.",
      3: "Antibiotics do not strengthen mucosal barriers; they may disrupt protective microbiota and permit opportunistic overgrowth."
    },
    medbio_expand3_l42_slide_12: {
      0: "Opsonization coats a microbe to help phagocytes recognize and engulf it; it does not synthesize a viral genome.",
      2: "Opsonization promotes immune-cell binding to a microbe, not prevents it; coating marks the microbe for recognition and engulfment.",
      3: "Opsonization coats microbes for immune recognition and engulfment; it cannot transform a microbe into a red blood cell."
    },
    medbio_expand3_l42_slide_13: {
      1: "A viral envelope protein is part of a virus, not an innate-cell receptor; pattern-recognition receptors detect shared microbial patterns.",
      2: "Antibodies are made by plasma cells, not red blood cells; a pattern-recognition receptor is an innate receptor for common microbial features.",
      3: "Taste receptors detect food chemicals; pattern-recognition receptors on innate cells recognize shared microbial patterns."
    },
    medbio_new_l42_q4: {
      0: "Endotoxins are microbial toxins, not host defenses; the skin barrier protects the host by limiting microbial entry.",
      2: "Microbial capsules can help pathogens evade phagocytosis; they are not host defenses like the skin barrier.",
      3: "Biofilms are microbial communities that can protect microbes; the skin barrier is a host defense."
    },
    medbio_new_l43_q3: {
      1: "Heavy chains are parts of immunoglobulins, not haptens; a hapten is usually too small to trigger immunity without a carrier protein.",
      2: "A hapten is not defined by binding only the Fc region; it is a small molecule that usually needs a carrier protein to elicit a response.",
      3: "Haptens are small molecules and are not made only by B cells; they generally need to bind a carrier protein to become immunogenic."
    },
    medbio_new_l43_q5: {
      0: "The antigen's antibody-binding site is an epitope; the paratope is the complementary binding site on the antibody.",
      2: "An antigen does not have an antibody constant region; the paratope is on the antibody and binds an antigen epitope.",
      3: "A hapten is a small antigen that may need a carrier; the paratope is the antigen-binding site on an antibody."
    },
    medbio_expand3_l43_slide_09: {
      2: "A bacterial capsule is not an antibody region; the Fc region of an antibody can bind immune-cell receptors or complement.",
      3: "The nucleolus assembles ribosomal subunits; the antibody Fc region interacts with immune cells or complement."
    },
    medbio_expand2_l44_slide_10: {
      1: "Preformed antibodies provide passive immunity; a live attenuated vaccine instead contains a weakened organism that can replicate to a limited extent.",
      2: "An unmodified bacterial toxin is not a live attenuated organism; a weakened pathogen with limited replication is the live attenuated vaccine type."
    },
    medbio_user_doctor_l44_q1: {
      0: "Endotoxin is LPS, not the protein toxin chemically detoxified to make classic toxoid vaccines; toxoids are derived from exotoxins."
    },
  };
  const MEDBIO_BASE_LECTURES = (MEDBIO_BASE.lectures || []).map(lecture => ({
    ...lecture,
    questions: (lecture.questions || []).filter(question => !MEDBIO_REMOVED_QUESTION_IDS.has(question.id))
  }));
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
  MEDBIO_GENERATED.lectures = MEDBIO_GENERATED.lectures.map(lecture => ({
    ...lecture,
    questions: (lecture.questions || []).map(question => {
      const overrides = MEDBIO_WRONG_REASON_OVERRIDES[question.id];
      if (!overrides) return question;
      Object.keys(overrides).forEach(index => {
        if (Number(index) === Number(question.answer) || Number(index) < 0 || Number(index) >= question.options.length) {
          throw new Error(`Invalid wrong-reason override for Medical Biology question ${question.id}.`);
        }
      });
      return { ...question, wrongReasons: { ...(question.wrongReasons || {}), ...overrides } };
    })
  }));
  Object.keys(MEDBIO_WRONG_REASON_OVERRIDES).forEach(questionId => {
    if (!MEDBIO_GENERATED.lectures.some(lecture => lecture.questions.some(question => question.id === questionId))) {
      throw new Error(`Unknown question for wrong-reason override: ${questionId}`);
    }
  });
  MEDBIO_GENERATED.lectures.forEach(lecture => {
    lecture.questions.forEach(question => {
      question.options.forEach((_, index) => {
        if (index !== question.answer && !question.wrongReasons?.[index]?.trim()) {
          throw new Error(`Missing wrong-choice explanation for Medical Biology question ${question.id}, option ${index}.`);
        }
      });
    });
  });
  const MEDBIO_MODULE_LAYOUT_VERSION = (() => {
    let hash = 2166136261;
    const ids = MEDBIO_GENERATED.lectures.flatMap(lecture => lecture.questions || []).map(question => question.id);
    for (const character of `all-lectures-v5:${ids.join("|")}`) {
      hash ^= character.charCodeAt(0);
      hash = Math.imul(hash, 16777619);
    }
    return `all-lectures-v5-${(hash >>> 0).toString(36)}`;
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

  const MEDBIO_LAB_PICTURE_LECTURE_ID = "medbio_lab_pictures";
  if (!MEDBIO_LAB_PICTURES || MEDBIO_LAB_PICTURES.id !== MEDBIO_LAB_PICTURE_LECTURE_ID ||
      !Array.isArray(MEDBIO_LAB_PICTURES.questions) || !MEDBIO_LAB_PICTURES.questions.length) {
    throw new Error("The lab picture question bank is missing or invalid.");
  }
  LECTURE_MAP[MEDBIO_LAB_PICTURE_LECTURE_ID] = { ...MEDBIO_LAB_PICTURES, subjectId: "phy101" };
  MEDBIO_LAB_PICTURES.questions.forEach(question => {
    QUESTION_MAP[question.id] = {
      ...question,
      subjectId: "phy101",
      lectureId: MEDBIO_LAB_PICTURE_LECTURE_ID,
      lectureCode: MEDBIO_LAB_PICTURES.code,
      lectureTitle: MEDBIO_LAB_PICTURES.title
    };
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
    const lectures = MEDBIO_GENERATED.lectures;
    const moduleSize = 60;
    const totalQuestions = lectures.reduce((count, lecture) => count + (lecture.questions || []).length, 0);
    const fullModuleCount = Math.floor(totalQuestions / moduleSize);
    const moduleCount = Math.ceil(totalQuestions / moduleSize);
    const buckets = Array.from({ length: moduleCount }, () => ({ count: 0, byLecture: new Map() }));
    const partialModuleSize = totalQuestions % moduleSize;
    let nextModule = 0;

    lectures.forEach(lecture => {
      const questions = lecture.questions || [];
      questions.forEach(question => {
        let moduleIndex = null;
        for (let offset = 0; offset < moduleCount; offset++) {
          const candidate = (nextModule + offset) % moduleCount;
          const capacity = candidate < fullModuleCount ? moduleSize : partialModuleSize;
          if (buckets[candidate].count < capacity) {
            moduleIndex = candidate;
            nextModule = (candidate + 1) % moduleCount;
            break;
          }
        }
        if (moduleIndex === null) throw new Error(`Unable to assign Medical Biology question ${question.id} to a module.`);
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

  function getSavedMedbioAnswer(questionId) {
    let answer = state.answers[questionId] || null;
    Object.values(state.medbioModules || {}).forEach(progress => {
      const moduleAnswer = progress?.answers?.[questionId];
      if (moduleAnswer && (!answer ||
          (Number(moduleAnswer.timestamp) || 0) > (Number(answer.timestamp) || 0))) {
        answer = moduleAnswer;
      }
    });
    return answer;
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
    const allQuestions = groups.flatMap(group => group.questions);
    const allMistakeIds = getMedbioLectureReviewQuestionIds(allQuestions, "mistakes");
    const allFlaggedIds = getMedbioLectureReviewQuestionIds(allQuestions, "flagged");
    const unansweredIds = [...new Set(allQuestions
      .filter(question => !state.answers[question.id])
      .map(question => question.id))];
    el("landingView").classList.add("hidden");
    el("medbioChoiceView").classList.add("hidden");
    el("medbioModulesView").classList.add("hidden");
    el("medbioLectureChooserView").classList.remove("hidden");
    el("dashboardView").classList.add("hidden");
    el("quizView").classList.add("hidden");
    el("medbioLectureBankStatus").textContent = `${groups.length} lectures · all sources`;
    el("medbioAllLectureDrillStatus").textContent =
      `Across all lectures · ${allMistakeIds.length} mistakes · ${allFlaggedIds.length} flagged`;
    const allMistakesButton = el("medbioAllLectureMistakesBtn");
    allMistakesButton.disabled = allMistakeIds.length === 0;
    allMistakesButton.textContent = `Big Drill · All Mistakes (${allMistakeIds.length})`;
    allMistakesButton.onclick = () =>
      startMedbioDrill(allMistakeIds, "lecture", "All Lectures", "mistakes");
    const allFlaggedButton = el("medbioAllLectureFlaggedBtn");
    allFlaggedButton.disabled = allFlaggedIds.length === 0;
    allFlaggedButton.textContent = `Big Flagged · All Flagged (${allFlaggedIds.length})`;
    allFlaggedButton.onclick = () =>
      startMedbioDrill(allFlaggedIds, "lecture", "All Lectures", "flagged");
    const unansweredButton = el("medbioAllLectureRemainingBtn");
    unansweredButton.disabled = unansweredIds.length === 0;
    unansweredButton.textContent = `Solve All Remaining Questions (${unansweredIds.length})`;
    unansweredButton.onclick = () => startMedbioRemainingQuestions(unansweredIds);
    el("medbioLectureGrid").innerHTML = groups.map(({ lecture, questions }) => {
      const answered = questions.filter(question => state.answers[question.id]).length;
      const mistakeIds = getMedbioLectureReviewQuestionIds(questions, "mistakes");
      const flaggedIds = getMedbioLectureReviewQuestionIds(questions, "flagged");
      const pct = questions.length ? Math.round(answered / questions.length * 100) : 0;
      const progressClass = answered === questions.length
        ? "is-complete"
        : answered ? "is-in-progress" : "is-not-started";
      return `<article class="lecture-card medbio-lecture-card ${progressClass}" data-generated-lecture="${esc(lecture.id)}"><div class="lec-card-top"><span class="lec-code">${esc(lecture.code)}</span><span class="lec-qcount">${questions.length} Qs</span></div><h3 class="lec-title">${esc(lecture.title)}</h3><div class="lec-progress-row"><div class="lec-progress-meta"><span>${answered}/${questions.length} answered</span><span>${pct}%</span></div><div class="progress-track sm"><div class="progress-fill" style="width:${pct}%"></div></div></div><div class="medbio-drill-panel"><span>Saved practice · ${mistakeIds.length} mistakes · ${flaggedIds.length} flagged</span><div class="medbio-drill-actions"><button class="btn btn-danger-outline btn-sm" data-generated-drill="${esc(lecture.id)}" data-drill-kind="mistakes" ${mistakeIds.length ? "" : "disabled"}>Auto Drill Mistakes</button><button class="btn btn-outline btn-sm" data-generated-drill="${esc(lecture.id)}" data-drill-kind="flagged" ${flaggedIds.length ? "" : "disabled"}>Drill Flagged</button></div></div><div class="lec-actions"><button class="btn btn-primary btn-sm" data-generated-lecture="${esc(lecture.id)}">${answered ? "Continue Lecture Quiz" : "Start Lecture Quiz"}</button>${answered ? `<button class="btn btn-outline btn-sm" data-reset-generated="${esc(lecture.id)}">Restart Lecture</button>` : ""}</div></article>`;
    }).join("");
    el("medbioLectureGrid").querySelectorAll(".medbio-lecture-card").forEach(card =>
      card.addEventListener("click", event => {
        const drillButton = event.target.closest("[data-generated-drill]");
        if (drillButton) {
          event.stopPropagation();
          const lecture = groups.find(group => group.lecture.id === drillButton.getAttribute("data-generated-drill"));
          if (!lecture) return;
          const kind = drillButton.getAttribute("data-drill-kind");
          const questionIds = getMedbioLectureReviewQuestionIds(lecture.questions, kind);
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

  function getMedbioLectureReviewQuestionIds(questions, kind) {
    return [...new Set(questions
      .filter(question => {
        const answer = state.answers[question.id];
        return kind === "mistakes"
          ? answer && !answer.correct
          : !!state.bookmarks[question.id];
      })
      .map(question => question.id))];
  }

  function updateMedbioBankStatus() {
    const groups = MEDBIO_GENERATED.lectures || [];
    const recommendedCount = groups.reduce((n, lecture) => n + (lecture.questions || []).length, 0);
    const questions = groups.flatMap(lecture => lecture.questions || []);
    const doctorQuestions = questions.filter(question => question.sourceType === "doctor");
    const pastQuestions = questions.filter(question => question.sourceType === "past");
    const slideQuestions = questions.filter(question => question.sourceType === "slide");
    const countsFor = sourceQuestions => ({
      mistakes: sourceQuestions.filter(question => {
        const answer = getSavedMedbioAnswer(question.id);
        return answer && !answer.correct;
      }).length,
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
    const labPictureCount = LECTURE_MAP[MEDBIO_LAB_PICTURE_LECTURE_ID].questions.length;
    el("medbioLabPictureOpenBtn").textContent = `Choose Labs & Format (${labPictureCount} images)`;
  }

  let labFlashcardSession = null;
  function renderMedbioLabFlashcard() {
    if (!labFlashcardSession || !labFlashcardSession.questionIds.length) return;
    const { questionIds, index, revealed } = labFlashcardSession;
    const question = QUESTION_MAP[questionIds[index]];
    if (!question) throw new Error(`Unknown lab picture flashcard: ${questionIds[index]}`);
    el("labFlashcardsTitle").textContent = labFlashcardSession.title;
    el("labFlashcardProgress").textContent = `${index + 1} / ${questionIds.length}`;
    el("labFlashcardImage").src = question.image;
    el("labFlashcardImage").alt = question.imageAlt || "Unlabeled lab practical image";
    el("labFlashcardPrompt").textContent = question.q;
    el("labFlashcardAnswer").innerHTML = revealed
      ? `<strong>${esc(question.options[question.answer])}</strong><p>${esc(question.explanation || "")}</p>`
      : "";
    el("labFlashcardAnswer").classList.toggle("hidden", !revealed);
    el("labFlashcardRevealBtn").classList.toggle("hidden", revealed);
    el("labFlashcardPrevBtn").disabled = index === 0;
    el("labFlashcardNextBtn").disabled = index === questionIds.length - 1;
  }

  function startMedbioLabFlashcards(questions, title, shuffle = false) {
    const questionIds = questions.map(question => question.id);
    labFlashcardSession = {
      questionIds: shuffle ? shuffleArr(questionIds) : questionIds,
      index: 0,
      revealed: false,
      title
    };
    el("labPictureFlashcardsModal").classList.remove("hidden");
    renderMedbioLabFlashcard();
  }

  function getLabPictureSelection() {
    const scope = document.querySelector('input[name="labPictureScope"]:checked')?.value;
    if (scope === "all") {
      return {
        key: "all",
        title: "All Labs — Mixed",
        code: "All Labs · Mixed",
        questions: MEDBIO_LAB_PICTURES.questions
      };
    }
    if (scope !== "per-lab") return null;
    const documentId = el("labPictureLabSelect").value;
    if (!documentId) return null;
    const labDocument = MEDBIO_LAB_PICTURES.documents.find(item => item.id === documentId);
    if (!labDocument) return null;
    const questions = MEDBIO_LAB_PICTURES.questions.filter(question =>
      question.source.document === documentId || question.source.documents?.includes(documentId)
    );
    if (!questions.length) return null;
    return {
      key: documentId,
      title: labDocument.displayName,
      code: labDocument.displayName,
      questions
    };
  }

  function updateLabPictureSetup() {
    const scope = document.querySelector('input[name="labPictureScope"]:checked')?.value;
    const perLab = scope === "per-lab";
    el("labPictureLabSelect").disabled = !perLab;
    const selection = getLabPictureSelection();
    const format = document.querySelector('input[name="labPictureFormat"]:checked')?.value;
    el("labPicturePrintBtn").disabled = !selection;
    el("labPictureStartBtn").disabled = !selection || !["flashcards", "mcq"].includes(format);
  }

  function openLabPictureSetup() {
    const select = el("labPictureLabSelect");
    document.querySelectorAll('input[name="labPictureScope"], input[name="labPictureFormat"]').forEach(input => { input.checked = false; });
    select.value = "";
    updateLabPictureSetup();
    el("labPictureSetupModal").classList.remove("hidden");
  }

  function startLabPictureMCQ(selection) {
    const lectureId = `${MEDBIO_LAB_PICTURE_LECTURE_ID}_${selection.key}`;
    const lecture = {
      ...MEDBIO_LAB_PICTURES,
      id: lectureId,
      code: `LAB PICTURES · ${selection.code}`,
      title: selection.title,
      questions: selection.questions.map((question, index) => ({ ...question, num: index + 1 }))
    };
    LECTURE_MAP[lectureId] = lecture;
    startLecture(lectureId);
  }

  function startSelectedLabPicturePractice() {
    const selection = getLabPictureSelection();
    const format = document.querySelector('input[name="labPictureFormat"]:checked')?.value;
    if (!selection || !["flashcards", "mcq"].includes(format)) return;
    el("labPictureSetupModal").classList.add("hidden");
    if (format === "flashcards") startMedbioLabFlashcards(selection.questions, `Lab Picture Flashcards · ${selection.title}`);
    else startLabPictureMCQ(selection);
  }

  function printLabPictureSelection(selection) {
    if (!selection) return;
    const letters = ["A", "B", "C", "D"];
    const questions = selection.questions.map((question, index) =>
      `<article class="lab-print-question"><h2>${index + 1}. ${esc(question.q)}</h2><img src="${esc(question.image)}" alt="Unlabeled lab practical image" /><ol type="A">${question.options.map(option => `<li>${esc(option)}</li>`).join("")}</ol></article>`
    ).join("");
    const answers = selection.questions.map((question, index) =>
      `<li>${index + 1}. ${letters[question.answer]} — ${esc(question.options[question.answer])}</li>`
    ).join("");
    el("labPicturesPrintSheet").innerHTML =
      `<header><h1>Lab Picture Practice</h1><p>${esc(selection.title)} · ${selection.questions.length} questions</p></header><main>${questions}</main><section class="lab-print-answer-key"><h2>Answer Key</h2><ol>${answers}</ol></section>`;
    window.print();
  }

  function startMedbioSourceQuiz(source, filter = "all") {
    const questions = (MEDBIO_GENERATED.lectures || [])
      .flatMap(lecture => lecture.questions || [])
      .filter(question => question.sourceType === source)
      .filter(question => {
        const answer = getSavedMedbioAnswer(question.id);
        return filter === "mistakes"
          ? answer && !answer.correct
          : filter === "flagged" ? !!state.bookmarks[question.id] : true;
      });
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
      ? Object.fromEntries(questions.flatMap(question => {
        const answer = getSavedMedbioAnswer(question.id);
        return answer ? [[question.id, answer]] : [];
      }))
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
        ? Math.max(0, questions.findIndex(question => {
          const answer = getSavedMedbioAnswer(question.id);
          return !answer || !answer.correct;
        }))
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

  function startMedbioRemainingQuestions(questionIds) {
    if (!questionIds.length) return;
    session = {
      mode: "medbio-recommended-lecture",
      lectureId: null,
      generatedLectureId: null,
      moduleIndex: null,
      timerDeadlineAt: null,
      moduleReviewMode: false,
      moduleTimedOut: false,
      title: "Quiz by Lecture — Remaining Questions",
      kicker: `${questionIds.length} Unanswered Questions · All Lectures`,
      questionIds: questionIds.slice(),
      optionOrders: {},
      sessionAnswers: {},
      index: 0,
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
      const isLabPictureQuiz = session.lectureId?.startsWith(MEDBIO_LAB_PICTURE_LECTURE_ID);
      el("backToDashBtn").textContent = session.mode === "medbio-module" || session.medbioDrillContext === "module" ? "← Module List" :
        session.mode === "medbio-recommended-lecture" || session.medbioDrillContext === "lecture" ? "← Choose Lecture" :
        session.mode === "medbio-recommended" || session.mode === "general-mixed" ||
          session.mode === "medbio-doctor-examples" || session.mode === "medbio-past-papers" ||
          session.mode === "medbio-slide-mcqs" || isLabPictureQuiz
          ? "← Practice Choices" : "← All Lectures";
      el("summaryBackBtn").textContent = session.mode === "medbio-module" || session.medbioDrillContext === "module" ? "← Module List" :
        session.mode === "medbio-recommended-lecture" || session.medbioDrillContext === "lecture" ? "← Choose Lecture" :
        session.mode === "medbio-recommended" || session.mode === "general-mixed" ||
          session.mode === "medbio-doctor-examples" || session.mode === "medbio-past-papers" ||
          session.mode === "medbio-slide-mcqs" || isLabPictureQuiz
          ? "← Practice Choices" : "← Back to All Lectures";
    }
    renderQ(); window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const getRec = id => session.mode === "medbio-module"
    ? (getModuleAnswers(session.moduleIndex)[id] || null)
    : session.mode === "lecture" ? (state.answers[id] || null) : (session.sessionAnswers[id] || null);
  function setRec(id, origIdx) {
    if (getRec(id)) return;
    const q = QUESTION_MAP[id], r = { selected: origIdx, correct: origIdx === q.answer, timestamp: Date.now() };
    if (session.mode === "medbio-module") {
      getModuleAnswers(session.moduleIndex)[id] = r;
      session.sessionAnswers[id] = r;
    } else if (session.mode === "medbio-lecture-drill" || session.mode === "medbio-module-drill" ||
      session.mode === "lecture-autodrill") {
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
    if (eb.dataset.questionId !== qid) {
      eb.open = false;
      eb.dataset.questionId = qid;
    }
    el("expToggleText").textContent = isArabicStudy() ? "الشرح" : "Explanation";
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
  el("medbioLabPictureOpenBtn").addEventListener("click", openLabPictureSetup);
  el("labPictureSetupCloseBtn").addEventListener("click", () => el("labPictureSetupModal").classList.add("hidden"));
  el("labPictureSetupModal").addEventListener("click", event => {
    if (event.target === el("labPictureSetupModal")) el("labPictureSetupModal").classList.add("hidden");
  });
  document.querySelectorAll('input[name="labPictureScope"], input[name="labPictureFormat"]').forEach(input => input.addEventListener("change", updateLabPictureSetup));
  el("labPictureLabSelect").addEventListener("change", updateLabPictureSetup);
  el("labPictureStartBtn").addEventListener("click", startSelectedLabPicturePractice);
  el("labPicturePrintBtn").addEventListener("click", () => {
    const selection = getLabPictureSelection();
    el("labPictureSetupModal").classList.add("hidden");
    printLabPictureSelection(selection);
  });
  el("labFlashcardsCloseBtn").addEventListener("click", () => el("labPictureFlashcardsModal").classList.add("hidden"));
  el("labPictureFlashcardsModal").addEventListener("click", event => {
    if (event.target === el("labPictureFlashcardsModal")) el("labPictureFlashcardsModal").classList.add("hidden");
  });
  el("labFlashcardShuffleBtn").addEventListener("click", () => {
    if (!labFlashcardSession) return;
    labFlashcardSession.questionIds = shuffleArr(labFlashcardSession.questionIds);
    labFlashcardSession.index = 0;
    labFlashcardSession.revealed = false;
    renderMedbioLabFlashcard();
  });
  el("labFlashcardRevealBtn").addEventListener("click", () => {
    if (!labFlashcardSession) return;
    labFlashcardSession.revealed = true;
    renderMedbioLabFlashcard();
  });
  el("labFlashcardPrevBtn").addEventListener("click", () => {
    if (!labFlashcardSession || labFlashcardSession.index === 0) return;
    labFlashcardSession.index--;
    labFlashcardSession.revealed = false;
    renderMedbioLabFlashcard();
  });
  el("labFlashcardNextBtn").addEventListener("click", () => {
    if (!labFlashcardSession || labFlashcardSession.index >= labFlashcardSession.questionIds.length - 1) return;
    labFlashcardSession.index++;
    labFlashcardSession.revealed = false;
    renderMedbioLabFlashcard();
  });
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
    if (session.lectureId?.startsWith(MEDBIO_LAB_PICTURE_LECTURE_ID)) return renderMedbioChooser();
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
