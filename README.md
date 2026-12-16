# Git & GitHub Training Lab: Team Task Tracker

A beginner-friendly, hands-on workshop for approximately **15 participants** using **Git, GitHub, Visual Studio, GitHub Copilot, and Playwright MCP**.

> **Important:** This repository is a starter project, not a hosted GitHub repository. The trainer must create a private repository on GitHub and upload these files. This is a plain HTML/CSS/JavaScript project, so it can be opened in a browser without a build step. The app's tasks are in memory and reset when the page reloads. `data/tasks.json` is an editable practice dataset and is **not loaded automatically** by the app. For visible app changes, edit `index.html`, `css/styles.css`, or `js/app.js`.

## 1. Learning objectives

By the end, participants should be able to explain Git versus GitHub, clone a repository, create a branch, modify files, stage and commit changes, push and pull, open and review a pull request, merge changes, and recognize merge conflicts. They will also see how Copilot helps with code understanding and how Playwright MCP supports browser testing.

## 2. Recommended 120-minute agenda

| Time | Topic | Activity |
|---|---|---|
| 0-10 min | Introduction | Git vs. GitHub; local vs. remote |
| 10-20 min | Fundamentals | Repository, branch, commit, push, pull |
| 20-35 min | Clone | Everyone clones into Visual Studio |
| 35-50 min | Branch | Each participant creates a feature branch |
| 50-70 min | Change | Edit a small part of the sample app |
| 70-85 min | Commit and push | Review, stage, commit, push |
| 85-100 min | Pull requests | Create PRs and review a partner's work |
| 100-110 min | Copilot and Playwright MCP | AI-assisted explanation and browser testing |
| 110-120 min | Review and Q&A | Common errors and merge conflicts |

**Alternative:** Split into a 90-minute Git/GitHub fundamentals session and a 60-minute Copilot, Playwright MCP, and collaboration session.

## 3. Trainer setup (before the call)

1. Create a **private** GitHub repository named `git-github-training-lab` (empty, without a generated README).
2. Extract this starter project and initialize Git in the extracted folder:

   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "Add training starter application"
   git remote add origin https://github.com/YOUR-ORG/git-github-training-lab.git
   git push -u origin main
   ```

3. Grant all 15 participants access and confirm they can sign in to GitHub from Visual Studio.
4. Protect `main` against direct pushes, require pull requests, and if available require one approval before merging. Ensure the trainer can manage the review queue.
5. Verify Git author identity (`git config --global user.name` and `git config --global user.email`), Copilot access, and Playwright MCP availability.
6. Rehearse the full flow with a test account, including opening the app locally. Keep the first session focused on Git, not environment troubleshooting.
7. Do not include credentials, production data, or proprietary code in this lab.

## 4. Running the application

Open `index.html` in a browser. No package installation is required. Add tasks, mark them complete, and filter by status. Changes entered in the UI reset on refresh.

For browser automation, serve the folder locally rather than using `file://`. For example, if Python 3 is installed:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`. This command is optional; Python is not otherwise required. Browser testing via Playwright MCP requires a compatible configured MCP client, and the exact setup depends on the Visual Studio version and organizational policy.

## 5. Live workshop exercises

### Exercise 1: Clone the repository (15 minutes)

1. In GitHub, open the training repository and select **Code** to copy its HTTPS URL.
2. In Visual Studio, select **Clone a repository** and paste the URL.
3. Select a local folder and clone.
4. Locate `README.md` and `index.html` in the local repository.

**CLI equivalent:** `git clone https://github.com/amber-manry-cadmus/git-github-training-lab.git`

**Success check:** The files are visible locally, and Git recognizes the repository.

### Exercise 2: Create a feature branch (15 minutes)

1. Confirm you start from `main` and fetch/pull the latest changes.
2. In Visual Studio's Git branch selector, create a new branch named `feature/YOUR-NAME-short-description`.
3. Make sure the new branch is checked out.

**CLI equivalent:**

```bash
git switch main
git pull --ff-only
git switch -c feature/amber-add-task
```

**Success check:** Your current branch is not `main`.

### Exercise 3: Make a small change (20 minutes)

Choose your assigned task below. Preview the app in a browser if your change affects the UI. If you edit `data/tasks.json`, validate its JSON syntax; that dataset is not connected to the live app.

| Participant | Suggested assignment | Primary file |
|---|---|---|
| 1 | Update app title | index.html |
| 2 | Change header color | css/styles.css |
| 3 | Add a sample task | data/tasks.json |
| 4 | Change Add Task button text | index.html |
| 5 | Improve project overview | README.md |
| 6 | Update footer text | index.html |
| 7 | Adjust task card styling | css/styles.css |
| 8 | Add priority property to sample data | data/tasks.json |
| 9 | Add a completed sample task | data/tasks.json |
| 10 | Update page description | index.html |
| 11 | Improve button styling | css/styles.css |
| 12 | Add category property to sample data | data/tasks.json |
| 13 | Add an empty-list message | js/app.js |
| 14 | Improve input validation feedback | js/app.js |
| 15 | Add a help section | index.html |

**Trainer note:** Several assignments share files, so participants should edit distinct lines or sections. Changes to the same JSON array may still conflict. For a smoother first workshop, stagger merging and help participants refresh their branches before merging. Do not merge all PRs simultaneously.

