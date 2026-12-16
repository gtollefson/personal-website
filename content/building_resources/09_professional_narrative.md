# Professional narrative: George A. Tollefson

*A positioning guide for anyone writing about me (website, bios, cover letters). It is not a CV: facts and dates live in `02_Tollefson_CV_Dec2026.md`. This file covers how to tell the story.*

---

## 1. Who I'm talking to

| Priority | Audience | What they need to see first |
|---|---|---|
| **1 (default)** | Human genetics and computational genetics teams in biotech/pharma (e.g. Takeda Human Genetics) | Human genetic data experience, R/Python, reproducible workflows, clear communication of quantitative findings |
| 2 | Bioinformatics, pipeline, and genomic data science roles | Tools I've built and shipped, scale, Snakemake/containers/HPC |
| 3 | Pathogen genomics, surveillance, and global health roles | Kenya, kelch13, MIPTools, continent-scale surveillance |

**Default order on the site is human genetics first.** My goal is a first PhD-level role in biotech or pharma in Spring 2028, and human genetics is where my most direct experience with patient-derived data sits. For pipeline or surveillance roles, flip the order through the YAML config: MIPTools and Kenya first.

---

## 2. The one-line hook

**Primary:**
> I build sequencing assays and the pipelines behind them, and turn thousands of samples into answers people can act on.

**Alternates:**
- *Human genetics framing:* "I turn genomic data into decisions, from exome studies of pregnancy complications to continent-scale drug-resistance surveillance."
- *Tools framing:* "I build genomics tools other scientists actually run, from variant visualization to end-to-end targeted-sequencing workflows."

---

## 3. What a recruiter should remember after 60 seconds

1. **He has worked with human genetic data for years, not weeks.** That means five years (2017–2022) of exome sequencing, variant calling, and network analysis of disease genetics (severe preeclampsia, preterm birth), plus patient enrollment in a clinical study.
2. **He ships tools that other people use.** VIVA (first author), INDELfindR (adopted by a hospital cancer bioinformatics lab), and MIPTools (co-developer, first author). These are reproducible workflows built with Python, R, Snakemake, containers, and HPC.
3. **He works from bench to decision.** He designs the assay, writes the pipeline, does the statistics, and presents the result in the form decision-makers use (e.g. resistance prevalence by region and policy era).

---

## 4. The arc (how the pieces fit)

> I started in human genetics, building variant-analysis tools and pipelines for hospital-based studies of preeclampsia, preterm birth, and cancer. My PhD took those same skills to a harder scale problem: genomic surveillance of drug-resistant malaria across Africa, where I co-developed MIPTools and led a 23-year study showing how Kenya's parasite population tracked national treatment policy. Now I want to bring that scale, rigor, and tool-building back to human genetics and drug discovery.

Points to keep in this arc:
- Malaria is **not a detour**. It is where I learned to build reproducible workflows at population scale and to turn genetic evidence into recommendations. That is the same job Takeda describes: genetic evidence → decision.
- "Pathogen" and "human" are two settings for one skill set: variant calling, haplotypes, prevalence/frequency inference, and documented pipelines.

---

## 5. How to talk about gaps without sounding defensive

**Rule:** name what I've done that's adjacent, then what I'm ready to learn. Never claim the method, and never apologize for not having it.

| Gap | Don't say | Do say |
|---|---|---|
| No direct GWAS, fine-mapping, QTL, or colocalization | "Although I lack GWAS experience…" | "My human genetics work has centered on sequencing-based variant discovery and network analysis. I'm eager to apply that foundation to post-GWAS methods like fine-mapping and colocalization." |
| No industry experience | "I've only worked in academia." | "I've built tools that were adopted by clinical labs and run by collaborators across countries, so I'm used to writing software other teams depend on." |
| Recent focus is malaria, not human disease | "I moved away from human genetics." | "My PhD scaled up the same variant-analysis and pipeline skills I built in human genetics." |
| AI-assisted workflows | Any claim I can't back with an example | Leave it out until I give a concrete example. |

On the website, gaps are **never mentioned directly**. The site shows strengths; gap framing belongs in cover letters and interviews.

---

## 6. Voice and phrasing

**Sounds like me:** plain, specific, and confident. Lead with what I built and what it enabled, using numbers from the CV.
- "I built…", "I designed…", "I led…", "…adopted by…", "…used by collaborators in…"
- "Turn thousands of samples into answers"
- "From bench to pipeline to decision"
- "Tools other scientists run"

**Don't use:** "pioneering," "revolutionary," "cutting-edge," "passionate about," "define the future of human health," "leveraging synergies," or "a decade of experience" (say what the years contained instead).

**Style notes:**
- Use first person on the website. Use third person only in formal bios.
- Prefer short sentences, and one idea per sentence.
- Italicize species and gene names: *P. falciparum*, *kelch13*.
- Show ongoing PhD work as "developing" or "building", not as finished results.

---

## 7. Proof points (approved; all on the CV)

- 12 peer-reviewed publications; first author on VIVA (*Sci Rep* 2019) and Kenya (*AJTMH* 2026); co-first author on HO-1 (*Antioxidants* 2022).
- Kenya: 625 infections, 23 years (1998–2021), 815-probe MIP panel, 14 drug-resistance genes, three policy eras.
- 6,000-sample Uganda transmission and complexity-of-infection modeling (ongoing).
- 150+ patients enrolled in the severe preeclampsia genetics study.
- INDELfindR adopted by the RIH Cancer Bioinformatics Laboratory; the ITS/16S pipeline adopted by the RIH Microbiology Identification Laboratory.
- MIPTools: co-developer and first author (manuscript in preparation).
- Arnold Biological Pre-doctoral Fellowship (Brown, 2023).
- Founded and lead the Pathobiology bioinformatics club, where I teach multi-omics analysis workshops.

**Not yet approved:** MIPTools benchmark numbers, and any description of my specific role on co-authored papers that I haven't confirmed.

---

## 8. 30-second version (for interviews or "Tell me about yourself")

> I'm a Pathobiology PhD candidate at Brown, finishing in Spring 2028. Before my PhD I spent five years in human genetics at Rhode Island's hospitals, building variant-analysis tools like VIVA and running exome and network analyses of preeclampsia and preterm birth. In my PhD I've scaled that up: I co-developed MIPTools, a reproducible workflow for targeted sequencing, and led a 23-year surveillance study showing how drug-resistance mutations in Kenya tracked national treatment policy. I'm looking to bring that combination of human genetics, tool-building, and turning evidence into decisions to drug discovery.
