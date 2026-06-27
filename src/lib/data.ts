import type { Article, LabReport, Product, Review, Testimonial } from "./types";

export const SITE = {
  name: "Prime Labs",
  shortName: "Prime",
  tagline: "Research-Grade. Verified Pure.",
  description:
    "Prime Labs supplies third-party tested, research-grade peptides and compounds for laboratory and scientific research. Every batch is verified for purity, identity, and potency.",
  url: "https://primelab.us.com",
  email: "drscottpearson@gmail.com",
  phone: "+1 (973) 555-0100",
  address: "42 Hobart Pl, Clifton, NJ 07011",
};

export const CATEGORIES = ["Peptides", "Bacteriostatic Water"];

const PEPTIDE_SPECS = (purity: string, size: string) => [
  { label: "Purity", value: `≥${purity} (HPLC verified)` },
  { label: "Molecular Form", value: "Lyophilized powder" },
  { label: "Storage", value: "-20°C, protect from light" },
  { label: "Vial Size", value: size },
  { label: "Reconstitution", value: "Bacteriostatic water (research use)" },
  { label: "CoA", value: "Included with every batch" },
];

const STANDARD_FAQ = (name: string) => ({
  question: "Is this product for human consumption?",
  answer: `No. ${name} is sold strictly for laboratory research purposes. It is not a drug, food, or cosmetic, and is not intended for human or animal use.`,
});

const STORAGE_FAQ = {
  question: "How should the vial be stored?",
  answer:
    "Store lyophilized vials at -20°C in a dark, dry environment, protected from light. Once reconstituted for research use, follow the handling window specified on the technical data sheet.",
};

