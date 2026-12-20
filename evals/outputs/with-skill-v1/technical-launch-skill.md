# Loomrun 1.8 launch drafts

Note on inputs: your notes contain no benchmark claims beyond the reclaim test, so I checked that test as the only "number" source. I used it only for what it supports: 40 simulated reclaims, one 8-GPU fine-tuning job, one setup. I did not use the founder line "never lose a training run again!" because your own test shows one failure in 40 and a documented list of limits. It is not safe to publish.

## 1. Launch post

**Title: Loomrun 1.8: automatically resume GPU training jobs when a spot machine is reclaimed**

Spot and preemptible GPU machines are cheaper, but when the provider reclaims one, a training job usually dies and you restart from your last manual checkpoint. Loomrun 1.8 adds preemption-safe checkpoints: when a machine is reclaimed, the job saves its state and resumes on another machine without you doing anything. In our test of 40 simulated reclaims on an 8-GPU fine-tuning job, 39 resumed without help, and the median time lost per reclaim was 4 minutes 20 seconds.

### How it works

When Loomrun sees that a spot machine is being reclaimed, it tells the job to save its state to shared storage. The scheduler then places the job on another machine that can reach the same storage, and the job loads the saved state and continues. This is why shared storage is required: the new machine has to be able to read what the old one wrote. `[CONFIRM FACT: how reclaim is detected, how long the save window is, and where the checkpoint is written, since the notes don't say]`

### Results

| | Before 1.8 | 1.8 with `--resume-on-reclaim` |
| --- | --- | --- |
| Work lost per reclaim | Everything since your last manual checkpoint | Median 4 min 20 s |
| Reclaims that resumed without help | Not applicable | 39 of 40 |
| Reclaims that failed | Not applicable | 1 of 40 |

Conditions: 40 simulated reclaims (not real provider reclaims) on one 8-GPU fine-tuning job. The one failure happened because the checkpoint was larger than the disk. Results on other models, cluster sizes or storage may differ. `[CONFIRM FACT: model size, checkpoint size, storage type, date of test, and whether "simulated" means a signal sent to the job or a real machine termination]`

### When not to use it

- **No shared storage.** The feature needs storage that every node can reach. Without it, don't enable this.
- **Not using PyTorch.** Only PyTorch is supported for now. JAX is not supported.
- **Checkpoints larger than local disk.** This was the cause of our one failed resume. Check your checkpoint size against the disk before relying on it.
- **Expecting zero loss.** Resuming costs time. Our median was 4 minutes 20 seconds per reclaim. Jobs with many reclaims will add up.

### Try it

```
loomrun submit --resume-on-reclaim train.yaml
```

### Upgrade notes

**Breaking change: the default for `--retries` changed from 3 to 0.** If you relied on the old default to retry failed jobs, jobs that fail will now not be retried unless you set `--retries` yourself. Check your scripts and pipelines before upgrading. `[CONFIRM FACT: the recommended migration, for example whether to pass --retries 3 explicitly, and whether --retries interacts with --resume-on-reclaim]`

`--resume-on-reclaim` is opt-in: you turn it on per submit, per the command above. `[CONFIRM FACT: whether it is off by default]`

### What's next

The notes don't state a roadmap, so there is nothing here. `[CONFIRM FACT: whether to mention JAX support plans]`

## 2. Social post

Loomrun 1.8: when a spot GPU machine is reclaimed, your training job saves state and resumes on another machine on its own.

In our test (40 simulated reclaims, one 8-GPU fine-tuning job): 39 resumed without help, 1 failed because the checkpoint was bigger than the disk. Median time lost: 4 min 20 s.

Needs shared storage. PyTorch only for now. Also: the `--retries` default changed from 3 to 0.

`loomrun submit --resume-on-reclaim train.yaml`

## 3. Changelog entry

**Loomrun 1.8** `[CONFIRM FACT: release date]`

**Added**
- Preemption-safe checkpoints. When a spot machine is reclaimed, the job saves state and resumes on another machine automatically. Enable with `loomrun submit --resume-on-reclaim train.yaml`.
- Requires shared storage reachable by every node. PyTorch only; JAX is not supported.

**Changed**
- None listed in the notes beyond the breaking change below.

**Breaking**
- The `--retries` default changed from 3 to 0. Set `--retries` explicitly if you depend on retries.

## 4. Open `[CONFIRM FACT]` items

1. Release date for the changelog.
2. How reclaim is detected, the save window, and where the checkpoint is written.
3. Test details: model, checkpoint size, storage type, test date, and what "simulated" means.
4. Recommended migration for the `--retries` change, and whether it interacts with resume.
5. Whether `--resume-on-reclaim` is off by default.
6. Any roadmap you are willing to state (for example JAX).

Also: the founder quote ("never lose a training run again!") should be cut or reworded. It conflicts with the 1-in-40 failure and the median 4 min 20 s loss. If you want a founder line, something like "A reclaimed machine no longer means starting over" fits the evidence better. That needs the founder's approval.

Draft ready for review—not published.
