# Axis Search

[![make.fun](https://make.fun/badge/rubiks-cube-solver-01-run-20261206.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206)
[![Rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/penningtonfdangelog-design/axis-search-makefun-20261206/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206)
[![Reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/penningtonfdangelog-design/axis-search-makefun-20261206/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206)
An offline Rubik's Cube solver for [make.fun's 6 December 2026 competition](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206).

An initial two-phase search finds an initial answer, then searches the three choices of opposite-face axis on both the original and inverse states with fixed node budgets. Each candidate is mapped back and replayed before it can replace the best known answer. Nothing depends on timing or random choices.
It then compares an independent symmetry-reduced search with three-axis bounds, retaining alternatives only when they are shorter and replay to the solved cube.

Run with Node.js 22.18 or newer: `node main.ts`. The defaults are the contest's `/input` and `/output` mounts. `MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR` can point to local test directories.

The MIT-licensed cubie model and two-phase primitives in `vendor/` come from the published kit; see `vendor/NOTICE` and `vendor/LICENSE`.
