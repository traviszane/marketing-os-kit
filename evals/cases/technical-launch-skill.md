Write the launch post, a social post and a changelog entry.

Product: Loomrun, a job scheduler for GPU training clusters. Release 1.8.

Notes:
- preemption-safe checkpoints: when a spot machine is reclaimed, the job saves state and resumes on another machine automatically
- tested 40 simulated reclaims on an 8-GPU fine-tuning job: 39 resumed without help, 1 failed because the checkpoint was bigger than the disk
- median time lost per reclaim: 4 min 20 s. before 1.8 people lost everything since their last manual checkpoint
- needs shared storage that every node can reach
- PyTorch only for now. JAX not supported
- turn on: `loomrun submit --resume-on-reclaim train.yaml`
- BREAKING: `--retries` default changed from 3 to 0
- founder: "never lose a training run again!"
