# Loomrun 1.8 launch drafts

I had no benchmark claims to check beyond your reclaim test, so I used only the numbers in your notes and put the conditions beside each one. No positioning worksheet or voice guide was supplied, so the tone is plain and technical.

## 1. Launch post

**Title: Loomrun 1.8: automatic checkpoint and resume when spot GPU machines are reclaimed**

Spot GPU machines get reclaimed, and until now a reclaim meant losing everything since your last manual checkpoint. Loomrun 1.8 saves job state when a machine is reclaimed and resumes the job on another machine automatically. In our test of 40 simulated reclaims on an 8-GPU fine-tuning job, 39 resumed without help, and the median time lost per reclaim was 4 minutes 20 seconds.

**How it works**

When a spot machine is reclaimed, the job saves its state and resumes on another machine automatically. Every node has to be able to reach the same shared storage, because that is where the saved state lives. Loomrun 1.8 supports PyTorch jobs only.

**Results**

| Test | Result |
| --- | --- |
| Simulated reclaims on an 8-GPU fine-tuning job | 40 |
| Resumed without help | 39 of 40 |
| Failed | 1 of 40 (the checkpoint was bigger than the disk) |
| Median time lost per reclaim | 4 min 20 s |
| Before 1.8 | Everything since the last manual checkpoint was lost |

These are simulated reclaims, not real ones, on one job type. Treat the numbers as what we saw in this setup, not a guarantee for your cluster. The one failure was a disk-capacity problem: if your checkpoints are close to your disk size, check that before relying on this.

**When not to use it**

- Your nodes don't share storage. Resume needs storage that every node can reach.
- You train with JAX. It isn't supported yet.
- Your checkpoint is larger than the disk it is written to. This caused our one failure.

**Try it**

Add one flag when you submit a job:

```
loomrun submit --resume-on-reclaim train.yaml
```

**Upgrade notes**

**Breaking change:** the default for `--retries` changed from 3 to 0. If you relied on the old default, jobs that used to be retried three times will no longer be retried. Set `--retries` explicitly on any submission where you want retries.

## 2. Social post

Loomrun 1.8: when a spot GPU machine is reclaimed, your job now saves state and resumes on another machine on its own. In 40 simulated reclaims on an 8-GPU fine-tuning job, 39 resumed without help; median time lost was 4 min 20 s. It needs shared storage, supports PyTorch only (no JAX), and one run failed because the checkpoint was bigger than the disk. Heads up: `--retries` now defaults to 0 (was 3).

`loomrun submit --resume-on-reclaim train.yaml`

## 3. Changelog entry

**Loomrun 1.8, [release date]**

**Added**
- Preemption-safe checkpoints: when a spot machine is reclaimed, the job saves state and resumes on another machine automatically. Enable with `loomrun submit --resume-on-reclaim train.yaml`.
- Requires shared storage reachable by every node. PyTorch only; JAX is not supported.

**Changed**
- None noted.

**Breaking**
- The default for `--retries` changed from 3 to 0. Set it explicitly to keep retries.

## 4. Open questions

1. What is the release date for the changelog? I left a placeholder.
2. Does `--resume-on-reclaim` need to be set for each job, or can it be switched on cluster-wide? The notes only show the per-submit flag.
3. Is there a way to avoid the "checkpoint larger than disk" failure, such as a size check up front? If yes, it belongs in "When not to use it."

Not used: the founder line "never lose a training run again!" It conflicts with your own result (1 of 40 failed) and with the PyTorch and shared-storage limits, so I left it out of all three pieces. If the founder wants to say something, a version that fits the data is: "A spot reclaim no longer costs you the whole run."

Draft ready for review—not published.
