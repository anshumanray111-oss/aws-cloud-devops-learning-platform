# Chapter 3: Linux Administration

All activities use local Ubuntu/WSL. Avoid changing services, user accounts or system files on a shared machine. The demonstrations use your own files and processes.

## 3.1 Day 9: File permissions and ownership

### Objectives and concepts

Read the owner, group and other permission bits displayed by `ls -l`. r means read, w means write and x means execute. On directories, x allows traversal. A mode of 640 grants the owner read/write, the group read, and others no permission (4+2=6, 4=4, 0=0). `chmod` changes permission bits; ownership determines which user or group the bits apply to.

A configuration containing sensitive data should have narrowly scoped access. Use least privilege. Avoid recursive permission changes and world-writable modes.

### Hands-on

```bash
lab=$(mktemp -d "$HOME/aws-day09.XXXXXX")
cd "$lab"
printf '%s\n' 'sample setting' > config.txt
chmod 600 config.txt
ls -l config.txt
stat -c '%a %U %G' config.txt
chmod g+r config.txt
stat -c '%a' config.txt
```

Expected modes: 600 and then 640. The owner should be your current Ubuntu user. `chown` changes owners and usually requires privilege for another owner; `chgrp` sets the group subject to permission. Inspect ownership rather than changing a system file.

If permission is denied, check directory access and ownership. Do not run chmod 777 as a general fix. Keep the sample file or discard it after inspecting the target.

**Resource:** [GNU file permissions](https://www.gnu.org/software/coreutils/manual/html_node/File-permissions.html).

## 3.2 Day 10: Users and groups

### Objectives and concepts

Identify the active account and group membership. Linux uses numeric UIDs and GIDs internally; user and group names make them easier to understand. A group grants a shared set of permissions across selected files. Root has broad privileges, whereas normal accounts restrict damage from mistakes. A system account may run a service without interactive login.

### Hands-on

```bash
whoami
id
groups
getent passwd "$(whoami)"
getent group "$(id -gn)"
```

Expected: your username, UID, GID and groups, plus an account record with home directory and shell. The password field is normally a placeholder. Do not read or share restricted authentication files. Draw a table of a fictional deployment user, application group and administrator; explain who should be able to read a deployment artifact.

If getent returns nothing, verify the group name with id. Avoid creating or deleting users in this lab. No cleanup is needed.

**Resource:** [Ubuntu user management introduction](https://documentation.ubuntu.com/server/how-to/security/user-management/).

## 3.3 Day 11: Processes and services (systemd)

### Objectives and concepts

A process is a running program with a PID. A service is typically a long-running process managed by a service manager, often systemd. CPU, memory and disk capacity affect reliability. Linux tools such as ps, top, free, df and du help distinguish saturation from errors.

### Hands-on

```bash
ps -p "$$" -o pid,comm
free -h
df -h "$HOME"
du -sh "$HOME" 2>/dev/null
sleep 60 &
demo_pid=$!
ps -p "$demo_pid" -o pid,comm
kill "$demo_pid"
wait "$demo_pid" 2>/dev/null
ps -p "$demo_pid" -o pid,comm
```

Expected: a sleep process appears while running and is absent after termination. Only use kill on the exact PID captured by this demo. `wait` may report a nonzero signal-related status. If your home directory is large, du can take time; press Ctrl+C to interrupt.

```bash
ps -p 1 -o comm=
systemctl --no-pager list-units --type=service --state=running
```

If PID 1 is not systemd, the latter command may fail in WSL. Record that result; no configuration change is necessary for this lesson. An operator would inspect status and logs before restarting a production service. Do not start or stop real services here.

**Resource:** [Microsoft WSL systemd guide](https://learn.microsoft.com/en-us/windows/wsl/systemd).

## 3.4 Day 12: Package management with apt

### Objectives and concepts

A package groups program files, metadata and dependency requirements. A repository is a published collection of packages. apt reads metadata, resolves dependencies and installs or upgrades software. Refreshing package indexes is a separate activity from upgrading installed software. On managed systems changes should be reviewed and approved.

### Hands-on

```bash
command -v apt
apt --version
apt-cache policy bash
apt list --installed bash
apt search '^tree$'
apt-get -s install tree
```

Expected: apt version, bash's installed version and a simulated installation plan. The tree package is an optional example; no installation is required. If package lists are stale or tree is missing from the index, read the simulation error and note that an actual package-index refresh would require trusted repository access.

Before installing real software, review package source, dependencies, disk needs and privileges. Avoid copying installation commands from unknown websites. APT commands may vary by Ubuntu release. This lab uses simulation and leaves installed packages unchanged.

**Resource:** [Ubuntu package management](https://documentation.ubuntu.com/server/how-to/software/package-management/).
