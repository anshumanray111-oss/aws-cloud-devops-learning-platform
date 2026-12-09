# Chapter 11: Networking on AWS: VPC

Days 40–42 · 60 minutes a day. Required exercises can be completed locally or as documented design exercises. Optional cloud deployment is the learner's choice.

## 11.1 Day 40: VPC concepts: CIDR, subnets, route tables

### Learning objectives

Plan VPC address space, subnets and route decisions.

### Concepts

A VPC is an isolated virtual network. Subnets divide its CIDR and each subnet lies in one Availability Zone. Route tables map destination prefixes to targets; most specific matching routes take precedence. A public subnet typically has a route to an internet gateway, but a resource also needs suitable addressing and filtering.

### Real-world example

10.0.0.0/16 may contain public 10.0.1.0/24 and private 10.0.2.0/24 subnets.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Draw a VPC and two nonoverlapping subnets. 2. Make public route table local plus 0.0.0.0/0 -> internet gateway, private route table local only. 3. Use Python ipaddress to check membership.

```text
python3 -c "import ipaddress as i; v=i.ip_network('10.0.0.0/16'); a=i.ip_network('10.0.1.0/24'); b=i.ip_network('10.0.2.0/24'); print(a.subnet_of(v),b.subnet_of(v),a.overlaps(b))"
```

### Expected result

True True False; diagram has two routes.

### Troubleshooting and cleanup

Do not choose overlapping CIDRs. Public route alone does not make an instance reachable.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html)

### Revision

Where is a subnet located?

Which route wins, /24 or /0, for a matching address?

Take the interactive daily quiz and explicitly save your own study record.

## 11.2 Day 41: VPC components: internet gateway, security groups, NACLs, NAT warning

### Learning objectives

Compare internet gateways, security groups, ACLs and NAT costs.

### Concepts

An internet gateway attaches to a VPC and supports internet routing for appropriately addressed resources. Security groups are stateful and allow rules apply to interfaces. Network ACLs are stateless subnet filters with allow/deny rules; return traffic must be allowed. NAT gateways can incur hourly and data charges.

### Real-world example

Public web tier allows TCP 443; private app accepts traffic only from web tier's security group. NAT egress is optional and paid-risk.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Make a matrix of incoming HTTPS, SSH, app traffic and reply traffic for two tiers. 2. Trace return packets through SG and ACL. 3. Mark NAT as omitted in zero-spend diagram. 4. Compare internet gateway, NAT and VPC endpoint choices conceptually.

### Expected result

A traffic rule table with scoped access and explanation of statefulness.

### Troubleshooting and cleanup

Avoid broad inbound or NAT gateway creation. Network services and public IPv4 can cost money.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Security.html)

### Revision

Which filter is stateful?

Why omit NAT gateway in a zero-spend lab?

Take the interactive daily quiz and explicitly save your own study record.

## 11.3 Day 42: VPC lab and Week 6 review

### Learning objectives

Validate a VPC design against reachability and cost constraints.

### Concepts

A network design is correct when the route, address, source/destination filtering and application listeners agree. Public/private placement is an intentional boundary. A network diagram can be verified without provisioning anything.

### Real-world example

A public application sends a request to a private database; the database has no direct internet route and only accepts the app role's network security group.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Draw two AZs with public/private subnets. 2. Label route tables, IGW, app and DB security groups and TCP ports. 3. Trace internet -> web, web -> DB, and an unauthorized internet -> DB. 4. Write an inventory and teardown order for a hypothetical VPC. Optional console read-only inspection of default VPC; do not create NAT or endpoints.

### Expected result

Two permitted journeys and one denied journey; documented cleanup order.

### Troubleshooting and cleanup

If a route or SG is missing, mark the result as blocked and revise. No live VPC lab required.

> **AWS cost and security:** The required exercise uses local or fictional data. Before any optional live action, check account/Region, current pricing and eligibility, confirm a narrow resource inventory and intended cleanup, and obtain authorization. Notifications may be delayed. Use short-lived approved credentials and never store secrets in this course. Verify removal and billing afterwards.

### Free resource

[Official or free reference](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Scenario2.html)

### Revision

Can a private DB accept traffic from an allowed app within the VPC?

Why draw return traffic?

Take the interactive daily quiz and explicitly save your own study record.
