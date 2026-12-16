# Website rebuild bundle: George A. Tollefson (Dec 15, 2026)

Upload this whole folder to the agent. Start with `01_website_rebuild_brief.md`, which is the main instruction file. The other files are source material it refers to.

| File | What it is | How the agent should use it |
|---|---|---|
| `01_website_rebuild_brief.md` | Full brief for the team lead (Phases 1–3) | **Read first.** Instructions, fixed facts, page plan |
| `02_Tollefson_CV_Dec2026.md` | Current long-format CV, as text | **Source of truth** for every fact, date, title, and publication |
| `03_Tollefson_CV_Dec2026.docx` | Same CV, editable Word file | For George to edit; regenerate the PDF after any change |
| `03_Tollefson_CV_Dec2026_web.pdf` | Same CV as a PDF | Use as the site's "Download CV" file. It has no street address or phone number, so it's safe to post publicly |
| `04_publications.yaml` | All 12 papers plus the manuscript in preparation and the conference abstract, with DOI, PMID, PMCID, authorship, tags, draft "my role" and takeaway, and the license to check for Figure 1 | Starting data file for the publication cards and list |
| `05_tools_and_software.yaml` | MIPTools, VIVA, INDELfindR, Proteinarium, clinical pipeline | Starting data for the Software section |
| `06_research_context.md` | Plain-language details of each project (numbers, methods, what's ongoing) | For writing takeaways, "What I do", and "How I do it" |
| `07_target_role_takeda_human_genetics.md` | Example target role, with a fit table | For tailoring and emphasis |
| `08_writing_sample_kenya.txt` | Introduction George wrote for his first-author paper | Voice reference only |

## Still to add (George)
- [ ] **Headshot** (square, at least 800 px)
- [ ] **Professional narrative / story doc**
- [ ] Optional: Figure 1 image files for the featured papers. Otherwise the agent downloads them from the publisher pages after checking each license.

## Drafts that need George's confirmation before going live
- Every `my_role` and `takeaway` field marked **[CONFIRM]** or **[GEORGE TO …]** in `04_publications.yaml`
- The working title of the MIPTools manuscript, and any benchmark numbers
- The Proteinarium GitHub link
- Final About-section wording (Option 2 in the brief is the default)

## What changed from the previous CV (Tollefson_CV_2026.pdf)
- PhD expected completion added: **Spring 2028**.
- Kenya paper (AJTMH 2026) and Young et al. (Lancet Infect Dis 2026;26(11):1154–1165) moved from preprint to **published**, with DOIs and PMIDs.
- Juliano et al. updated to its final citation (AJTMH 2025;113(6):1169–1177).
- All 12 author lists and citations were checked against PubMed; DOI, PMID, and PMCID were added to each.
- Co-first authorship on the HO-1 (*Antioxidants*) paper is marked with *.
- New sections: **Manuscripts in Preparation** (MIPTools), **Conference Abstracts** (Jimenez 2023), and **Software and Tools**.
- New first bullet under PhD Candidate describing MIPTools.
- INDELfindR named in the Rhode Island Hospital bullet.
- Skills reorganized into groups, with **Python, Bash, Snakemake, Singularity/Apptainer, SLURM**, and nanopore and targeted sequencing added.
- Header: removed street address and phone number; added location, website, GitHub, Scholar, and ORCID.
- Job titles and dates are unchanged from the CV.
