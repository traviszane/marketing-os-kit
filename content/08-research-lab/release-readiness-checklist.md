# Research Release Readiness Checklist

Run this the week before a paper, model, dataset or major result goes public. Name a person for each section. "The team" doesn't count.

## 1. Accuracy · Owner: [lead author]
- [ ] Every public claim is in the claims ledger and matches the paper.
- [ ] Numbers in the post, thread, figures, model card and paper agree.
- [ ] The main limitation is in the post, not only in the paper.
- [ ] All authors have seen the public text and had time to object.
- [ ] Prior and concurrent work is credited.

## 2. Artifacts · Owner: [engineering lead]
- [ ] Every link works when logged out, on a clean machine.
- [ ] The license is stated in the repo, the model card and the post, and all three agree.
- [ ] Someone outside the project followed the instructions and reached a result.
- [ ] Secrets, personal data and internal paths are removed, including from commit history.

## 3. Safety and misuse · Owner: [safety lead]
- [ ] Foreseeable misuse has been discussed, and the decision recorded.
- [ ] Evaluations not run are listed as not run.
- [ ] Anyone affected by a disclosed vulnerability was told first and given time to respond.
- [ ] There's a way to report problems, and a person who reads it.

## 4. Publication · Owner: [communications lead]
- [ ] Conference anonymity, embargo and preprint rules are checked for this venue and this year.
- [ ] Funding, affiliations and competing interests are disclosed.
- [ ] Anyone named or quoted has approved the final wording.
- [ ] One spokesperson can explain the limits as well as the result.

## 5. Hard questions, answered in advance
- What is the strongest criticism of this work, and what's our honest answer?
- What will a headline get wrong, and which sentence of ours prevents it?
- Who could be harmed if this is misread?
- If someone can't reproduce it, what do we do, and who replies?

## 6. If something is wrong after launch
Correct it where people saw it, quickly and visibly.

> **Correction, [YYYY-MM-DD]:** An earlier version of this post said [original claim]. The correct figure is [corrected claim]. The error came from [cause]. It [does / does not] change our main conclusion, because [reason]. Thanks to [name, with permission] for finding it.

- [ ] Update the post, thread, model card and paper version together.
- [ ] Keep the original wording visible. Never edit silently.

**Final approval:** [name] · [date]