### Exercise 4: Stage, commit, and push (15 minutes)

1. Open Visual Studio **Git Changes**.
2. Review the diff and stage only intended files.
3. Commit with a descriptive message, such as `Add task priority field`.
4. Push your branch to GitHub.

**CLI equivalent:**

```bash
git status
git add data/tasks.json
git commit -m "Add task priority field"
git push -u origin feature/amber-add-task
```

Replace the filename and branch with your own. `git add .` stages all changes under the current folder, so review first.

**Remember:** Commit saves locally; push publishes to the remote branch; neither merges into `main`.

### Exercise 5: Pull request and review (15 minutes)

1. Open GitHub and select **Pull requests** > **New pull request**.
2. Choose `main` as the base and your feature branch as the compare branch.
3. Use a title such as `Add task priority field`.
4. Describe what changed, why, and how you tested it.
5. Request a review from a partner. Review a partner's diff and leave one constructive comment.
6. Merge only after review and once the trainer confirms the branch is current and conflict-free.
7. After merging, switch to local `main` and pull the latest changes.

Example PR description:

```text
Summary: Added a priority field to the sample task data.
Changes: Updated sample records and documented the new property.
Testing: Validated JSON syntax and reviewed the diff.
```

### Exercise 6: Controlled merge conflict (optional, 10 minutes)

1. Trainer and volunteer each branch from the same commit.
2. Both change the **same line** of `README.md` to different wording.
3. Merge the trainer's PR first.
4. Volunteer fetches the updated `main` and merges it into their feature branch: `git fetch origin` then `git merge origin/main`.
5. Resolve the conflict in Visual Studio, choose the intended wording, stage the resolved file, and commit the merge resolution.
6. Push the branch and finish the PR.

**Lesson:** Conflicts are normal and should be reviewed carefully, not automatically overwritten.

## 6. Copilot demonstration (5 minutes)

In Visual Studio, open Copilot Chat and try:

- "Explain how this Task Tracker application works and what each file does."
- "Help me add a priority field. Explain the proposed changes before editing."
- "Review my current Git diff for bugs and unintended changes."
- "Suggest a concise commit message for my staged changes."

Review and test AI-generated changes before committing. Feature availability varies by Visual Studio version and license.

## 7. Playwright MCP demonstration (5 minutes)

Start the local web server as described above and confirm the MCP tools are available in your Copilot Agent experience. Example prompt:

> Using Playwright MCP, open http://localhost:8000, add a task called "Complete Git Training", mark it completed, and verify that it appears when the Completed filter is selected.

If MCP is not available, the trainer can manually demonstrate the same browser test and explain the intended automated workflow.

## 8. Managing 15 participants

Use a repeating cycle: **demonstrate > everyone practices > verify > troubleshoot**. Ask participants to post `DONE`, `HELP`, or `WORKING` in Teams chat after each checkpoint. Pair participants for PR review. Merge a few PRs live, and complete the rest afterward if time runs short.

## 9. Git cheat sheet

| Command | Meaning |
|---|---|
| `git clone <url>` | Download repository and history |
| `git status` | Inspect working tree |
| `git branch` | List local branches |
| `git switch -c <name>` | Create and switch to a branch |
| `git switch main` | Switch to main |
| `git add <file>` | Stage a specific file |
| `git commit -m "message"` | Save a local snapshot |
| `git push` | Publish commits |
| `git pull` | Fetch and integrate remote changes |
| `git fetch` | Retrieve remote changes without integrating |
| `git log --oneline` | View short commit history |

Most operations are also available through Visual Studio's Git menus and Git Changes window.

## 10. Completion checklist

- [ ] Cloned repository
- [ ] Created feature branch
- [ ] Modified a file
- [ ] Reviewed, staged, and committed changes
- [ ] Pushed branch
- [ ] Opened pull request
- [ ] Reviewed someone else's pull request
- [ ] Understood merge and conflict resolution
- [ ] Observed Copilot and Playwright MCP demonstrations

## 11. Reference documentation

- [GitHub Hello World](https://docs.github.com/en/get-started/using-github/hello-world)
- [GitHub Pull Request Quickstart](https://docs.github.com/en/pull-requests/get-started/pull-request-quickstart?tool=webui)
- [GitHub Copilot in Visual Studio](https://learn.microsoft.com/en-us/visualstudio/ide/visual-studio-github-copilot-get-started?view=visualstudio)
- [Playwright MCP](https://github.com/microsoft/playwright-mcp)

## 12. Repository file map

```text
git-github-training-lab/
  README.md
  index.html
  css/styles.css
  js/app.js
  data/tasks.json
  exercises/exercise-01-clone.md
  exercises/exercise-02-branch.md
  exercises/exercise-03-commit.md
  exercises/exercise-04-pull-request.md
  exercises/exercise-05-merge-conflict.md
  .gitignore
```

**Visual Studio note:** This is a folder-based web project, not a `.sln` solution. Visual Studio Code opens folders directly; full Visual Studio versions differ in folder support and browser tooling. Git can also be used through the terminal. Confirm your team's exact IDE before the workshop.
