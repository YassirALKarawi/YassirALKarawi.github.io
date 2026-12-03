# Dr. Yassir Al-Ameen — Research & Teaching

Personal academic website of **Dr. Yassir Al-Ameen**, an Assistant Professor of Communications Engineering at the University of Diyala, Iraq. I publish as **Yassir Al-Karawi**; earlier publications also use **Yassir A. Ahmad** and **Yassir A. Ahmed**.

My research connects cybersecurity, artificial intelligence, Open RAN and 6G networks, digital twins, quantum communications, and optical performance monitoring. I also develop interactive courses, virtual laboratories, and reproducible research software.

**[Personal website](https://yassiralkarawi.github.io/) · [Publications](https://yassiralkarawi.github.io/publications.html) · [Courses and labs](https://yassiralkarawi.github.io/learning/?lang=en)**

## Researcher identity

| Profile | Identifier or link |
| --- | --- |
| ORCID | [0000-0003-2959-3893](https://orcid.org/0000-0003-2959-3893) |
| SciProfiles | [Yassir Al-Karawi](https://sciprofiles.com/profile/YassirAlKarawi) |
| Google Scholar | [Dg_tAlkAAAAJ](https://scholar.google.com/citations?user=Dg_tAlkAAAAJ&hl=en) |
| ResearchGate | [Yassir Al-Karawi](https://www.researchgate.net/profile/Yassir-Al-Karawi) |
| Scopus | [58954746100](https://www.scopus.com/authid/detail.uri?authorId=58954746100) |
| Web of Science | [O-2498-2016](https://www.webofscience.com/wos/author/record/O-2498-2016) |
| LinkedIn | [Professional profile](https://www.linkedin.com/in/yassir-ameen-al-karawi-67501243/) |

The ORCID record links the publication-name variants to the same researcher. Author names in individual publication citations are preserved as published.

## What is included

- Responsive academic homepage
- Searchable catalogue of 25 publications
- A dedicated, machine-readable HTML record for every publication
- Highwire citation metadata and Schema.org JSON-LD
- BibTeX copy controls
- Downloadable BibTeX and RIS records
- AI-readable llms.txt and a linked-data scholarly graph
- Verified open-full-text links from institutional repositories and publisher pages
- Verified scholarly and professional profile links
- A direct link to the [Brunel Ph.D. thesis](https://bura.brunel.ac.uk/handle/2438/29284)
- Sitemap, robots.txt, RSS, manifest, and social preview assets

## Local preview

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`.

## Rebuild generated pages

```bash
node scripts/build.mjs
```

Validate the generated site with:

```bash
node scripts/check.mjs
```

The site is designed for the GitHub Pages user repository `YassirALKarawi/YassirALKarawi.github.io` and requires no build action on GitHub. Edit shared identity and profile links in `scripts/build.mjs`, then rebuild so the homepage, publication pages, and structured metadata stay consistent.