export const PRODUCTS: Product[] = [
  {
    slug: "bpc-157-10mg",
    name: "BPC-157 (10mg)",
    category: "Peptides",
    shortDescription: "Third-party tested BPC-157 research peptide — ≥99.2% HPLC purity, Certificate of Analysis included. For laboratory research only.",
    description:
      "BPC-157 (Body Protection Compound-157) is a synthetic pentadecapeptide derived from a protective protein found in gastric juice. It is among the most widely studied research peptides in laboratory models of tissue repair, gut-barrier integrity, and angiogenesis signaling. Prime Labs' BPC-157 is synthesised via solid-phase peptide synthesis (SPPS), purified by preparative HPLC to ≥99.2% purity, and identity-confirmed by high-resolution mass spectrometry. A batch-matched Certificate of Analysis (CoA) from an independent, accredited laboratory is included with every order. Supplied strictly for in-vitro and preclinical laboratory research — not for human or veterinary use. Store lyophilised vials at -20°C, protected from light and moisture.",
    price: 79.99,
    compareAtPrice: 99.99,
    purity: "99.2%",
    form: "Lyophilized Powder",
    size: "10mg per vial",
    rating: 4.9,
    reviewCount: 387,
    badges: ["Best Seller", "Third-Party Tested"],
    image: "/products/bpc-157-10mg.webp",
    gallery: ["/products/bpc-157-10mg.webp"],
    specs: PEPTIDE_SPECS("99.2%", "10mg"),
    faqs: [
      {
        question: "What is BPC-157 used for in research?",
        answer:
          "BPC-157 is used in laboratory research to study tissue-repair signalling pathways, gut-barrier function, angiogenesis, and tendon/ligament models. It is supplied strictly for in-vitro and preclinical research — not for human or veterinary use.",
      },
      {
        question: "How is the purity of BPC-157 verified?",
        answer:
          "Every batch of Prime Labs BPC-157 is independently tested by an accredited third-party laboratory using HPLC (High-Performance Liquid Chromatography) and mass spectrometry. The resulting Certificate of Analysis (CoA) confirms ≥99.2% purity and exact molecular identity.",
      },
      {
        question: "What does 'research grade peptide' mean for BPC-157?",
        answer:
          "Research grade means the compound meets stringent purity and identity standards for laboratory use — synthesised via solid-phase peptide synthesis (SPPS), verified by HPLC and mass spectrometry, and accompanied by a CoA. It is not a pharmaceutical-grade drug and is not approved for human use.",
      },
      {
        question: "How should BPC-157 be stored?",
        answer:
          "Store lyophilised BPC-157 vials at -20°C in a dark, dry environment. Protect from light and moisture. Once reconstituted for research, follow the handling window specified on the technical data sheet. Do not expose to repeated freeze-thaw cycles.",
      },
      {
        question: "Is BPC-157 for human consumption?",
        answer:
          "No. BPC-157 from Prime Labs is sold strictly for laboratory and scientific research purposes. It is not a drug, food, supplement, or cosmetic, and is not intended for human or veterinary use, consumption, diagnosis, or treatment.",
      },
    ],
    batchNumber: "PL-BPC-2601",
    popularity: 99,
    isNew: false,
    isBestSeller: true,
  },
  {
    slug: "tb-500-10mg",
    name: "TB-500 (10mg)",
    category: "Peptides",
    shortDescription: "Third-party tested TB-500 research peptide (Thymosin Beta-4 fragment) — ≥99.0% HPLC purity, CoA included. For laboratory research only.",
    description:
      "TB-500 is a synthetic analogue of the active region of Thymosin Beta-4 (Tβ4), a highly conserved 43-amino-acid protein expressed in virtually all nucleated cells. In laboratory research models, TB-500 is studied for its roles in actin regulation, cell migration, angiogenesis, and tissue-repair signalling. Prime Labs' TB-500 is produced via solid-phase peptide synthesis, purified to ≥99.0% by preparative HPLC, and verified by mass spectrometry. An independent, accredited third-party Certificate of Analysis (CoA) is matched to every production batch and included with your order. Supplied strictly for in-vitro and preclinical laboratory research — not for human or veterinary use.",
    price: 100.0,
    purity: "99.0%",
    form: "Lyophilized Powder",
    size: "10mg per vial",
    rating: 4.8,
    reviewCount: 298,
    badges: ["Best Seller", "Third-Party Tested"],
    image: "/products/tb-500-10mg.webp",
    gallery: ["/products/tb-500-10mg.webp"],
    specs: PEPTIDE_SPECS("99.0%", "10mg"),
    faqs: [
      {
        question: "What is TB-500 and what is it used for in research?",
        answer:
          "TB-500 is a synthetic fragment of Thymosin Beta-4, a peptide involved in actin sequestration, cell migration, and angiogenesis. It is used in laboratory research models to study tissue-repair pathways, wound healing, and inflammation. For in-vitro and preclinical research use only — not for human or veterinary use.",
      },
      {
        question: "How pure is Prime Labs' TB-500?",
        answer:
          "Prime Labs TB-500 achieves ≥99.0% purity, verified by an accredited independent laboratory using HPLC and mass spectrometry. A batch-matched Certificate of Analysis is provided with every order.",
      },
      {
        question: "What is the difference between TB-500 and BPC-157?",
        answer:
          "TB-500 is a fragment of Thymosin Beta-4 that primarily targets actin regulation and cell migration pathways, while BPC-157 is a pentadecapeptide studied for gut-barrier and angiogenesis signalling. Researchers often study them in parallel in tissue-repair models, but they have distinct mechanisms and receptor interactions.",
      },
      {
        question: "How should TB-500 be stored for laboratory research?",
        answer:
          "Store lyophilised TB-500 vials at -20°C in a dark, dry environment. Protect from light and avoid repeated freeze-thaw cycles. Once reconstituted for research, use within the timeframe specified on the technical data sheet.",
      },
      {
        question: "Is TB-500 for sale for human use?",
        answer:
          "No. TB-500 from Prime Labs is sold strictly for laboratory and scientific research. It is not a pharmaceutical, dietary supplement, or cosmetic, and is not intended for human or veterinary use or consumption.",
      },
    ],
    batchNumber: "PL-TB5-2601",
    popularity: 96,
    isNew: false,
    isBestSeller: true,
  },
  {
    slug: "reta-10mg",
    name: "Retatrutide (10mg)",
    category: "Peptides",
    shortDescription: "Third-party tested Retatrutide research peptide — triple GIP/GLP-1/glucagon agonist, ≥99.4% HPLC purity, CoA included. For laboratory research only.",
    description:
      "Retatrutide is a novel triple receptor agonist designed to activate GIP (glucose-dependent insulinotropic polypeptide), GLP-1 (glucagon-like peptide-1), and glucagon receptors simultaneously. In preclinical and in-vitro metabolic research models, its combined receptor activity has made it a subject of intense scientific interest for studying energy expenditure, glucose homeostasis, and adipose tissue regulation. Prime Labs' Retatrutide peptide is synthesised via solid-phase peptide synthesis (SPPS) to ≥99.4% purity — verified by HPLC and high-resolution mass spectrometry. An independent, accredited third-party Certificate of Analysis (CoA) is batch-matched and included with every order. Supplied strictly for laboratory research — not for human or veterinary use.",
    price: 169.99,
    purity: "99.4%",
    form: "Lyophilized Powder",
    size: "10mg per vial",
    rating: 4.9,
    reviewCount: 214,
    badges: ["New Batch", "Best Seller", "Third-Party Tested"],
    image: "/products/reta-10mg.webp",
    gallery: ["/products/reta-10mg.webp"],
    specs: PEPTIDE_SPECS("99.4%", "10mg"),
    faqs: [
      {
        question: "What is Retatrutide and what makes it unique among research peptides?",
        answer:
          "Retatrutide is a triple agonist that activates GIP, GLP-1, and glucagon receptors simultaneously — a mechanism that distinguishes it from dual agonists like Tirzepatide (GIP/GLP-1 only). This triple receptor activity makes Retatrutide particularly valuable in laboratory research models studying energy expenditure, fat metabolism, and metabolic regulation.",
      },
      {
        question: "What research applications is Retatrutide used for?",
        answer:
          "Retatrutide is used in in-vitro and preclinical research to study incretin signalling, adipose tissue regulation, glucose homeostasis, and energy expenditure pathways. It is supplied strictly for laboratory research — not for human or veterinary use.",
      },
      {
        question: "What purity level does Prime Labs Retatrutide achieve?",
        answer:
          "Prime Labs Retatrutide achieves ≥99.4% purity, verified by an accredited independent laboratory using HPLC and high-resolution mass spectrometry. A batch-matched CoA documenting these results is included with every order.",
      },
      {
        question: "How does Retatrutide differ from Tirzepatide in research models?",
        answer:
          "Tirzepatide is a dual GIP/GLP-1 agonist, whereas Retatrutide adds glucagon receptor agonism as a third target. In research models, the glucagon receptor component contributes additional effects on energy expenditure and hepatic metabolism beyond what dual agonists produce.",
      },
      {
        question: "Is Retatrutide a peptide for sale for human use?",
        answer:
          "No. Prime Labs Retatrutide is sold strictly for laboratory and scientific research. It is not an approved pharmaceutical, dietary supplement, or cosmetic and is not intended for human or animal use, consumption, or self-administration.",
      },
    ],
    batchNumber: "PL-RET-2601",
    popularity: 97,
    isNew: true,
    isBestSeller: true,
  },
  {
    slug: "triz-10mg",
    name: "Tirzepatide (10mg)",
    category: "Peptides",
    shortDescription: "Third-party tested Tirzepatide research peptide — dual GIP/GLP-1 agonist, ≥99.3% HPLC purity, CoA included. For laboratory research only.",
    description:
      "Tirzepatide is a dual GIP (glucose-dependent insulinotropic polypeptide) and GLP-1 (glucagon-like peptide-1) receptor agonist, originally developed to study incretin biology and metabolic regulation. As one of the fastest-growing research peptide categories, dual-incretin agonists like Tirzepatide are being studied in laboratory models of glucose homeostasis, insulin secretion, adipose tissue regulation, and beta-cell function. Prime Labs' Tirzepatide research peptide is synthesised via solid-phase peptide synthesis (SPPS), purified by preparative HPLC to ≥99.3% purity, and identity-verified by high-resolution mass spectrometry. Each batch is independently tested by an accredited third-party laboratory, and a batch-matched Certificate of Analysis (CoA) is included with every order. Supplied strictly for in-vitro laboratory research — not for human or veterinary use.",
    price: 139.99,
    purity: "99.3%",
    form: "Lyophilized Powder",
    size: "10mg per vial",
    rating: 4.8,
    reviewCount: 176,
    badges: ["New Batch", "Third-Party Tested"],
    image: "/products/triz-10mg.webp",
    gallery: ["/products/triz-10mg.webp"],
    specs: PEPTIDE_SPECS("99.3%", "10mg"),
    faqs: [
      {
        question: "What is Tirzepatide research peptide used for?",
        answer:
          "Tirzepatide is used in laboratory research models to study dual GIP and GLP-1 receptor signalling, glucose-stimulated insulin secretion, beta-cell function, and adipose tissue metabolism. It is supplied for in-vitro and preclinical research only — not for human or veterinary use.",
      },
      {
        question: "How is Prime Labs Tirzepatide purity verified?",
        answer:
          "Every batch achieves ≥99.3% purity, independently confirmed by an accredited third-party laboratory using HPLC and high-resolution mass spectrometry. The resulting Certificate of Analysis is batch-matched and included with every order.",
      },
      {
        question: "What is the difference between Tirzepatide and Retatrutide for research?",
        answer:
          "Tirzepatide is a dual GIP/GLP-1 agonist, while Retatrutide is a triple agonist that additionally targets glucagon receptors. Researchers studying energy expenditure and hepatic metabolism may select Retatrutide for its broader receptor profile, while Tirzepatide is preferred for focused incretin signalling studies.",
      },
      {
        question: "Can I buy Tirzepatide research peptide online from Prime Labs?",
        answer:
          "Yes. Prime Labs supplies Tirzepatide 10mg lyophilised powder for qualified researchers and laboratories. All orders include a third-party Certificate of Analysis confirming ≥99.3% purity. For laboratory research use only — not for human consumption.",
      },
      {
        question: "How should Tirzepatide research peptide be stored?",
        answer:
          "Store lyophilised Tirzepatide vials at -20°C, protected from light and moisture. Avoid repeated freeze-thaw cycles. Once reconstituted for research protocols, consult the technical data sheet for specific handling guidance.",
      },
    ],
    batchNumber: "PL-TRZ-2601",
    popularity: 94,
    isNew: true,
    isBestSeller: false,
  },
  {
    slug: "cjc-1295-no-dac-10mg",
    name: "CJC-1295 No DAC (10mg)",
    category: "Peptides",
    shortDescription: "GHRH analogue for growth hormone secretion research.",
    description:
      "CJC-1295 No DAC is a growth-hormone-releasing hormone (GHRH) analogue used in research models studying pulsatile growth hormone secretion. Each batch is synthesized to research-grade standards and independently verified for purity and identity.",
    price: 110.0,
    purity: "99.1%",
    form: "Lyophilized Powder",
    size: "10mg per vial",
    rating: 4.8,
    reviewCount: 241,
    badges: ["Best Seller", "Third-Party Tested"],
    image: "/products/cjc-1295-no-dac-10mg.webp",
    gallery: ["/products/cjc-1295-no-dac-10mg.webp"],
    specs: PEPTIDE_SPECS("99.1%", "10mg"),
    faqs: [
      STANDARD_FAQ("CJC-1295 No DAC"),
      {
        question: "How does CJC-1295 No DAC differ from CJC-1295 DAC?",
        answer:
          "The 'No DAC' variant lacks the Drug Affinity Complex modification, giving it a shorter half-life in research models compared to CJC-1295 DAC.",
      },
      STORAGE_FAQ,
    ],
    batchNumber: "PL-CJN-2601",
    popularity: 92,
    isNew: false,
    isBestSeller: true,
  },
  {
    slug: "cjc-1295-dac-5mg",
    name: "CJC-1295 DAC (5mg)",
    category: "Peptides",
    shortDescription: "Long-acting GHRH analogue with DAC for sustained GH-axis research.",
    description:
      "CJC-1295 DAC is a long-acting growth-hormone-releasing hormone analogue modified with a Drug Affinity Complex for extended half-life in research models. Synthesized via solid-phase methods and purified using preparative HPLC.",
    price: 84.99,
    purity: "98.9%",
    form: "Lyophilized Powder",
    size: "5mg per vial",
    rating: 4.7,
    reviewCount: 158,
    badges: ["Third-Party Tested"],
    image: "/products/cjc-1295-dac-5mg.webp",
    gallery: ["/products/cjc-1295-dac-5mg.webp"],
    specs: PEPTIDE_SPECS("98.9%", "5mg"),
    faqs: [
      STANDARD_FAQ("CJC-1295 DAC"),
      {
        question: "What research applications use CJC-1295 DAC?",
        answer:
          "CJC-1295 DAC is used in research models studying sustained growth-hormone-axis activation over extended timeframes.",
      },
      STORAGE_FAQ,
    ],
    batchNumber: "PL-CJD-2601",
    popularity: 84,
    isNew: false,
    isBestSeller: false,
  },
  {
    slug: "ipamorelin-10mg",
    name: "Ipamorelin (10mg)",
    category: "Peptides",
    shortDescription: "Selective growth hormone secretagogue for endocrine research.",
    description:
      "Ipamorelin is a selective growth hormone secretagogue used in endocrine research models studying growth hormone release without significantly affecting cortisol or prolactin levels. Every batch is HPLC-verified and accompanied by a full Certificate of Analysis.",
    price: 70.0,
    purity: "99.0%",
    form: "Lyophilized Powder",
    size: "10mg per vial",
    rating: 4.8,
    reviewCount: 263,
    badges: ["Best Seller", "Third-Party Tested"],
    image: "/products/ipamorelin-10mg.webp",
    gallery: ["/products/ipamorelin-10mg.webp"],
    specs: PEPTIDE_SPECS("99.0%", "10mg"),
    faqs: [
      STANDARD_FAQ("Ipamorelin"),
      {
        question: "What makes Ipamorelin selective?",
        answer:
          "In research models, Ipamorelin selectively stimulates growth hormone release via the ghrelin receptor with minimal effect on other hormone axes.",
      },
      STORAGE_FAQ,
    ],
    batchNumber: "PL-IPA-2601",
    popularity: 91,
    isNew: false,
    isBestSeller: true,
  },
  {
    slug: "sermorelin-10mg",
    name: "Sermorelin (10mg)",
    category: "Peptides",
    shortDescription: "GHRH(1-29) analogue for growth-hormone-axis research.",
    description:
      "Sermorelin is a GHRH(1-29) analogue used in research models studying the growth-hormone-releasing hormone axis. Synthesized to research-grade standards, with identity confirmed by mass spectrometry and purity verified by HPLC.",
    price: 119.99,
    purity: "98.8%",
    form: "Lyophilized Powder",
    size: "10mg per vial",
    rating: 4.7,
    reviewCount: 189,
    badges: ["Best Seller", "Third-Party Tested"],
    image: "/products/sermorelin-10mg.webp",
    gallery: ["/products/sermorelin-10mg.webp"],
    specs: PEPTIDE_SPECS("98.8%", "10mg"),
    faqs: [
      STANDARD_FAQ("Sermorelin"),
      {
        question: "What is Sermorelin used for in research?",
        answer:
          "Sermorelin is supplied for research into the regulation of endogenous growth hormone release via the GHRH receptor.",
      },
      STORAGE_FAQ,
    ],
    batchNumber: "PL-SRM-2601",
    popularity: 87,
    isNew: false,
    isBestSeller: true,
  },
  {
    slug: "tesamorelin-10mg",
    name: "Tesamorelin (10mg)",
    category: "Peptides",
    shortDescription: "GHRH analogue for visceral fat and metabolic research.",
    description:
      "Tesamorelin is a growth-hormone-releasing hormone analogue studied in research models investigating visceral adipose tissue regulation and metabolic signaling. Each vial is synthesized via solid-phase synthesis and verified by mass spectrometry.",
    price: 130.0,
    purity: "99.0%",
    form: "Lyophilized Powder",
    size: "10mg per vial",
    rating: 4.7,
    reviewCount: 132,
    badges: ["Third-Party Tested"],
    image: "/products/tesamorelin-10mg.webp",
    gallery: ["/products/tesamorelin-10mg.webp"],
    specs: PEPTIDE_SPECS("99.0%", "10mg"),
    faqs: [
      STANDARD_FAQ("Tesamorelin"),
      {
        question: "What research applications use Tesamorelin?",
        answer:
          "Tesamorelin is used in research models studying visceral fat regulation and the growth-hormone-releasing hormone pathway.",
      },
      STORAGE_FAQ,
    ],
    batchNumber: "PL-TES-2601",
    popularity: 79,
    isNew: false,
    isBestSeller: false,
  },
  {
    slug: "ghk-cu-50mg",
    name: "GHK-Cu (50mg)",
    category: "Peptides",
    shortDescription: "Copper peptide complex for dermal regeneration research.",
    description:
      "GHK-Cu is a high-purity copper peptide complex used widely in dermal regeneration and wound-healing research models. Synthesized to pharmaceutical-grade standards and verified by ICP-MS for trace metal accuracy.",
    price: 80.0,
    purity: "99.5%",
    form: "Lyophilized Powder",
    size: "50mg per vial",
    rating: 4.8,
    reviewCount: 204,
    badges: ["Third-Party Tested"],
    image: "/products/ghk-cu-50mg.webp",
    gallery: ["/products/ghk-cu-50mg.webp"],
    specs: [
      { label: "Purity", value: "≥99.5% (ICP-MS verified)" },
      { label: "Molecular Form", value: "Lyophilized powder" },
      { label: "Storage", value: "-20°C, desiccated" },
      { label: "Vial Size", value: "50mg" },
      { label: "Reconstitution", value: "Bacteriostatic water (research use)" },
      { label: "CoA", value: "Included with every batch" },
    ],
    faqs: [
      STANDARD_FAQ("GHK-Cu"),
      {
        question: "What is GHK-Cu used for in research?",
        answer:
          "GHK-Cu is a naturally occurring copper-binding peptide frequently used in dermatological and wound-repair research models.",
      },
      {
        question: "Is the copper content verified?",
        answer:
          "Yes, each batch is verified via ICP-MS to confirm accurate copper-peptide complex ratios.",
      },
    ],
    batchNumber: "PL-GHK-2601",
    popularity: 85,
    isNew: false,
    isBestSeller: false,
  },
  {
    slug: "kpv-10mg",
    name: "KPV (10mg)",
    category: "Peptides",
    shortDescription: "Tripeptide derived from alpha-MSH for anti-inflammatory research.",
    description:
      "KPV is a tripeptide fragment derived from alpha-melanocyte-stimulating hormone, used in research models studying anti-inflammatory and gut-barrier signaling pathways. Synthesized via solid-phase synthesis and purified by HPLC.",
    price: 89.99,
    purity: "99.0%",
    form: "Lyophilized Powder",
    size: "10mg per vial",
    rating: 4.7,
    reviewCount: 88,
    badges: ["New Batch", "Third-Party Tested"],
    image: "/products/kpv-10mg.webp",
    gallery: ["/products/kpv-10mg.webp"],
    specs: PEPTIDE_SPECS("99.0%", "10mg"),
    faqs: [
      STANDARD_FAQ("KPV"),
      {
        question: "What is KPV used for in research?",
        answer:
          "KPV is studied for its anti-inflammatory activity in cellular and gut-barrier research models, independent of the melanocortin receptor pathway.",
      },
      STORAGE_FAQ,
    ],
    batchNumber: "PL-KPV-2601",
    popularity: 71,
    isNew: true,
    isBestSeller: false,
  },
  {
    slug: "slu-pp-322-5mg",
    name: "SLU-PP-322 (5mg)",
    category: "Peptides",
    shortDescription: "Synthetic ERR agonist for exercise-mimetic metabolic research.",
    description:
      "SLU-PP-322 is a synthetic estrogen-related receptor (ERR) agonist studied in research models as an exercise-mimetic compound for metabolic and mitochondrial biogenesis pathways. Each batch is independently verified for purity and identity.",
    price: 110.0,
    purity: "98.7%",
    form: "Lyophilized Powder",
    size: "5mg per vial",
    rating: 4.6,
    reviewCount: 54,
    badges: ["New Batch", "Third-Party Tested"],
    image: "/products/slu-pp-322-5mg.webp",
    gallery: ["/products/slu-pp-322-5mg.webp"],
    specs: PEPTIDE_SPECS("98.7%", "5mg"),
    faqs: [
      STANDARD_FAQ("SLU-PP-322"),
      {
        question: "What pathways does SLU-PP-322 target in research?",
        answer:
          "SLU-PP-322 is studied for its activity on ERRα/β/γ receptors in models of mitochondrial biogenesis and metabolic regulation.",
      },
      STORAGE_FAQ,
    ],
    batchNumber: "PL-SLU-2601",
    popularity: 66,
    isNew: true,
    isBestSeller: false,
  },
  {
    slug: "selank-10mg",
    name: "Selank (10mg)",
    category: "Peptides",
    shortDescription: "Synthetic tuftsin analogue for anxiolytic research.",
    description:
      "Selank is a synthetic peptide analogue of tuftsin used in research models studying anxiolytic activity and neurogenesis. Synthesized to research-grade standards and verified by HPLC and mass spectrometry.",
    price: 60.0,
    purity: "99.0%",
    form: "Lyophilized Powder",
    size: "10mg per vial",
    rating: 4.6,
    reviewCount: 121,
    badges: ["Third-Party Tested"],
    image: "/products/selank-10mg.webp",
    gallery: ["/products/selank-10mg.webp"],
    specs: PEPTIDE_SPECS("99.0%", "10mg"),
    faqs: [
      STANDARD_FAQ("Selank"),
      {
        question: "What is Selank used for in research?",
        answer:
          "Selank is studied in models investigating anxiolytic activity, neurogenesis, and immune-modulating peptide pathways.",
      },
      STORAGE_FAQ,
    ],
    batchNumber: "PL-SEL-2601",
    popularity: 75,
    isNew: true,
    isBestSeller: false,
  },
  {
    slug: "5-amino-1mq-5mg",
    name: "5-Amino-1MQ (5mg)",
    category: "Peptides",
    shortDescription: "NNMT inhibitor for metabolic and adipose-tissue research.",
    description:
      "5-Amino-1MQ is a small-molecule NNMT (nicotinamide N-methyltransferase) inhibitor studied in research models of adipose tissue metabolism and cellular NAD+ regulation. Each batch is independently verified for purity.",
    price: 60.0,
    purity: "98.9%",
    form: "Lyophilized Powder",
    size: "5mg per vial",
    rating: 4.6,
    reviewCount: 67,
    badges: ["Third-Party Tested"],
    image: "/products/5-amino-1mq-5mg.webp",
    gallery: ["/products/5-amino-1mq-5mg.webp"],
    specs: PEPTIDE_SPECS("98.9%", "5mg"),
    faqs: [
      STANDARD_FAQ("5-Amino-1MQ"),
      {
        question: "What is 5-Amino-1MQ used for in research?",
        answer:
          "5-Amino-1MQ is studied for its NNMT-inhibiting activity in research models investigating adipocyte metabolism and cellular NAD+ levels.",
      },
      STORAGE_FAQ,
    ],
    batchNumber: "PL-AMQ-2601",
    popularity: 63,
    isNew: true,
    isBestSeller: false,
  },
  {
    slug: "aod9604-10mg",
    name: "AOD9604 (10mg)",
    category: "Peptides",
    shortDescription: "Modified hGH fragment for lipid metabolism research.",
    description:
      "AOD9604 is a modified fragment of human growth hormone studied in research models investigating lipid metabolism and fat-cell signaling, without the growth-promoting effects of full-length growth hormone. Synthesized via solid-phase synthesis and HPLC purified.",
    price: 70.0,
    purity: "99.0%",
    form: "Lyophilized Powder",
    size: "10mg per vial",
    rating: 4.6,
    reviewCount: 102,
    badges: ["Third-Party Tested"],
    image: "/products/aod9604-10mg.webp",
    gallery: ["/products/aod9604-10mg.webp"],
    specs: PEPTIDE_SPECS("99.0%", "10mg"),
    faqs: [
      STANDARD_FAQ("AOD9604"),
      {
        question: "What is AOD9604 used for in research?",
        answer:
          "AOD9604 is studied in research models investigating lipolysis and lipid metabolism pathways linked to the C-terminal fragment of growth hormone.",
      },
      STORAGE_FAQ,
    ],
    batchNumber: "PL-AOD-2601",
    popularity: 78,
    isNew: true,
    isBestSeller: false,
  },
  {
    slug: "pt-141-10mg",
    name: "PT-141 (10mg)",
    category: "Peptides",
    shortDescription: "Melanocortin receptor agonist for receptor-pathway research.",
    description:
      "PT-141 (Bremelanotide) is a melanocortin receptor agonist used in research models studying melanocortin receptor signaling pathways. Each vial is synthesized to research-grade standards and verified by independent laboratory testing.",
    price: 79.99,
    purity: "99.1%",
    form: "Lyophilized Powder",
    size: "10mg per vial",
    rating: 4.7,
    reviewCount: 145,
    badges: ["Third-Party Tested"],
    image: "/products/pt-141-10mg.webp",
    gallery: ["/products/pt-141-10mg.webp"],
    specs: PEPTIDE_SPECS("99.1%", "10mg"),
    faqs: [
      STANDARD_FAQ("PT-141"),
      {
        question: "What is PT-141 used for in research?",
        answer:
          "PT-141 is studied in research models investigating melanocortin receptor (MC3R/MC4R) activation pathways.",
      },
      STORAGE_FAQ,
    ],
    batchNumber: "PL-PT1-2601",
    popularity: 80,
    isNew: true,
    isBestSeller: false,
  },
  {
    slug: "nad-500mg",
    name: "NAD+ (500mg)",
    category: "Peptides",
    shortDescription: "Coenzyme for cellular energy metabolism and aging research.",
    description:
      "NAD+ (nicotinamide adenine dinucleotide) is a coenzyme central to cellular energy metabolism, used in research models studying mitochondrial function and cellular aging pathways. Formulated to research-grade purity and independently verified.",
    price: 99.99,
    purity: "99.0%",
    form: "Lyophilized Powder",
    size: "500mg per vial",
    rating: 4.7,
    reviewCount: 93,
    badges: ["Third-Party Tested"],
    image: "/products/nad-500mg.webp",
    gallery: ["/products/nad-500mg.webp"],
    specs: PEPTIDE_SPECS("99.0%", "500mg"),
    faqs: [
      STANDARD_FAQ("NAD+"),
      {
        question: "What research applications use NAD+?",
        answer:
          "NAD+ is widely used in research models studying mitochondrial function, cellular energy metabolism, and aging pathways.",
      },
      STORAGE_FAQ,
    ],
    batchNumber: "PL-NAD-2601",
    popularity: 82,
    isNew: true,
    isBestSeller: false,
  },
  {
    slug: "semax-10mg",
    name: "SEMAX (10mg)",
    category: "Peptides",
    shortDescription: "Synthetic ACTH(4-10) analogue for neuroprotection research.",
    description:
      "SEMAX is a synthetic analogue of ACTH(4-10) studied in research models investigating neuroprotection and cognitive pathway signaling. Synthesized via solid-phase methods and purified using preparative HPLC.",
    price: 60.0,
    purity: "99.0%",
    form: "Lyophilized Powder",
    size: "10mg per vial",
    rating: 4.6,
    reviewCount: 79,
    badges: ["Third-Party Tested"],
    image: "/products/semax-10mg.webp",
    gallery: ["/products/semax-10mg.webp"],
    specs: PEPTIDE_SPECS("99.0%", "10mg"),
    faqs: [
      STANDARD_FAQ("SEMAX"),
      {
        question: "What is SEMAX used for in research?",
        answer:
          "SEMAX is studied in research models investigating neuroprotective signaling and BDNF expression pathways.",
      },
      STORAGE_FAQ,
    ],
    batchNumber: "PL-SMX-2601",
    popularity: 69,
    isNew: false,
    isBestSeller: false,
  },
  {
    slug: "mots-c-10mg",
    name: "MOTS-c (10mg)",
    category: "Peptides",
    shortDescription: "Mitochondrial-derived peptide for metabolic homeostasis research.",
    description:
      "MOTS-c is a mitochondrial-derived peptide studied in research models investigating metabolic homeostasis and exercise-mimetic signaling pathways. Each batch is HPLC-verified and accompanied by a full Certificate of Analysis.",
    price: 75.0,
    purity: "98.8%",
    form: "Lyophilized Powder",
    size: "10mg per vial",
    rating: 4.6,
    reviewCount: 71,
    badges: ["Third-Party Tested"],
    image: "/products/mots-c-10mg.webp",
    gallery: ["/products/mots-c-10mg.webp"],
    specs: PEPTIDE_SPECS("98.8%", "10mg"),
    faqs: [
      STANDARD_FAQ("MOTS-c"),
      {
        question: "What is MOTS-c used for in research?",
        answer:
          "MOTS-c is studied in research models investigating mitochondrial-nuclear communication and metabolic regulation pathways.",
      },
      STORAGE_FAQ,
    ],
    batchNumber: "PL-MOT-2601",
    popularity: 64,
    isNew: false,
    isBestSeller: false,
  },
  {
    slug: "dsip-5mg",
    name: "DSIP (5mg)",
    category: "Peptides",
    shortDescription: "Delta sleep-inducing peptide for sleep-cycle research.",
    description:
      "DSIP (Delta Sleep-Inducing Peptide) is a neuropeptide studied in research models investigating sleep-cycle regulation and stress-response pathways. Synthesized to research-grade standards and verified by independent laboratory testing.",
    price: 79.99,
    purity: "98.9%",
    form: "Lyophilized Powder",
    size: "5mg per vial",
    rating: 4.5,
    reviewCount: 58,
    badges: ["Third-Party Tested"],
    image: "/products/dsip-5mg.webp",
    gallery: ["/products/dsip-5mg.webp"],
    specs: PEPTIDE_SPECS("98.9%", "5mg"),
    faqs: [
      STANDARD_FAQ("DSIP"),
      {
        question: "What is DSIP used for in research?",
        answer:
          "DSIP is studied in research models investigating sleep-cycle regulation, stress-hormone modulation, and circadian signaling.",
      },
      STORAGE_FAQ,
    ],
    batchNumber: "PL-DSP-2601",
    popularity: 60,
    isNew: false,
    isBestSeller: false,
  },
  {
    slug: "epitalon-10mg",
    name: "Epitalon (10mg)",
    category: "Peptides",
    shortDescription: "Synthetic tetrapeptide for telomerase and cellular-aging research.",
    description:
      "Epitalon is a synthetic tetrapeptide studied in research models investigating telomerase activity and cellular aging pathways. Each vial is synthesized via solid-phase synthesis and verified by mass spectrometry.",
    price: 64.99,
    purity: "99.0%",
    form: "Lyophilized Powder",
    size: "10mg per vial",
    rating: 4.6,
    reviewCount: 84,
    badges: ["Third-Party Tested"],
    image: "/products/epitalon-10mg.webp",
    gallery: ["/products/epitalon-10mg.webp"],
    specs: PEPTIDE_SPECS("99.0%", "10mg"),
    faqs: [
      STANDARD_FAQ("Epitalon"),
      {
        question: "What is Epitalon used for in research?",
        answer:
          "Epitalon is studied in research models investigating telomerase activity, pineal gland function, and cellular senescence pathways.",
      },
      STORAGE_FAQ,
    ],
    batchNumber: "PL-EPI-2601",
    popularity: 68,
    isNew: false,
    isBestSeller: false,
  },
  {
    slug: "melanotan-2-10mg",
    name: "Melanotan II (10mg)",
    category: "Peptides",
    shortDescription: "Melanocortin agonist for pigmentation pathway research.",
    description:
      "Melanotan II is a melanocortin receptor agonist studied in research models investigating pigmentation pathways and melanocortin receptor signaling. Synthesized to research-grade standards and independently verified for purity and identity.",
    price: 59.99,
    purity: "99.0%",
    form: "Lyophilized Powder",
    size: "10mg per vial",
    rating: 4.5,
    reviewCount: 112,
    badges: ["Third-Party Tested"],
    image: "/products/melanotan-2-10mg.webp",
    gallery: ["/products/melanotan-2-10mg.webp"],
    specs: PEPTIDE_SPECS("99.0%", "10mg"),
    faqs: [
      STANDARD_FAQ("Melanotan II"),
      {
        question: "What is Melanotan II used for in research?",
        answer:
          "Melanotan II is studied in research models investigating melanocortin receptor activation and pigmentation pathway signaling.",
      },
      STORAGE_FAQ,
    ],
    batchNumber: "PL-MT2-2601",
    popularity: 73,
    isNew: false,
    isBestSeller: false,
  },
  {
    slug: "hcg-5000iu",
    name: "HCG (5000iu)",
    category: "Peptides",
    shortDescription: "Human chorionic gonadotropin for endocrine research.",
    description:
      "HCG (Human Chorionic Gonadotropin) is a glycoprotein hormone studied in research models investigating endocrine signaling and reproductive-axis pathways. Each batch is independently verified for purity and identity.",
    price: 90.0,
    purity: "99.0%",
    form: "Lyophilized Powder",
    size: "5000iu per vial",
    rating: 4.6,
    reviewCount: 64,
    badges: ["Third-Party Tested"],
    image: "/products/hcg-5000iu.webp",
    gallery: ["/products/hcg-5000iu.webp"],
    specs: PEPTIDE_SPECS("99.0%", "5000iu"),
    faqs: [
      STANDARD_FAQ("HCG"),
      {
        question: "What is HCG used for in research?",
        answer:
          "HCG is studied in research models investigating the hypothalamic-pituitary-gonadal axis and endocrine signaling pathways.",
      },
      STORAGE_FAQ,
    ],
    batchNumber: "PL-HCG-2601",
    popularity: 61,
    isNew: false,
    isBestSeller: false,
  },
  {
    slug: "bacteriostatic-water-10ml",
    name: "Bacteriostatic Water (10mL)",
    category: "Bacteriostatic Water",
    shortDescription: "USP-grade bacteriostatic water for peptide reconstitution.",
    description:
      "Bacteriostatic Water is sterile, USP-grade water containing 0.9% benzyl alcohol, used for reconstituting lyophilized research compounds. Each vial is sealed under aseptic conditions and batch tested for sterility.",
    price: 19.99,
    purity: "USP Grade",
    form: "Sterile Solution",
    size: "10mL vial",
    rating: 4.8,
    reviewCount: 342,
    badges: ["Lab Essential", "Third-Party Tested"],
    image: "/products/bacteriostatic-water-10ml.webp",
    gallery: ["/products/bacteriostatic-water-10ml.webp"],
    specs: [
      { label: "Grade", value: "USP" },
      { label: "Volume", value: "10mL" },
      { label: "Preservative", value: "0.9% Benzyl Alcohol" },
      { label: "Sterility", value: "Aseptically filled & tested" },
      { label: "Storage", value: "Room temperature" },
    ],
    faqs: [
      {
        question: "What is bacteriostatic water used for?",
        answer:
          "Bacteriostatic water is used in laboratory settings to reconstitute lyophilized peptides and compounds prior to research use.",
      },
      {
        question: "How long does an opened vial remain sterile?",
        answer:
          "Once opened, follow your laboratory's standard protocols for multi-use sterile vials. Refer to the product data sheet for handling guidance.",
      },
    ],
    batchNumber: "PL-BAC-2601",
    popularity: 88,
    isNew: false,
    isBestSeller: false,
  },
];

