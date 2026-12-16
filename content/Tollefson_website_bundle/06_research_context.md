# Research context for writing the site copy

Plain-language background on George's main projects. Use it to write the takeaways, the "What I do" cards, and the "How I do it" section. **Facts here come from George's papers, CV, and grant drafts. Do not add numbers that are not here or in the CV.**

## 1. Kenya: two decades of drug-resistance surveillance (first author, AJTMH 2026)
- Genotyped **625 *P. falciparum* infections** collected across **23 years (1998–2021)** in Kenya.
- Used a panel of **815 molecular inversion probes (MIPs)** targeting **14 drug-resistance genes**.
- Compared mutation prevalence across three national treatment-policy eras: pre-ACT rollout (1998–2005), ACT transition (2006–2010), and established ACT (2011–2021).
- Main point: resistance mutations shifted as Kenya changed its frontline antimalarials (chloroquine → sulfadoxine-pyrimethamine → artemether-lumefantrine). This is a continuous record where earlier surveillance was fragmented.
- Figure 1 has three panels: (A) a policy timeline, (B) a map of collection sites over malaria incidence, and (C) mutation prevalence by era. It's a good choice for the site; check the license via the "View license" link on the AJTMH page.

## 2. Long-read nanopore haplotyping of kelch13 (PhD work, ongoing)
- Problem: the same artemisinin partial-resistance mutation in *kelch13* appears on different genetic backgrounds. Current short-read surveillance can't tell whether those backgrounds arose separately or from one lineage.
- Approach: a long-range PCR assay that tiles the ~15 kb region around *kelch13*, sequenced on Oxford Nanopore (PromethION 2 Solo, R10.4.1). The analysis uses Dorado basecalling, minimap2 alignment, and Clair3 variant calling to resolve full haplotypes.
- Validated on lab strains (3D7, Dd2, HB3, 7G8, IT); applied to field isolates from Uganda, Rwanda, and Tanzania.
- Next step (proposed): a high-throughput haplotype-tagging assay with Bayesian deconvolution to track resistant lineages across eastern Africa.
- Site wording: "developing". Describe it as work in progress, not as finished results.

## 3. Uganda transmission modeling (PhD work, ongoing)
- Modeling how changing transmission intensity and complexity of infection affect the spread of frontline-drug resistance, using **6,000 samples** from zones with different transmission levels (per CV).

## 4. MIPTools (co-developer, first author; manuscript in preparation)
- See `05_tools_and_software.yaml`. In one sentence: a single containerized workflow that takes a lab from MIP panel design to the regional prevalence maps that malaria control programs act on.
- What sets it apart from other MIP software: it was built for pathogen surveillance. It handles minority clones in mixed infections, removes cross-sample contamination using UMIs, and reports results by region.

## 5. Human genetics (2017–2022, Women & Infants Hospital and Rhode Island Hospital)
- Whole-exome sequencing and protein-network analysis of **severe preeclampsia**. George also enrolled **150+ patients** in this clinical study (per CV).
- Protein-interaction-network analysis of the **genetic architecture of preterm birth**.
- Transcriptomics of preterm fetal membranes; *Candida parapsilosis* adhesion.
- Built VIVA (VCF visualization) and INDELfindR (complex INDEL calling).
- **For human genetics roles, put this work first.** It is George's most direct human genetic data experience. Do not claim GWAS, fine-mapping, QTL, or colocalization.

## 6. Positioning, in one line
George designs the sequencing assay, builds the pipeline that analyzes it, and ships it as a tool other labs can run, from human disease cohorts to continent-scale pathogen surveillance.
