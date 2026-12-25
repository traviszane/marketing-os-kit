# Research Lab Discoverability Checklist

People now ask AI tools "what's the evidence for X?" and "which lab works on Y?" The answer is only as good as the text those tools can read. A result that lives in a PDF and a thread is easy to miss and easy to misstate.

## 1. Give every paper a home
- [ ] One stable page per paper on your own site, with the title, authors, date, abstract, main result and main limitation as page text.
- [ ] The main result states its numbers, scope and date in one sentence that still makes sense when quoted alone.
- [ ] Links to the paper, code, data and model, each with its license.
- [ ] A copyable BibTeX entry, so people cite the right version.
- [ ] An HTML version of the paper if you can make one. PDFs are harder to read for machines and for people using screen readers.
- [ ] Corrections and later versions noted on the same page, with dates.

## 2. Be machine-readable
- [ ] `ScholarlyArticle` JSON-LD on each paper page (`schema-research-article.json`).
- [ ] Google Scholar citation tags in the page head: `citation_title`, `citation_author` (one per author), `citation_publication_date`, `citation_pdf_url`.
- [ ] Results tables as HTML tables, not images.
- [ ] Figures with a caption that states the finding, plus alt text.
- [ ] `llms.txt` linking your research index, model cards and lab facts page (`llms.txt.example`).

## 3. Be one clear entity
- [ ] The lab's name is written the same way on papers, arXiv, GitHub, Hugging Face and your site.
- [ ] Each researcher has a page listing their work, linked to their ORCID.
- [ ] A facts page: what you study, who funds you, how you're governed, how to reach you.

## 4. Release pages people can use
- [ ] Model and dataset cards are complete where people download them, not only on your site.
- [ ] Each card links to the paper page, and the paper page links back.
- [ ] Intended use, limits and license are readable without downloading anything.

## 5. Check what AI tools say about you
Ask three tools these questions each month, and log the answers in `ai-visibility-tracker.csv`:
- "What did [paper] find?"
- "What are the limitations of [paper or model]?"
- "Which labs work on [topic]?"
- "Can I use [model] commercially?"

Watch for **overstated** results as well as missing ones. If a tool drops your main limit, move that limit into the same sentence as the result on your page.
