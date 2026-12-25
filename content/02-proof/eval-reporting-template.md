# Evaluation Reporting Template

Copy this for each evaluation you publish. It should let a stranger judge the result, and ideally rerun it.

## 1. What we measured
- **Capability or behavior:** [In plain words]
- **Why this test stands in for it, and where it doesn't:**

## 2. Setup
| Field | Value |
| --- | --- |
| Model and exact version | |
| Evaluation name, version and split | |
| Number of items | |
| Prompt format and number of examples shown | |
| Sampling settings (temperature, attempts per item) | |
| Tools or retrieval allowed | |
| Scoring method (exact match, human, model-graded) | |
| Date run | |

If a model did the grading, name it and report how often it agreed with people on a sample.

## 3. Results
| System | Score | Uncertainty (say which kind) | Run by us or quoted? |
| --- | --- | --- | --- |
| Baseline | | | |
| Ours | | | |

- **Same prompts, tools and attempts for every system?** [yes / no, with differences]
- **Runs or seeds:**

## 4. Reasons to doubt it
- **Could test items be in the training data? How did we check?**
- **Did we tune prompts on the test set?**
- **How many evaluations did we run, and how many are reported here?**
- **Where did our system do worse?**

## 5. Reproduce it
- **Code and configuration:**
- **Raw outputs:**
- **What we can't share, and why:**
