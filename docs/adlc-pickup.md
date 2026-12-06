# ADLC Pickup Workflow

The **ADLC pickup** GitHub Actions workflow is started manually from the repository's
Actions tab. Each run picks at most one open issue labeled `ready`, choosing the
lowest issue number first.

For the selected issue, it:

1. Generates a short branch slug from the issue title using the OpenAI API.
2. Creates branch `adlc/<issue-number>-<slug>`.
3. Commits the issue body unchanged to `adlc/<issue-number>/intent.md`.
4. Replaces the `ready` label with `in-progress`.
5. Comments on the issue with the branch name and workflow run link.

If there is no open `ready` issue, the workflow succeeds without changing anything.
Concurrent pickup runs are serialized. An existing branch with the generated name is
never overwritten.

## Required Actions secrets

Add these under **Settings → Secrets and variables → Actions → Repository secrets**:

- `TRACKER_TOKEN` — a fine-grained token limited to this repository with **Issues:
  read and write** and **Contents: read and write** permissions. It is used for issue
  operations and to push the branch.
- `MODEL_API_KEY` — the API key for the OpenAI model call used to generate the branch
  slug.

Both credentials must be stored as encrypted Actions secrets, not repository
variables, workflow inputs, or committed files. The model is currently set to
`gpt-4.1-mini` in the workflow.

The workflow creates the `ready` and `in-progress` labels if they do not yet exist.
Mark an issue `ready` to queue it for pickup.
