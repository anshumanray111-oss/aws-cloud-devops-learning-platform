# Chapter 2: The Linux Shell, File System and File Management

This chapter uses only a private practice directory in Ubuntu on WSL. No AWS account, administrator access, or paid resource is required. Work in the Ubuntu terminal, not PowerShell. Day 4's environment checks should already have succeeded.

## 2.1 Day 5: The terminal and the shell

### Learning objectives

- Distinguish the terminal window, shell and operating system.
- Interpret command, options, arguments and exit status.
- Use help and understand variables and quoting.

### Concepts and example

A terminal displays text and sends keystrokes. Bash is the shell that interprets a command and starts programs. Linux manages their execution. In `ls -l /tmp`, `ls` is the program, `-l` selects detailed output and `/tmp` is the directory argument. Options usually start with a hyphen. Arguments containing spaces need quotes so Bash treats the path as one argument.

A variable stores a shell value. Environment variables are values inherited by child processes after export. A cloud engineer uses them for settings such as a deployment region. Never print or store real secrets in course notes.

```bash
echo "$SHELL"
printf '%s\n' "$HOME"
type cd
ls --help | head -n 8
help cd
COURSE_REGION=example-region
export COURSE_REGION
printf '%s\n' "$COURSE_REGION"
```

`type` distinguishes built-ins from external commands. `help` documents built-ins, while many external tools support `--help`. `head` limits the first eight lines. An exit status of 0 normally indicates successful execution. Inspect it immediately after a command using `echo $?`.

### Practical lab

Run the commands above. Then try `ls /path-that-does-not-exist` and immediately run `echo $?`. Expect a "No such file or directory" message and a nonzero status. Run `pwd` and then `echo $?`, expecting 0.

Compare `printf '%s\n' "$HOME"` with `printf '%s\n' '$HOME'`. Double quotes expand the value, single quotes preserve the literal text.

**Troubleshooting:** If Bash reports "command not found", confirm spelling and `type command`. If your prompt starts with PS, open Ubuntu first. Do not use sudo to fix a missing command blindly.

**Resource:** [GNU Bash manual](https://www.gnu.org/software/bash/manual/bash.html) (shell operation and quoting).

**Revision:** Explain shell vs terminal, why quotes matter and what an exit status tells an automation script.

## 2.2 Day 6: File system layout and navigation

### Learning objectives

- Explain root, home and common Linux directories.
- Navigate using absolute and relative paths.
- Identify hidden files and distinguish WSL's Linux home from Windows drives.

### Concepts and example

Linux organizes files as a tree rooted at `/`. Your home directory is usually under `/home`. `/etc` holds configuration, `/var/log` commonly holds logs, and `/tmp` is for temporary data. Use `~` for your home. In WSL the Windows C drive is often mounted at `/mnt/c`. For Linux tool practice use your Linux home to avoid mixing Windows and Linux file permissions.

An absolute path begins with / and uniquely describes a location. A relative path starts from your current working directory. `.` means current directory, `..` means parent. Hidden filenames begin with a dot. `ls -a` includes them.

### Practical lab

Create a unique private practice directory and display its path. A fresh directory avoids accidentally overwriting earlier study files.

```bash
cd "$HOME"
lab=$(mktemp -d "$HOME/aws-day06.XXXXXX")
mkdir "$lab/notes" "$lab/labs"
touch "$lab/.practice"
cd "$lab"
pwd
ls -a
cd notes
pwd
cd ..
cd labs
pwd
```

Expected: three paths under your unique `aws-day06` directory, with `.practice`, `notes`, and `labs` visible in the listing. Write down the path shown by `pwd` so you can return later.

**Troubleshooting:** A space in a path requires quotes. If a relative path fails, run `pwd` and `ls -a` first. If you cannot create a directory in a system location, return home rather than escalating privileges.

**Cleanup:** Keep the folder as evidence or remove only the empty practice directories and known marker after confirming `pwd`. No AWS resources are created.

**Resource:** [Ubuntu command-line tutorial](https://ubuntu.com/tutorials/command-line-for-beginners).

**Revision:** Explain why `cd /etc` works from anywhere and `cd notes` depends on the current location.

## 2.3 Day 7: Creating, copying, moving and deleting files and directories

### Learning objectives

- Create empty directories and files, copy a file and rename it.
- Understand source and destination order.
- Remove only known practice files and verify results.

### Concepts and example

Cloud engineers organize deployment configuration, reports and application files. `mkdir` makes a directory, `touch` creates an empty file (or updates an existing timestamp), `cp` copies, and `mv` moves or renames. Copying a configuration before editing preserves the original. The shell does not provide a universal recycle bin for `rm`. Confirm the target with `ls`; do not use recursive forced deletion for this activity.

### Practical lab

```bash
cd "$HOME"
lab=$(mktemp -d "$HOME/aws-day07.XXXXXX")
cd "$lab"
mkdir notes backups
printf '%s\n' 'Linux practice report' > notes/report.txt
cp -i notes/report.txt backups/report-copy.txt
mv -i notes/report.txt notes/today.txt
ls -l notes backups
cmp notes/today.txt backups/report-copy.txt
echo $?
touch scratch.txt
ls -l scratch.txt
rm -i scratch.txt
ls -a
```

Expected: `notes/today.txt` and `backups/report-copy.txt` contain identical text; `cmp` exits 0. When asked to delete scratch.txt, inspect the name and answer yes. The listing no longer shows that file. Keep the two reports as evidence.

**Troubleshooting:** If a destination exists, answer no to the overwrite prompt and inspect the file. If `cmp` returns 1, compare contents. `rmdir` removes only an empty directory.

### Week 1 revision

Draw a cloud service example and label provider vs customer responsibilities. In Ubuntu, show the current directory, create a working folder, make a copy of a report and explain how you verified equality. If Ubuntu is unavailable, review the steps on paper and complete verification after setup. Take the Week 1 assessment in the app.

**Resource:** [GNU coreutils manual](https://www.gnu.org/software/coreutils/manual/html_node/).

## 2.4 Day 8: Viewing and searching text, pipes and redirection

### Learning objectives

- View selected parts of a text file with cat, less, head and tail.
- Filter content with grep and locate files using find.
- Explain pipes, overwrite redirection and append redirection.

### Concepts and example

A service log may contain thousands of entries. `tail` shows recent lines, `head` shows the beginning, `grep` selects text matching a pattern and `find` searches paths. A pipe sends standard output of one process into the next. `>` overwrites a file, `>>` appends to it. They are shell syntax, so take special care not to redirect into the input file.

### Practical lab

```bash
lab=$(mktemp -d "$HOME/aws-day08.XXXXXX")
cd "$lab"
printf '%s\n' 'INFO started' 'ERROR timeout' 'INFO retry' 'ERROR denied' > app.log
cat app.log
head -n 1 app.log
tail -n 2 app.log
grep -n ERROR app.log
grep ERROR app.log | wc -l
find . -type f -name '*.log'
grep ERROR app.log > errors.txt
printf '%s\n' 'Review complete' >> errors.txt
cat errors.txt
```

Expected: the error count is 2, find shows ./app.log, and errors.txt contains two errors followed by Review complete. For an interactive reader run `less app.log`, press q to quit.

**Troubleshooting:** grep exit status 1 means no match, while status 2 indicates an error. Quote wildcard arguments to find so Bash does not expand them first. A redirected output file must be different from the input. Retain your local evidence; no cloud resources were used.

**Resource:** [GNU grep manual](https://www.gnu.org/software/grep/manual/grep.html).