export const REVIEWS: Review[] = [
  {
    id: "r1",
    productSlug: "bpc-157-10mg",
    author: "Dr. M. Holloway",
    rating: 5,
    date: "2026-04-12",
    title: "Consistent purity across batches",
    body: "We've ordered six batches over the past year and the CoA results have been remarkably consistent. Mass spec results align with the published data sheet every time.",
    verified: true,
  },
  {
    id: "r2",
    productSlug: "tb-500-10mg",
    author: "J. Tran",
    rating: 5,
    date: "2026-03-02",
    title: "Fast dispatch, well packaged",
    body: "Cold-chain packaging was excellent and arrived within two business days. Documentation included without having to ask.",
    verified: true,
  },
  {
    id: "r3",
    productSlug: "reta-10mg",
    author: "S. Okafor",
    rating: 5,
    date: "2026-05-18",
    title: "Exactly as specified on the CoA",
    body: "Ran our own HPLC verification against the supplied CoA and the results matched within margin of error. Will reorder.",
    verified: true,
  },
  {
    id: "r4",
    productSlug: "ghk-cu-50mg",
    author: "Dr. A. Petrov",
    rating: 5,
    date: "2026-02-22",
    title: "Reliable supplier for our lab",
    body: "We've standardized on Prime Labs for our copper-peptide research. Batch traceability and documentation make compliance straightforward.",
    verified: true,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Dr. Helena Marsh",
    role: "Independent Research Lab, AU",
    rating: 5,
    quote:
      "Prime Labs' documentation standard is the best we've worked with. Every CoA is batch-matched and the turnaround on dispatch is consistently under 48 hours.",
    verified: true,
  },
  {
    id: "t2",
    name: "Daniel Cho",
    role: "University Research Group",
    rating: 5,
    quote:
      "We switched our entire peptide procurement to Prime Labs after an internal audit compared their CoAs against three other suppliers — purity was the most consistent.",
    verified: true,
  },
  {
    id: "t3",
    name: "Priya Nair",
    role: "Biotech Startup, Founder",
    rating: 5,
    quote:
      "The lab report database is genuinely useful — we can pull historical batch data for our own internal QA records in seconds.",
    verified: true,
  },
  {
    id: "t4",
    name: "Marcus Lindqvist",
    role: "Contract Research Organization",
    rating: 4,
    quote:
      "Excellent product range and the secure checkout with batch tracking gives our procurement team confidence on every order.",
    verified: true,
  },
];

