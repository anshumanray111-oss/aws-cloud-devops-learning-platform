# Chapter 12: Databases and Serverless: RDS and Lambda

Days 43–47 · 60 minutes a day. Required exercises can be completed locally or as documented design exercises. Optional cloud deployment is the learner's choice.

## 12.1 Day 43: RDS concepts: managed databases

### Learning objectives

Explain managed relational databases, tables and transactions.

### Concepts

RDS manages much of the database infrastructure, backups and maintenance while customers still design schemas, access and queries. Relational tables have rows and columns; primary keys identify rows, foreign keys relate tables. A transaction groups changes into a unit.

### Real-world example

An order record references a customer ID. The database can join customers and orders without copying names into every order.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Create a fresh folder. 2. Save and execute the Python SQLite demonstration below. 3. Change the order amount and rerun. 4. Explain which work is handled by a managed database service.

```python
import sqlite3
with sqlite3.connect(':memory:') as db:
    db.execute('create table users(id integer primary key, name text)')
    db.execute('create table orders(user_id integer, amount integer)')
    db.execute('insert into users values(1,?)',('Asha',))
    db.execute('insert into orders values(1,250)')
    print(db.execute('select name,amount from users join orders on users.id=orders.user_id').fetchall())
```

### Expected result

[('Asha', 250)]. This is local relational practice, not RDS.

### Troubleshooting and cleanup

SQL placeholders protect data values from injection. Review instance, storage, backup and connectivity costs before any live RDS exercise.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html)

### Revision

What does a primary key do?

Who designs the application schema on RDS?

Take the interactive daily quiz and explicitly save your own study record.

## 12.2 Day 44: RDS lab (optional, paid-risk): launch and delete

### Learning objectives

Test database connectivity locally and plan a safe RDS lifecycle.

### Concepts

Database clients connect to an endpoint and port with an authenticated identity. Security group rules should permit the app source rather than the entire internet. RDS instances, storage and retained snapshots may accrue charges.

### Real-world example

A database error can result from wrong endpoint, blocked port, or invalid credentials. A timeout and authentication error are different.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

Free route: 1. In a fresh folder create a SQLite file with Python. 2. Reopen it and verify a query. 3. Write an RDS connection worksheet with fictional endpoint, port 5432 and app security group. Optional live: in RDS console review all pricing and eligibility, choose minimal eligible configuration, private accessibility and a unique tag; connect only from an approved private client. Delete the lab DB after verification, choose retained/final snapshot only if justified and priced, inspect backups/snapshots/security group and billing.

```python
import sqlite3
with sqlite3.connect('demo.db') as c:
    c.execute('create table if not exists sample(value text)')
    c.execute('delete from sample')
    c.execute('insert into sample values(?)',('ok',))
with sqlite3.connect('demo.db') as c:
    print(c.execute('select value from sample').fetchall())
```

### Expected result

[('ok',)]; database persists in demo.db. Delete only this sample file when no longer needed.

### Troubleshooting and cleanup

Never expose RDS publicly or commit passwords. If private connectivity is impractical, keep the local exercise.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ConnectToInstance.html)

### Revision

Why use a private database?

What may survive instance deletion?

Take the interactive daily quiz and explicitly save your own study record.

## 12.3 Day 45: Lambda concepts: serverless functions

### Learning objectives

Explain event-driven Lambda invocation and responsibilities.

### Concepts

Lambda runs handler code in response to an invocation; events are inputs and the handler returns output or performs effects. AWS manages runtime infrastructure, while the customer manages code, dependencies, IAM, timeouts and error handling. Invocation duration, requests, logs and related services can cost money.

### Real-world example

An uploaded-object event can invoke code that records its key. Duplicate events are possible in event-driven systems, so design idempotent processing.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Write lambda_function.py locally using the handler below. 2. Import and call it with a sample event. 3. Test an empty event. 4. Explain why the local call does not validate AWS permissions.

```python
def handler(event, context):
    return {'message':'Hello, '+event.get('name','learner')}

print(handler({'name':'DevOps'},None))
print(handler({},None))
```

### Expected result

Hello, DevOps and Hello, learner in dictionaries.

### Troubleshooting and cleanup

A missing field should have a controlled default or explicit validation. No function is deployed today.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html)

### Revision

What is a handler?

Why design for duplicate events?

Take the interactive daily quiz and explicitly save your own study record.

## 12.4 Day 46: Lambda lab: first function

### Learning objectives

Test a Lambda handler and identify error paths.

### Concepts

A handler should validate inputs, return clear results and avoid logging secrets. Testing with a fixture is fast and repeatable. AWS executions require a runtime, matching handler name and permission policy.

### Real-world example

A tally function expects a list of numeric measurements and rejects other types.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Save the handler below; test valid and invalid events locally. Optional live: check current pricing and eligibility, create a uniquely tagged function with a supported Python runtime and least-privilege execution role, paste the handler, configure entry point and test event. Verify output. Delete lab function and any lab log group/role after reviewing ownership, then recheck billing.

```python
def handler(event, context):
    values=event.get('values',[])
    if not isinstance(values,list) or not all(isinstance(v,(int,float)) for v in values):
        raise ValueError('Expected numeric list')
    return {'count':len(values),'total':sum(values)}

if __name__=='__main__':
    print(handler({'values':[3,4]},None))
```

### Expected result

{'count': 2, 'total': 7}; invalid input raises ValueError.

### Troubleshooting and cleanup

Check handler name module.function and event format if invocation fails. Avoid a broad role for convenience.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/lambda/latest/dg/python-handler.html)

### Revision

What should a handler do with invalid input?

Why inspect log groups after deleting a function?

Take the interactive daily quiz and explicitly save your own study record.

## 12.5 Day 47: Lambda triggers: S3 events

### Learning objectives

Parse S3 notification events and prevent recursive triggers.

### Concepts

S3 object events may deliver one or more Records. Keys in notification payloads can be URL encoded. A function triggered by writes should avoid writing to its own input prefix; repeated delivery calls for idempotency.

### Real-world example

Incoming objects under input/ generate an event; function records only their keys and writes output elsewhere.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Save the local sample parser as events.py. 2. Run it, then add another record. 3. Draw S3 input prefix -> Lambda -> output prefix and permission arrows. 4. Explain how to filter events and prevent recursion.

```python
from urllib.parse import unquote_plus
event={'Records':[{'s3':{'object':{'key':'input/hello+world.txt'}}}]}
for record in event['Records']:
    key=unquote_plus(record['s3']['object']['key'])
    if key.startswith('input/'):
        print(key)
```

### Expected result

input/hello world.txt; second record can be processed independently.

### Troubleshooting and cleanup

Actual event shapes can differ; validate presence of Records and keys. Do not subscribe a live trigger for the zero-spend lab; if later deployed, remove event notifications before deleting function and bucket.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html)

### Revision

Why filter event prefixes?

Why decode notification keys?

Take the interactive daily quiz and explicitly save your own study record.
