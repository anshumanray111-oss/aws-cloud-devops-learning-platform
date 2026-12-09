# Chapter 7: Git and GitHub

Days 26–28 · 60 minutes a day. Required exercises can be completed locally or as documented design exercises. Optional cloud deployment is the learner's choice.

## 7.1 Day 26: Git fundamentals: init, add, commit, log

### Learning objectives

Understand the working tree, staging area and commit history.

### Concepts

Git stores snapshots in a repository. git add stages selected changes; git commit records the staged snapshot; git status compares working, staged and committed state. A local repo does not automatically publish data. Set sample identity only inside the practice repo.

### Real-world example

Record a README change, then inspect its history and diff.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Create a fresh directory. 2. Initialize Git, set local example identity, write README, stage and commit. 3. Append another line, inspect diff, then commit again.

```text
lab=$(mktemp -d "$HOME/git26.XXXXXX")
cd "$lab"
git init -b main
git config user.name 'Practice Learner'
git config user.email 'learner@example.invalid'
printf '# Practice\n' > README.md
git add README.md
git commit -m 'Add README'
printf 'Local test\n' >> README.md
git diff
git add README.md
git commit -m 'Document test'
git log --oneline
```

### Expected result

Two local commits and clean status.

### Troubleshooting and cleanup

If Git is missing, follow official installation instructions. Never use git add . in an unfamiliar repo; inspect git status first.

### Free resource

[Official or free reference](https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository)

### Revision

What does git add do?

Which command shows unstaged changes?

Take the interactive daily quiz and explicitly save your own study record.

## 7.2 Day 27: Git branches, GitHub repositories and collaboration

### Learning objectives

Create branches, resolve a merge conflict and describe pull requests.

### Concepts

A branch points to a commit and can diverge from main. Merging combines history. When two edits overlap, Git may require a human to resolve a conflict. A GitHub pull request proposes a change and permits review before merge. Do not push private data.

### Real-world example

Two contributors change the same line in a configuration file; resolution selects the correct result intentionally.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. In a fresh repo create a base config and commit. 2. On feature change the line and commit. 3. On main change the same line and commit. 4. Merge feature, inspect conflict; choose a resolved value, stage and commit.

```text
lab=$(mktemp -d "$HOME/git27.XXXXXX")
cd "$lab"
git init -b main
git config user.name Learner
git config user.email learner@example.invalid
echo base > config.txt
git add config.txt && git commit -m base
git switch -c feature
echo feature > config.txt
git commit -am feature
git switch main
echo main > config.txt
git commit -am main
git merge feature
# Resolve after inspecting conflict:
echo resolved > config.txt
git add config.txt && git commit -m 'Resolve conflict'
```

### Expected result

A merge commit; git status is clean. GitHub exercise: draft a PR description locally.

### Troubleshooting and cleanup

If merge cannot start, check status. git merge --abort is appropriate while a merge is pending if you decide to abandon the lab merge.

### Free resource

[Official or free reference](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging)

### Revision

What does a pull request propose?

What should you do after a conflict?

Take the interactive daily quiz and explicitly save your own study record.

## 7.3 Day 28: Basic automation project (Python + Git + GitHub)

### Learning objectives

Combine Python, tests and Git into your first automation project.

### Concepts

A small automation tool has input, deterministic logic, output and tests. Tests turn assumptions into repeatable checks. README instructions help another person reproduce your work. Exclude virtual environments, secrets and generated sensitive data from version control.

### Real-world example

Count running mock services and test an empty inventory and a mixed inventory.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Create a new Git repo and save tool.py and test_tool.py using the two sections below. 2. Run python3 -m unittest -v. 3. Add README, .gitignore containing .venv and __pycache__, then commit explicit files. 4. Draft a GitHub project description; optional public publication only with sanitized data.

```python
# tool.py
def count_running(items):
    return sum(x=='running' for x in items)
# test_tool.py
import unittest
from tool import count_running
class InventoryTest(unittest.TestCase):
    def test_mixed(self):
        self.assertEqual(count_running(['running','stopped']),1)
    def test_empty(self):
        self.assertEqual(count_running([]),0)
```

### Expected result

Two tests pass. Save the two labeled code sections in separate files.

### Troubleshooting and cleanup

If import fails, ensure both files are in the same directory. Use git status before committing. No cloud credentials are used.

### Free resource

[Official or free reference](https://docs.python.org/3/library/unittest.html)

### Revision

What should an empty inventory return?

What should .gitignore exclude?

Take the interactive daily quiz and explicitly save your own study record.
