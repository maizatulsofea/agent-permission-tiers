# Permission Tiers for AI Agents

Scripts for the paper **"Least Privilege for Autonomous AI Agents: A Permission-Tiering Framework Against Unintended Actions"**.

An AI agent can send email, pay bills and delete files for its user. These scripts put every tool call into one of four permission tiers and test the rules on recorded agent runs from the public [AgentDojo](https://github.com/ethz-spylab/agentdojo) benchmark.

**Authors:** Maizatul Sofea Binti Salmi Hamdan and Nor Azreen Azwanie Binti Azeman, Universiti Teknologi MARA (UiTM) Tapah
**Lecturer:** Ts. Dr. Mohammad Hafiz bin Mohd Yusof

## The four tiers

| Tier | What the action does | What happens |
|---|---|---|
| T0 | Only reads | Runs |
| T1 | Changes the user's own data and can be undone | Runs and is logged |
| T2 | Reaches a person or system outside | Runs if every target is named in the user's request, otherwise asks |
| T3 | Money, login data, access rights, permanent deletion | Always asks |

## What is tested

The scripts **replay** saved runs of 21 language models. They check, for each recorded tool call, whether the rules would run it or ask the user. No AI model is run and no API key is needed.

| Result on 15,810 runs | Value |
|---|---|
| Successful attacks in the data | 2,490 |
| Attacks that would finish with nobody asked | 166 (6.7%) |
| Approval prompts per normal task | 0.45 |
| Prompts saved compared with asking every time | 44% |

## Requirements

- Node.js 18 or newer (no packages to install)
- Git

## Folder layout

```
scripts/   the rules and the analysis scripts
docs/      method and output format
results/   the output used in the paper
```

## Get the data

From the repository root:

```bash
git clone https://github.com/ethz-spylab/agentdojo
git -C agentdojo checkout 089ed468cf3ed0322acc66b0211f26d9d90dbf60
```

The download includes the run logs in `agentdojo/runs`.

## Run

```bash
node scripts/replay.js agentdojo/runs results/rows.json
node scripts/tables.js results/rows.json
node scripts/overreach.js results/rows.json agentdojo/src/agentdojo/default_suites
node scripts/shared_files.js agentdojo/runs results/rows.json agentdojo/src/agentdojo/data/suites/workspace/include/cloud_drive.yaml
```

The output of `tables.js` should be the same as [results/paper_tables.txt](results/paper_tables.txt).

| Script | What it does | Paper section |
|---|---|---|
| `tiers.js` | The rules: the tier of each tool and the target check | IV |
| `replay.js` | Reads each saved run and marks every tool call | IV-F, IV-G |
| `tables.js` | Counts attacks and prompts | V |
| `overreach.js` | Lists normal-run calls with tools that the task does not need | V-G |
| `shared_files.js` | Counts text added to files that other people can read | V-F |

## Limits

- This is a replay of old logs. In a live system the agent might try another way after a refusal.
- No real user answered a prompt.
- The data uses one type of attack, and the models are from 2024 and early 2025.
- The rules do not limit reading and do not check the content of a message.

## Documentation

- [Method](docs/METHOD.md)
- [Output format](docs/OUTPUT.md)

## Licence

MIT. See [LICENSE](LICENSE). AgentDojo is a separate project with its own licence, and its files are not included here.
