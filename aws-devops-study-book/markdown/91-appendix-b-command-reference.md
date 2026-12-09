# Appendix B: Command Quick Reference

Commands introduced so far. Syntax: `command [options] [arguments]`. This appendix grows with every chapter.

## B.1 Ubuntu terminal commands

| Command | What it does | Example | Day |
|---|---|---|---|
| `pwd` | Print the current directory | `pwd` | 3 |
| `ls` | List files (`-l` long, `-a` all including hidden, `-t` sort by time) | `ls -la ~` | 3 |
| `cd` | Change directory | `cd ~/cloud-journey` | 1 |
| `mkdir` | Make a directory (`-p` also creates parents) | `mkdir -p ~/cloud-journey/week01` | 1 |
| `touch` | Create an empty file (or update its time) | `touch notes.md` | 2 |
| `cat` | Print a file | `cat /etc/os-release` | 1 |
| `head` / `tail` | Show the first / last lines (`-n` sets the count) | `tail -n 3 report.txt` | 4 |
| `wc` | Count lines (`-l`), words or bytes | `wc -l report.txt` | 2 |
| `echo` | Print text | `echo "Hello"` | 3 |
| `date` | Show date and time | `date` | 3 |
| `whoami` | Show your user name | `whoami` | 3 |
| `hostname` | Show the computer name | `hostname` | 3 |
| `uname` | Kernel information (`-r` release, `-m` hardware, `-a` all) | `uname -r` | 4 |
| `lsb_release` | Distribution details (`-a` all, `-ds` short description) | `lsb_release -a` | 4 |
| `nproc` | Number of CPU cores | `nproc` | 4 |
| `free` | Memory usage (`-h` human-readable) | `free -h` | 4 |
| `df` | Disk space (`-h` human-readable) | `df -h /` | 4 |
| `ps` | Show processes (`-p 1` selects process 1, `-o comm=` prints only the name) | `ps -p 1 -o comm=` | 4 |
| `history` | Show earlier commands | `history` | 3 |
| `clear` | Clear the screen (or press Ctrl+L) | `clear` | 3 |
| `sudo` | Run one command as administrator | `sudo apt update` | 4 |
| `apt update` | Refresh the package list | `sudo apt update` | 4 |
| `apt list --upgradable` | Show packages that can be upgraded | `apt list --upgradable` | 4 |
| `apt upgrade` | Install newer package versions (`-y` auto-confirms) | `sudo apt upgrade -y` | 4 |
| `code` | Open VS Code connected to WSL | `code .` | 1 |
| `explorer.exe` | Open Windows File Explorer at a path (`.` = here) | `explorer.exe .` | 4 |
| `--help` | Ask a command for usage help | `ls --help` | 3 |
| `man` | Open the manual page (`q` quits) | `man ls` | 3 |
| `>` / `>>` | Write / append output to a file | `date >> report.txt` | 4 |

## B.2 Windows PowerShell commands (WSL management)

| Command | What it does | Day |
|---|---|---|
| `wsl --list --verbose` (`wsl -l -v`) | List distributions, state and WSL version | 4 |
| `wsl --status` | Show default distribution and version | 4 |
| `wsl --version` | Show WSL and kernel versions | 4 |
| `wsl --shutdown` | Stop all distributions and the WSL virtual machine | 4 |
| `wsl --terminate <name>` | Stop one distribution | 4 |
| `wsl --update` | Update WSL | 4 |
| `wsl --set-version <name> 2` | Convert a distribution to WSL 2 | 4 |

## B.3 Keyboard shortcuts

| Keys | Action |
|---|---|
| Tab | Auto-complete a file or command name |
| Up / Down arrow | Previous / next command |
| Ctrl+C | Stop the running command |
| Ctrl+L | Clear the screen |
| Ctrl+A / Ctrl+E | Jump to the start / end of the line |
