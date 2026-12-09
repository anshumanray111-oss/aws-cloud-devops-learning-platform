# Chapter 4: Bash Scripting

Practice scripts run in local Ubuntu and use no cloud credentials.

## 4.1 Day 13: Bash scripting basics: variables, input, conditions

### Objectives and concepts

A script is a repeatable sequence of commands. A variable can hold a string, and command substitution captures program output. A condition tests a value or file, then chooses a branch. "$1" reads the first positional argument. Quote variable expansions to preserve names containing spaces. An exit status is how a calling program learns success or failure.

### Hands-on

```bash
lab=$(mktemp -d "$HOME/aws-day13.XXXXXX")
cd "$lab"
cat > check-file.sh <<'SCRIPT'
#!/usr/bin/env bash
target=${1:-}
if [ -z "$target" ]; then
  echo 'Usage: bash check-file.sh FILE'
  exit 2
fi
if [ -f "$target" ]; then
  printf 'Found: %s\n' "$target"
else
  printf 'Missing: %s\n' "$target"
  exit 1
fi
SCRIPT
printf '%s\n' 'practice' > 'report test.txt'
bash -n check-file.sh
bash check-file.sh 'report test.txt'
echo $?
bash check-file.sh absent.txt
echo $?
```

Expected: Found with exit 0, then Missing with exit 1. bash -n validates syntax without running commands. No arguments should return usage and status 2.

**Troubleshooting:** If you see an unexpected EOF, inspect the closing SCRIPT delimiter (left aligned, on a line by itself). A shell test needs spaces around brackets. Use bash -n before running revised scripts. Never insert access keys into scripts.

**Resource:** [GNU Bash conditional constructs](https://www.gnu.org/software/bash/manual/html_node/Conditional-Constructs.html).

## 4.2 Day 14: Bash loops, functions and Linux consolidation

### Objectives and concepts

A loop repeats a command across items. A function groups related commands. A scheduled job can run a script at a specific time. Cron has five time fields followed by its command: minute, hour, day of month, month and day of week. WSL may not be running continuously, so a scheduled task cannot be assumed to run. Practice by manually invoking a script before considering a schedule.

### Mini-project: system report and backup

```bash
lab=$(mktemp -d "$HOME/aws-day14.XXXXXX")
cd "$lab"
cat > report.sh <<'SCRIPT'
#!/usr/bin/env bash
set -eu
section() { printf '\n[%s]\n' "$1"; }
{
  section 'System'
  uname -s
  section 'Memory'
  free -h
  section 'Disk'
  df -h "$HOME"
} > system-report.txt
mkdir -p backups
for file in system-report.txt; do
  cp "$file" "backups/$file"
done
cmp system-report.txt backups/system-report.txt
printf 'Report and backup verified\n'
SCRIPT
bash -n report.sh
bash report.sh
cat system-report.txt
ls -l backups
```

Expected: the script prints successful verification and produces matching report and backup files. Their numbers vary by machine. Run it twice inside the unique folder and observe how the report is replaced while the backup matches. Think about how dated backups would retain earlier versions.

A possible schedule for a report each day at 09:00 is `0 9 * * * /absolute/path/to/report.sh`, but this sample script depends on the current working directory. To schedule it safely in future, modify it to select an explicit directory and log output, and verify the scheduler is available. Do not install a scheduled job during this exercise.

**Troubleshooting:** If free or df fails, record which command failed. If cmp fails, check copy paths. Ensure a script with set -e can fail clearly before accepting its evidence.

**Week 2 revision:** Explain a 640 mode, inspect your user and a process, describe apt simulation, and demonstrate the report and backup. Take the weekly assessment in the app. Keep only safe practice evidence.

**Resource:** [GNU Bash shell functions](https://www.gnu.org/software/bash/manual/html_node/Shell-Functions.html).
