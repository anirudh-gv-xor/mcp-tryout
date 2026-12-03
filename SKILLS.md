---
name: fix-express-crud-pr
description: 'Independently audit a file for bugs, fix all discovered issues, verify the changes, commit to a feature branch, open a pull request targeting main, and report findings. Use when asked to review/fix bugs in a file, commit the fixes, and create a PR to main.'
---

# Audit, Fix Bugs, and Open PR to Main

## Prerequisites
- Git repository initialized with a `main` branch and a configured remote (`git status`, `git remote -v`).
- GitHub CLI (`gh`) installed and authenticated (`gh auth status`) to create pull requests.
- Node.js runtime available for syntax and runtime verification.

## Step-by-Step Workflow

### 1. Audit the Target File
- Read the target file specified by the user (or ask/locate the main entry file if not provided).
- Perform a thorough, independent code audit covering:
  - Middleware and execution order
  - Request parsing, type handling, and input validation
  - State mutation, edge cases, and error handling
  - Control flow (missing early returns, unreachable code, unhandled failures)
  - HTTP semantics and status codes
- Record every bug found along with its root cause and affected line(s) so you can include them in the PR description and final summary.

### 2. Fix All Discovered Bugs
- Update the target file to resolve every issue identified during the audit without changing the intended public API or introducing unnecessary dependencies.
- Keep the code clean, readable, and consistent with the project's existing style.

### 3. Verify the Fixes
- Run a syntax check (`node --check <target-file>`).
- Exercise the application's endpoints or logic locally (for example, starting the server temporarily and running test requests covering happy paths and edge cases, then stopping the temporary process) to confirm all fixes work and no regressions were introduced.

### 4. Branch, Commit, Push, and Raise PR to `main`
- Sync `main` and create a descriptive feature branch:
  ```bash
  git checkout main
  git pull origin main
  git checkout -b fix/<short-descriptive-slug>
  ```
- Stage and commit only the intended changes:
  ```bash
  git add <target-file>
  git commit -m "fix: resolve bugs identified in <target-file>"
  ```
- Push the branch and open a pull request targeting `main` with a dynamically generated summary of the bugs found and fixed:
  ```bash
  git push -u origin fix/<short-descriptive-slug>
  gh pr create --base main --head fix/<short-descriptive-slug> --title "Fix bugs in <target-file>" --body "## Summary of Bugs Found & Fixed
  <bulleted list of each discovered bug, its cause, and how it was resolved>

  ## Verification
  - Syntax check passed
  - Runtime behavior verified across normal and edge-case inputs"
  ```

### 5. Report Back to the User
- Provide a clear breakdown of:
  1. Each bug discovered (what was broken and why)
  2. How each bug was fixed
  3. The branch name, commit hash, and clickable PR URL