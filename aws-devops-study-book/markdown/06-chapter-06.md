# Chapter 6: Python for Automation

Days 22–25 · 60 minutes a day. Required exercises can be completed locally or as documented design exercises. Optional cloud deployment is the learner's choice.

## 6.1 Day 22: Python setup, variables and data types

### Learning objectives

Verify Python and distinguish strings, numbers, lists and dictionaries.

### Concepts

Python runs a script through its interpreter. Variables refer to objects. Data types determine supported operations. A list is ordered and a dictionary maps keys to values. Use a virtual environment to isolate dependencies; standard library scripts need no downloaded packages.

### Real-world example

An infrastructure inventory may be a dictionary with name, region and running flag. A list can contain many inventory records.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Check version. 2. Create a practice directory and virtual environment. 3. Run a simple type and inventory example in the environment. 4. Deactivate.

```python
python3 --version
lab=$(mktemp -d "$HOME/py22.XXXXXX")
cd "$lab"
python3 -m venv .venv
source .venv/bin/activate
python -c "r={'name':'demo','running':True,'cpu':2}; print(r['name'],type(r['cpu'])); print([r])"
deactivate
```

### Expected result

demo, <class 'int'>, and a list containing the dictionary.

### Troubleshooting and cleanup

If venv is unavailable, run python3 directly for this standard-library lab; consult Ubuntu package guidance before installing python3-venv.

### Free resource

[Official or free reference](https://docs.python.org/3/tutorial/introduction.html)

### Revision

Which type maps keys to values?

Why use venv?

Take the interactive daily quiz and explicitly save your own study record.

## 6.2 Day 23: Python conditions and loops

### Learning objectives

Use branching and loops to classify and summarize data.

### Concepts

if/elif/else selects a branch; for iterates through a collection; while repeats until a condition changes. Compare values using == and assign using =. Indentation defines blocks. A list of resource records can be filtered by state and summarized without touching live AWS.

### Real-world example

An inventory of three mock servers has two running and one stopped. The script reports running names and total count.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Write the Python script below into inventory.py in a fresh local folder. 2. Run it. 3. Change one stopped item to running and observe the new count.

```python
servers=[('web','running'),('db','stopped'),('api','running')]
running=[]
for name,state in servers:
    if state=='running':
        running.append(name)
print(', '.join(running))
print(len(running))
```

### Expected result

web, api then 2; after change count 3.

### Troubleshooting and cleanup

If IndentationError occurs, use four spaces consistently. Avoid iterating and deleting from a list at the same time.

### Free resource

[Official or free reference](https://docs.python.org/3/tutorial/controlflow.html)

### Revision

What separates Python code blocks?

What does len(running) count?

Take the interactive daily quiz and explicitly save your own study record.

## 6.3 Day 24: Python functions and modules

### Learning objectives

Create functions, import modules and handle expected exceptions.

### Concepts

A function accepts arguments and returns a value. Modules group related functions; import reuses library code. Exceptions represent failures. Catch only expected exceptions so unrelated bugs remain visible. An entry-point guard prevents a module from running its command-line behavior on import.

### Real-world example

A resource tag parser should reject incomplete input without crashing an entire report.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Save the following as sizes.py. 2. Run it; then alter the inputs. 3. Import the function from the same folder to confirm the main block does not run.

```python
def parse_size(value):
    try:
        size=int(value)
    except ValueError:
        return None
    return size if size>=0 else None

if __name__=='__main__':
    for item in ['42','bad','-1']:
        print(item,parse_size(item))
```

### Expected result

42 42; bad None; -1 None.

### Troubleshooting and cleanup

If import fails, ensure you run Python from the same folder. Avoid a filename that shadows a standard module such as json.py.

### Free resource

[Official or free reference](https://docs.python.org/3/tutorial/errors.html)

### Revision

What does return do?

Why catch ValueError specifically?

Take the interactive daily quiz and explicitly save your own study record.

## 6.4 Day 25: Python file handling

### Learning objectives

Read structured JSON and write a report safely.

### Concepts

Files should be opened with a context manager so they close even on error. JSON is a portable format for lists and dictionaries. CSV suits tabular exports. Use explicit encoding, validate fields and never read or log real secrets in practice data.

### Real-world example

A local JSON inventory is transformed into a count of running resources.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Save the Python code as report.py in a new directory. 2. Execute twice. 3. Open report.txt. 4. Add another sample server and rerun.

```python
import json
from pathlib import Path
source=Path('sample.json')
source.write_text(json.dumps([{'name':'web','state':'running'},{'name':'db','state':'stopped'}]),encoding='utf-8')
with source.open(encoding='utf-8') as f:
    items=json.load(f)
count=sum(item['state']=='running' for item in items)
Path('report.txt').write_text(f'Running: {count}\n',encoding='utf-8')
```

### Expected result

report.txt contains Running: 1; script replaces its own sample files.

### Troubleshooting and cleanup

Use a unique lab folder; write_text overwrites. Invalid JSON raises JSONDecodeError, so inspect the source before editing a real report.

### Free resource

[Official or free reference](https://docs.python.org/3/library/json.html)

### Revision

Why use with open(...)?

Which format stores nested key/value data?

Take the interactive daily quiz and explicitly save your own study record.
