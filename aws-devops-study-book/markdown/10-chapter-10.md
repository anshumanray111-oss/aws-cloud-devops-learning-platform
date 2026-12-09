# Chapter 10: Object Storage and Content Delivery: S3 and CloudFront

Days 36–39 · 60 minutes a day. Required exercises can be completed locally or as documented design exercises. Optional cloud deployment is the learner's choice.

## 10.1 Day 36: S3 fundamentals: buckets and objects

### Learning objectives

Explain bucket, object, key and object metadata.

### Concepts

S3 stores objects inside buckets. A key identifies an object; slash-delimited names create a logical hierarchy rather than traditional directories. Buckets have Region and naming rules. Storage class, request volume, retrieval and transfer may incur costs.

### Real-world example

A web asset might have key assets/logo.png; two keys can share a prefix without a real directory.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Make a local sample object catalog. 2. Record bucket name as an imaginary label, key, content type and bytes. 3. Use Python to filter the assets/ prefix. 4. Describe how a client would retrieve an authorized object.

```text
python3 -c "keys=['index.html','assets/logo.png','assets/site.css','logs/one.txt']; print([k for k in keys if k.startswith('assets/')])"
```

### Expected result

Two keys under assets/. No AWS API call is made.

### Troubleshooting and cleanup

Bucket names must satisfy AWS rules, and names in the shared global namespace must be unique. Do not create a bucket for this lab.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html)

### Revision

What identifies an object inside a bucket?

Do slash prefixes require real directories?

Take the interactive daily quiz and explicitly save your own study record.

## 10.2 Day 37: S3 security, versioning and lifecycle

### Learning objectives

Design private access, versions and object lifecycle.

### Concepts

Block Public Access protects against accidental public exposure. IAM and bucket policies govern authorized access. Versioning retains previous versions; lifecycle rules transition or expire objects under configured conditions. Old versions, delete markers and incomplete uploads can affect storage costs.

### Real-world example

A backup workflow keeps recent versions, archives eligible older data, and removes expired versions only under approved retention rules.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Create an illustrative rule table for public access blocked, read-only app access, versioning and expiry. 2. Track versions v1/v2 and a delete marker for a sample key on paper. 3. Identify restoration and cleanup steps, including all retained versions and multipart uploads.

### Expected result

A policy matrix and retention diagram; explain why deleting current key may not remove all stored versions.

### Troubleshooting and cleanup

Do not weaken real public access settings. Review data-retention requirements and costs before using versioning or lifecycle.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-management.html)

### Revision

What helps prevent accidental public access?

What can versioning retain?

Take the interactive daily quiz and explicitly save your own study record.

## 10.3 Day 38: S3 lab: static website hosting

### Learning objectives

Publish and verify a static page locally; describe safe S3 hosting.

### Concepts

Static websites serve files without server-side computation. S3 has a website endpoint, which typically requires public-readable objects; for private S3 origins, CloudFront with OAC can serve authorized content over HTTPS. Do not relax account-level public access for beginner practice.

### Real-world example

A simple index.html and stylesheet can be tested locally before cloud design.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Make a practice directory, create index.html, start loopback server. 2. Open the URL locally or curl it. 3. Plan S3 object key, content type and permissions. 4. Stop server. The optional private S3 + CloudFront route is explained on Days 53–55.

```text
lab=$(mktemp -d "$HOME/s3-site.XXXXXX")
cd "$lab"
printf '<h1>My cloud portfolio</h1>\n' > index.html
python3 -m http.server 8104 --bind 127.0.0.1
# terminal B: curl http://127.0.0.1:8104/
```

### Expected result

Local page displays heading. No S3 resource created.

### Troubleshooting and cleanup

If port busy choose another; stop with Ctrl+C. Live website deployment is optional and may cost money.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html)

### Revision

What can host static content?

Why keep bucket private with an authorized CDN origin?

Take the interactive daily quiz and explicitly save your own study record.

## 10.4 Day 39: CloudFront: CDN basics

### Learning objectives

Explain cache, origin, edge and DNS; distinguish Route 53 costs.

### Concepts

A CDN caches copies near customers. A cache hit can avoid origin retrieval; a miss fetches origin content. TTL controls freshness; invalidation removes cached copies. Route 53 provides DNS routing and hosted zones, which can incur charges even without a domain registration.

### Real-world example

A viewer resolves the CDN hostname, connects to an edge and obtains an image from cache or the private origin.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Draw DNS -> viewer -> CloudFront edge -> S3 origin. 2. For TTL 60s and version change at second 20, explain when stale content might appear. 3. Run a local DNS lookup if online; diagram a sample CNAME instead of creating a hosted zone.

```text
getent ahosts example.com
```

### Expected result

Correct request path and caching explanation. No DNS purchase needed.

### Troubleshooting and cleanup

Use unique versioned asset names for changes. If live CDN planned, estimate requests, transfer and invalidations; cleanup the distribution and any lab hosted zone.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)

### Revision

What is a cache miss?

What can DNS hosted zones incur?

Take the interactive daily quiz and explicitly save your own study record.