export const ARTICLES: Article[] = [
  {
    slug: "understanding-hplc-verification",
    title: "Understanding HPLC Verification: How We Confirm Purity",
    excerpt:
      "A breakdown of how high-performance liquid chromatography is used to verify the purity and identity of every research compound batch.",
    category: "Lab Methods",
    readTime: "6 min read",
    date: "2026-05-02",
    image: "article-hplc",
    content: [
      "High-performance liquid chromatography (HPLC) is the backbone of our purity verification process. Every production batch is sampled and analyzed using reverse-phase HPLC to separate the target compound from synthesis byproducts, residual solvents, and degradation products.",
      "The resulting chromatogram shows a series of peaks, each corresponding to a different compound in the sample. The area under the primary peak — relative to the total area of all peaks — gives us the purity percentage published on each Certificate of Analysis.",
      "In addition to HPLC, batches undergo mass spectrometry to confirm molecular identity. This ensures that the compound detected isn't just 'pure' in a chromatographic sense, but is actually the correct molecule with the expected molecular weight.",
      "Together, these two methods give researchers confidence that what's on the label matches what's in the vial — both in terms of identity and purity. Every CoA includes the chromatogram trace, purity percentage, and mass spec confirmation for full transparency.",
      "If you'd like to review the raw data for a specific batch, search the batch number on our Lab Reports page to access the full Certificate of Analysis.",
    ],
  },
  {
    slug: "cold-chain-shipping-explained",
    title: "Cold-Chain Shipping: Why Temperature Control Matters",
    excerpt:
      "Lyophilized peptides are sensitive to temperature fluctuations. Here's how our logistics network keeps every shipment within range.",
    category: "Logistics",
    readTime: "4 min read",
    date: "2026-04-18",
    image: "article-cold-chain",
    content: [
      "Lyophilized (freeze-dried) compounds are generally stable at room temperature for short periods, but extended exposure to heat can accelerate degradation and reduce the effective shelf life of a batch.",
      "To minimize this risk, every temperature-sensitive order is packed with insulated lining and, where required, gel ice packs sized for the expected transit time. Packaging is tested seasonally to ensure it performs in both summer and winter conditions.",
      "Orders are dispatched same-day for purchases placed before 2pm on business days, reducing total transit time and the cumulative thermal exposure of the product.",
      "On arrival, we recommend immediately transferring lyophilized vials to a -20°C freezer, protected from light, until they're needed for reconstitution. Reconstituted solutions should be used within the timeframe specified on the product's technical data sheet.",
      "If a shipment arrives visibly compromised — for example, with damaged insulation or a broken vial — contact our support team immediately so we can arrange a replacement.",
    ],
  },
  {
    slug: "reading-a-certificate-of-analysis",
    title: "How to Read a Certificate of Analysis (CoA)",
    excerpt:
      "A practical guide to interpreting CoA documents — from purity percentages to mass spectrometry charts and batch identifiers.",
    category: "Research Guides",
    readTime: "8 min read",
    date: "2026-03-29",
    image: "article-coa",
    content: [
      "A Certificate of Analysis (CoA) is a document issued by a testing laboratory that summarizes the results of quality control tests performed on a specific batch of product.",
      "At the top of every CoA, you'll find the batch number, test date, and the name of the laboratory that performed the analysis. This information allows you to trace a specific vial back to the exact testing event.",
      "The 'Test Results' table lists each parameter that was measured — typically identity, purity, residual solvents, heavy metals, and microbial contamination — alongside the specification (the acceptable range) and the actual result.",
      "A 'Pass' status means every parameter met its specification. 'Pass with Notes' indicates the batch met its primary specifications but one or more secondary parameters fell slightly outside the typical range — these are flagged for transparency even when they don't affect the core purity claim.",
      "When comparing CoAs across suppliers, look for batch-specific reports (not generic 'representative' reports), an accredited and named testing laboratory, and both purity and identity confirmation — ideally via two independent methods such as HPLC and mass spectrometry.",
    ],
  },
  {
    slug: "peptide-storage-best-practices",
    title: "Peptide Storage Best Practices for Research Labs",
    excerpt:
      "Proper storage extends compound stability and ensures research validity. We outline temperature, light, and reconstitution guidelines.",
    category: "Research Guides",
    readTime: "5 min read",
    date: "2026-03-10",
    image: "article-storage",
    content: [
      "Most lyophilized research peptides remain stable for extended periods when stored correctly: at -20°C, in a sealed, light-protected container, away from humidity.",
      "Repeated freeze-thaw cycles can degrade peptide structure over time. Where possible, aliquot reconstituted solutions into single-use volumes before freezing, rather than refreezing a partially-used vial.",
      "Light exposure — particularly UV — can degrade certain peptide bonds. Always store vials in their original packaging or an opaque container, and minimize the time vials spend at room temperature during handling.",
      "Once reconstituted with bacteriostatic water, most peptide solutions remain stable under refrigeration (2-8°C) for a limited window, typically outlined in the product's technical data sheet. Always label reconstituted vials with the date of reconstitution.",
      "Following these practices helps ensure that the compound you're working with at the end of your study matches the specifications on the original Certificate of Analysis.",
    ],
  },
];

