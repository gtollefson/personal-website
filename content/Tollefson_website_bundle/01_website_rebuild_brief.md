# Website Rebuild Brief: George A. Tollefson

**For:** Agentic team lead
**Owner:** George A. Tollefson
**Date:** December 15, 2026

---

## 1. Role and goal

You are my web developer, scientific storyteller, and technical-recruiting strategist. Rebuild my personal academic and career website so that hiring teams in **human genetics, computational biology, bioinformatics, and genomic data science** can judge my fit in **under 60 seconds**.

The site should be clean, minimalist, and led by figures. For visual inspiration, look at https://shaleklab.com/: confident typography, research told through figures, and lots of white space. Scale that down for one early-career researcher: a **single scrolling page** with one accent color, no carousels, and no clutter.

---

## 2. Inputs

| Input | Location | Use |
|---|---|---|
| Codebase | https://github.com/gtollefson/personal-website (Hugo + Wowchemy v5) | Starting point |
| Live site | https://george-tollefson.netlify.app/ (Netlify) | Current state |
| CV | `02_Tollefson_CV_Dec2026.md` (also `.docx`, and `_web.pdf` for the site's "Download CV" link) | **Source of truth** for roles, dates, skills, and publications. Already includes every update in Section 3. |
| Structured data | `04_publications.yaml`, `05_tools_and_software.yaml` | Starting data files for the site. Fields marked [CONFIRM] or [GEORGE TO …] are drafts: ask before publishing them. |
| Research context | `06_research_context.md` | Plain-language project details for writing the takeaways and "How I do it" |
| Professional narrative | **[ATTACH story doc]** | Voice and positioning |
| Writing sample | `08_writing_sample_kenya.txt` | Tone reference |
| Headshot | **[ATTACH]** | Crop square, ~800 px, WebP + JPG fallback |
| Target role example | `07_target_role_takeda_human_genetics.md` | Role-fit benchmark: statistical genetics (GWAS, rare-variant, fine-mapping, QTL, colocalization), R or Python, reproducible AI-assisted workflows, translating genetic evidence into target decisions |

---

## 3. Fixed facts (do not change, infer, or embellish)

### Identity and education
- PhD, Pathobiology, Brown University (Jeffrey Bailey Lab). **Expected completion: Spring 2028.**
- B.S., Cell & Molecular Biology, University of Rhode Island, 2016.
- Fellowship: **Oliver Cromwell Gorton Arnold Biological Pre-doctoral Fellowship** (Brown University, 2023). Do not shorten it to "Oliver Cromwell Fellow."
- Contact on the site is **email only** (george_tollefson@brown.edu). No home address or phone number.

### Experience (titles and dates exactly as on the CV)
- **PhD Candidate**, Bailey Lab, Brown University: Aug 2022 – present
- **Cancer Bioinformatics Research Assistant**, Dr. Ece Uzun Lab, Rhode Island Hospital (Lifespan): Mar 2021 – May 2022
- **Clinical Research Assistant**, Dr. Alper Uzun Lab, Women & Infants Hospital of Rhode Island / Brown University: Jun 2017 – Feb 2021
- Leadership: Founder, Pathobiology Graduate Program Bioinformatics Club (May 2022 – present); Graduate Student Council Executive Board, Social Chair (May 2025 – present); Pathobiology Department Representative, Graduate Student Council (Oct 2022 – present).
- **Remove the CLN2 Batten disease splicing reference everywhere.** It has no publication.

### Core computational stack (confirmed)
**Python, R, Bash scripting, Snakemake, SLURM, HPC cluster computing, Singularity/Apptainer containers.** I use these daily for my own analyses across projects and to **build and ship tools that other researchers use**.

The following additional skills come from the CV: Julia, Git, R/Julia package development, parallel programming, NGS analysis, alignment, variant calling and annotation, differential expression, alternative splicing, functional enrichment, genome assembly, phylogenetics, FoldX, IGV, UCSC Genome Browser, GSEA, BCFtools, Samtools, and Bioconductor.

### Publications: 12 peer-reviewed papers, no preprints
Use the CV entries for everything except the two updates below:

1. **Tollefson GA**, Opot BH, Maina TK, et al. "Two decades of molecular surveillance in Kenya reveal shifting *Plasmodium falciparum* drug resistance mutations linked to frontline drug changes." *Am J Trop Med Hyg.* 2026 [Epub ahead of print; online Nov 6, 2026]. doi:10.4269/ajtmh.25-0513. PMID 42993972. **First author.**
   Link: https://www.ajtmh.org/view/journals/tpmd/aop/article-10.4269-ajtmh.25-0513/article-10.4269-ajtmh.25-0513.xml
2. Young NW, Meier-Scherling CPG, Cuomo-Dannenburg G, **Tollefson GA**, et al. "Mapping the prevalence of molecular markers of *Plasmodium falciparum* artemisinin partial resistance in Africa: a systematic review and spatiotemporal modelling study." *Lancet Infect Dis.* 2026;26:1154–1165. doi:10.1016/S1473-3099(26)00237-9. PMID 42413528.

Rules:
- Show the old medRxiv DOIs for these two only as secondary "preprint" links.
- The **Antioxidants 2022 HO-1 paper is co-first author.** Mark it with * and a footnote.
- First-author papers: **VIVA** (Sci Rep 2019) and **Kenya** (AJTMH 2026).
- Do not list the medRxiv preprint of the Ethiopia kelch13 work separately; the *PLoS Pathogens* 2025 paper supersedes it.
- Author lists for all 12 papers were checked against PubMed on Dec 15, 2026, and match `02_Tollefson_CV_Dec2026.md`.

### Conference abstract (keep; list separately and do not count among the 12)
- Jimenez-Macias JL, Xu Z, Anthony D, Brodsky A, Tollefson G, Hawkins W, et al. "DDEL-04. Modulation of the blood-tumor barrier for improved drug delivery in glioblastoma." *Neuro-Oncology.* 2023;25(Suppl 5):v101–v102. doi:10.1093/neuonc/noad179.0383. Label it "Conference abstract" and write the title in title case, not all caps.

### Manuscript in preparation
- **MIPTools** (https://github.com/bailey-lab/MIPTools). **I am co-developer and first author.** Use the label **"Manuscript in preparation"** exactly. Do not cite it as a publication or count it in the paper total.
- What it is: an open-source, end-to-end framework for molecular inversion probe (MIP) targeted sequencing. It covers probe design, UMI-based read processing, cross-sample contamination removal, haplotype clustering, variant calling, interactive QC reports, and geographic prevalence mapping. It runs as Snakemake workflows in a Singularity/Apptainer container, is MIT licensed, and is built for population-scale genomic surveillance.
- **Do not state benchmark numbers** (sample counts, runtimes) until I confirm them.

---

## 4. Phase 1: Audit and reconcile (report back before editing)

### 4.1 Site inventory
Flag empty, broken, stale, or template content. Known issues:
- The **Projects** and **Blog** nav links point to empty sections (no project pages, no posts).
- `static/uploads/resume.pdf` is a lorem-ipsum template file.
- Template leftovers: `PLACEHOLDERS.md`, example courses and slides, the "Academic theme" footer credit, inactive demo widgets.
- **The deploys conflict:** a GitHub Pages workflow with baseurl `gtollefson.github.io` sits alongside Netlify. Hugo is pinned to 0.92, and Wowchemy v5 is discontinued.
- The bio says "eight peer-reviewed publications"; the correct count is **12**.
- The Kenya and Young entries are still marked as medRxiv preprints.
- There is no headshot.
- The current About section is **too wordy and generic** (three long paragraphs, words like "pioneering" and "define the future of human health").

### 4.2 Site vs. CV reconciliation
Produce a table (item | site | CV/Section 3 | fix). Known conflicts:
- Juliano et al. AJTMH is dated Dec 2025 on the site. Use the CV entry.
- The site shows Rhode Island Hospital as "Bioinformatics RA, Feb 2021"; it should be "Cancer Bioinformatics Research Assistant, Mar 2021."
- The site shows Women & Infants as "Clinical Bioinformatics RA"; it should be "Clinical Research Assistant."
- Delete the CLN2 Batten disease line.
- Re-label the Jimenez entry as a conference abstract.
- The leadership roles are on the CV but missing from the site.
- Education year shows 2027; it should be "Expected Spring 2028."
- Replace the site's CV PDF (`static/cv-resume/Tollefson_CV_2026.pdf`) with `03_Tollefson_CV_Dec2026_web.pdf`.

The CV in this bundle (`02_Tollefson_CV_Dec2026.md`) already includes these fixes. Flag any new mismatch you find.

### 4.3 Hiring-fit gap map
**Strengths to bring forward:**
- **Human genetics:** whole-exome sequencing of severe preeclampsia; protein-network genetic architecture of preterm birth; Proteinarium; genotype-phenotype analyses.
- **Variant tooling:** VIVA (VCF visualization, first author); INDELfindR (complex indel calling, adopted by the RIH Cancer Bioinformatics Lab).
- **Reproducible pipelines at scale:** MIPTools (Snakemake + Singularity/Apptainer); SLURM/HPC; pipelines for large-scale *P. falciparum* surveillance; a clinical ITS/16S species-ID pipeline adopted by the RIH Microbiology Lab.
- **Population and statistical inference:** transmission and complexity-of-infection modeling on 6,000 Ugandan samples; co-author on Africa-wide spatiotemporal resistance mapping (Lancet ID). Do not describe my role in the Lancet modeling until I confirm it.
- **Bench to compute:** long-range PCR and Oxford Nanopore assays I design, run, and analyze.
- **Shipping tools to others**, not only personal analyses.

**Gaps to frame honestly. Never fabricate.**
- GWAS, fine-mapping, QTL, and colocalization: I have no direct experience. Bridge through variant analysis, R/Python statistical work, and population inference. Do not claim these methods.
- AI-assisted workflows: include only if I give a concrete example.

---

## 5. Phase 2: Plan (check in with me before building)

### 5.1 Page structure (single page)
1. **Hero.** Name; a one-line positioning statement, e.g. *"I build sequencing assays and scalable genomic pipelines that turn thousands of samples into decisions"*; headshot; 3 proof chips, e.g. "12 peer-reviewed papers", "4 tools built for others", "6,000-sample studies"; buttons for CV PDF, Google Scholar, GitHub, LinkedIn, and email.
2. **About** (short and direct). Recommended default (Option 2), pending my final approval:
   > I'm a Pathobiology PhD candidate at Brown who designs sequencing assays and builds the computational pipelines behind them. My work spans human disease genetics and pathogen genomic surveillance.
   >
   > **Human genetics:** exome sequencing and network analyses of preeclampsia and preterm birth
   > **Tools I ship:** MIPTools, VIVA, INDELfindR, built in Python, R, and Snakemake for others to run on HPC
   > **Scale:** HPC pipelines for population-scale *P. falciparum* surveillance across Africa
   > **Bench to code:** long-range PCR and nanopore assays I design, sequence, and analyze

   Education goes on one line: *PhD Pathobiology, Brown (expected Spring 2028) · BS Cell & Molecular Biology, URI.* Remove the interests list. The "Download CV" link moves to the hero.
3. **What I do.** Three problem cards: *Human genetic architecture of disease*, *Pathogen genomic surveillance at scale*, and *Tools other scientists use*. Each card is two lines and links to its evidence.
4. **How I do it.** One horizontal workflow graphic: sample → assay design (long-range PCR, MIPs, custom library prep) → sequencing (Illumina, ONT) → reproducible pipelines (Snakemake, Singularity/Apptainer, SLURM on HPC) → statistical inference and modeling (R, Python) → decision-ready output (prevalence maps, shipped tools). Below it, a tag grid with four groups:
   - **Languages:** Python, R, Bash, Julia
   - **Workflows & infrastructure:** Snakemake, Singularity/Apptainer, SLURM/HPC, Git
   - **Genomics:** variant calling and annotation, NGS QC, alignment, long-read ONT, RNA-seq/DE, splicing
   - **Tools I've built:** MIPTools, VIVA, INDELfindR, Proteinarium
5. **Selected work.** 4–6 Figure 1 cards. Each card has a figure thumbnail, a one-sentence plain-language takeaway, **"My role"** (my specific contribution), tags, and DOI/PDF/code links. Proposed picks:
   - Kenya: AJTMH 2026 (first author)
   - VIVA: Sci Rep 2019 (first author)
   - Severe preeclampsia WES: Front Genet 2022
   - Africa resistance mapping: Lancet Infect Dis 2026
   - Ethiopia kelch13 R622I: PLoS Pathog 2025
   - HO-1 DNA binding: Antioxidants 2022 (co-first)
6. **Software.** MIPTools (co-developer, first author; manuscript in preparation), VIVA, INDELfindR, and Proteinarium. Each gets a GitHub link, a one-line purpose, and my role.
7. **Experience.** A compact timeline using CV titles and dates, plus one leadership line.
8. **All publications.** A compact list, newest first, with filter chips: *Human genetics | Pathogen genomics | Tools | Transcriptomics/Proteomics*. Show the conference abstract in a separate sub-list below the papers.
9. **Contact.** Email only.

### 5.2 Tailoring by role
- The order of the "What I do" cards, the featured papers, and the software list should come from **one YAML config**, so I can reorder for human genetics roles (VIVA and WES first) or pipeline and surveillance roles (MIPTools and Kenya first).
- No per-company pages.

### 5.3 Figure 1 checklist (one table row per featured paper)
For each paper: source file (≥1600 px wide), a 600–800 px WebP thumbnail, alt text, and a caption ending *"Reproduced from [citation], [license]."* Check the license on each article page.
- Usually CC BY (attribution is enough), but confirm each: Sci Rep, Frontiers, BMC, PLOS, mSphere (ASM), MDPI.
- May need permission or a schematic I draw myself: Genomics (Elsevier), Pediatric Pulmonology (Wiley), Lancet Infect Dis (Elsevier).
- Check individually: both AJTMH articles.

### 5.4 Technical approach (present both options and recommend one)
- **A:** Restyle within Wowchemy v5. Lower effort, but it stays on a discontinued theme with limited layout control.
- **B (preferred unless you find a blocker):** Keep Hugo, Netlify, and the existing publication content files, but replace the theme with a lightweight custom layout driven by YAML data files.

---

## 6. Phase 3: Implement (only after my approval)
- Work on a **feature branch** with a Netlify deploy preview. **Do not touch `main` until I approve.**
- Remove the GitHub Pages workflow (or justify keeping it), fix `baseurl`, and update the Hugo version.
- Delete the template leftovers and the lorem-ipsum resume.
- Every fact, date, status, and count must trace to the CV, Section 3, or my written confirmation.
- Quality checks: accessibility (contrast, alt text, keyboard navigation), mobile layout, and a Lighthouse score of 90 or higher for both performance and accessibility.
- Deliverables:
  1. a change log
  2. screenshots (desktop and mobile)
  3. a list of figure assets and permissions I need to supply or verify
  4. the CV edits needed to match the site
  5. any remaining open questions

---

## 7. Voice
- Plain, specific, and confident. Lead with what I built and what it made possible.
- Use numbers only when they come from the CV or Section 3.
- No hype words ("pioneering," "revolutionary," "cutting-edge," "define the future").
- Match the tone of `08_writing_sample_kenya.txt` and the attached professional narrative.

---

## 8. Open questions to ask me before Phase 3
1. Final About wording (Option 2 above is the default).
2. MIPTools benchmark numbers, if I want them shown, and the final manuscript title.
3. Every `my_role` and `takeaway` field in `04_publications.yaml` that is marked [CONFIRM] or [GEORGE TO …].
4. The Proteinarium GitHub link.
