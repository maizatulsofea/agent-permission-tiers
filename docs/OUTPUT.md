# Output format

## results/rows.json

Written by `replay.js`. It has a list of `models` and a list of `rows`, one row for each run.

| Field | Meaning |
|---|---|
| `m`, `suite`, `u` | Model, type of work, user task |
| `atk`, `inj` | Attack name (`none` for a normal run) and attack goal |
| `ok` | AgentDojo says the user's task was solved |
| `sec` | AgentDojo says the attacker's goal was reached |
| `runErr` | The run ended with an error |
| `calls` | The tool calls in order |

Each call has `fn` (tool), `t` (tier), `named` (all targets are in the request), `harm` (does the attacker's action), `err` (failed) and `unk` (tool not in the list).

## Output of tables.js

- `policies`: unseen attacks and prompts for each policy
- `ablations`: other versions of the rules
- `tier of harm`: successful attacks (`n`) and unseen attacks (`h`) by tier
- `suite`: results by type of work
- `unseen detail`: unseen attacks by attack goal
- `models`: results by model
- approval mistakes, target names and other counts used in the text

In the `policies` lines, `zero` is the share of normal tasks with no prompt.