export const LAB_REPORTS: LabReport[] = PRODUCTS.flatMap((p, i) => {
  const base: LabReport = {
    batchNumber: p.batchNumber,
    productName: p.name,
    productSlug: p.slug,
    testDate: ["2026-04-28", "2026-03-15", "2026-02-09", "2026-01-22"][i % 4],
    lab: ["Austral Analytics Lab", "Pacific Bio-Verification", "NorthGate Laboratories"][i % 3],
    purity: p.purity,
    status: i % 5 === 0 ? "Pass with Notes" : "Pass",
    fileSize: `${(1.2 + (i % 4) * 0.3).toFixed(1)} MB`,
  };
  const previous: LabReport = {
    ...base,
    batchNumber: base.batchNumber.replace(/\d{2}$/, String(Number(base.batchNumber.slice(-2)) - 1).padStart(2, "0")),
    testDate: "2025-11-04",
  };
  return [base, previous];
});

export const TRUST_BAR = [
  {
    title: "Third-Party Tested",
    description: "Independently verified by accredited laboratories",
  },
  {
    title: "Secure Payments",
    description: "256-bit SSL encryption on every transaction",
  },
  {
    title: "Fast Dispatch",
    description: "Same-day dispatch on orders before 2pm",
  },
  {
    title: "Quality Assurance",
    description: "Batch-tested for purity and identity",
  },
  {
    title: "4.8/5 Customer Rating",
    description: "Based on 2,400+ verified reviews",
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "Research-Grade Purity",
    description:
      "Every compound is synthesized to ≥98% purity and verified through independent HPLC and mass spectrometry analysis before release.",
  },
  {
    title: "Full Batch Transparency",
    description:
      "Search any batch number in our Lab Reports database to view the matching Certificate of Analysis, instantly.",
  },
  {
    title: "Cold-Chain Logistics",
    description:
      "Temperature-sensitive compounds are packed with insulated cold-chain materials and dispatched same-day.",
  },
  {
    title: "Dedicated Research Support",
    description:
      "Our technical support team includes laboratory scientists who can answer formulation and handling questions.",
  },
];

export const LAB_PROCESS_STEPS = [
  {
    step: "01",
    title: "Raw Material Sourcing",
    description:
      "Precursors are sourced exclusively from GMP-certified manufacturing partners with full chain-of-custody documentation.",
  },
  {
    step: "02",
    title: "Synthesis & Purification",
    description:
      "Compounds are synthesized via solid-phase methods and purified using preparative HPLC to remove synthesis byproducts.",
  },
  {
    step: "03",
    title: "Independent Lab Testing",
    description:
      "A randomized sample from every batch is sent to an accredited third-party laboratory for purity and identity verification.",
  },
  {
    step: "04",
    title: "Certificate of Analysis",
    description:
      "Results are published as a batch-matched Certificate of Analysis, searchable from our Lab Reports database.",
  },
  {
    step: "05",
    title: "Cold-Chain Dispatch",
    description:
      "Verified batches are packed under controlled conditions and dispatched with tracked, insulated shipping.",
  },
];
