# Loomrun 1.8: launch post, social post, changelog

Before the drafts, two things to decide.

1. **The founder quote "never lose a training run again!" is not safe to use.** Your own test had 1 failure in 40, and the feature needs shared storage and only supports PyTorch. I left it out. If the founder wants a quote, a safer version is: "A reclaimed spot machine shouldn't cost you hours of training." Check that with them.
2. **The `--retries` default change is breaking.** It goes first in the changelog and gets its own section in the post.

I assumed the 4 min 20 s median comes from the same 40-reclaim test. If it comes from somewhere else, fix the wording. I also did not invent anything about pricing, availability or other versions.

---

## 1. Launch post

**Loomrun 1.8: your job survives a reclaimed spot machine**

Spot GPUs are cheaper because the cloud can take them back. Until now, when that happened to a Loomrun job, you lost everything since your last manual checkpoint.

Loomrun 1.8 adds preemption-safe checkpoints. When a spot machine is reclaimed, the job saves its state and resumes on another machine automatically.

**How it did in testing**

We simulated 40 reclaims on an 8-GPU fine-tuning job.

- 39 of 40 resumed without anyone stepping in.
- 1 failed, because the checkpoint was bigger than the disk it was being written to.
- Median time lost per reclaim was 4 minutes 20 seconds.

These were simulated reclaims on one kind of job. Your results will depend on your model size, checkpoint size and storage. The one failure is a useful reminder: make sure your checkpoint fits on the disk you're writing to.

**Turn it on**

It is opt-in. Add the flag when you submit:

```
loomrun submit --resume-on-reclaim train.yaml
```

**What you need**

- Shared storage that every node in the cluster can reach. Checkpoints have to be readable from whichever machine picks the job up.
- PyTorch. JAX is not supported yet.

**Breaking change: `--retries` now defaults to 0**

The default for `--retries` changed from 3 to 0. If you relied on the old default, jobs that used to retry up to three times will now fail on their first error. To keep the old behavior, pass `--retries 3` explicitly, or set it in your submit scripts before you upgrade.

**Upgrade**

Update to 1.8, check your scripts for `--retries`, and add `--resume-on-reclaim` to a job you're willing to test on spot capacity first.

---

## 2. Social post

Loomrun 1.8 is out.

If a spot machine gets reclaimed mid-run, your job now saves state and resumes on another machine on its own. Before, you lost everything since your last manual checkpoint.

In our test (40 simulated reclaims, 8-GPU fine-tune): 39 resumed without help, median 4m20s lost per reclaim.

Needs shared storage. PyTorch only for now.

Heads up: `--retries` now defaults to 0, not 3.

`loomrun submit --resume-on-reclaim train.yaml`

---

## 3. Changelog entry

### 1.8

**Breaking**
- `--retries` now defaults to `0` (was `3`). Pass `--retries 3` to keep the previous behavior.

**Added**
- Preemption-safe checkpoints. When a spot machine is reclaimed, the job saves its state and resumes on another machine automatically. Enable with `loomrun submit --resume-on-reclaim train.yaml`.

**Notes**
- Requires shared storage reachable from every node.
- PyTorch only. JAX is not supported.
- In testing (40 simulated reclaims, 8-GPU fine-tuning job), 39 resumed without intervention; the one failure was a checkpoint larger than the available disk. Median time lost per reclaim was 4 min 20 s.
