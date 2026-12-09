# Chapter 5: Networking Fundamentals

Days 15–21 · 60 minutes a day. Required exercises can be completed locally or as documented design exercises. Optional cloud deployment is the learner's choice.

## 5.1 Day 15: IP addresses, subnets and CIDR

### Learning objectives

Identify addresses, masks and network boundaries; calculate usable ranges.

### Concepts

IPv4 addresses contain 32 bits. CIDR /24 leaves 8 host bits, giving 256 addresses; conventional IPv4 networks reserve the first and last. AWS VPC subnets reserve five addresses, so use AWS-specific counts there. Private ranges are reused inside isolated networks; a router forwards traffic between networks.

### Real-world example

10.0.1.0/26 has 64 addresses, .0 through .63; .1 through .62 are conventional host addresses. A second /26 starts at .64.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Inspect your WSL addresses and default route. 2. Calculate network and broadcast for 192.168.4.75/26. 3. Use Python's standard library to verify the calculation.

```text
ip -br address
ip route
python3 -c "import ipaddress as i; n=i.ip_interface('192.168.4.75/26').network; print(n,n.broadcast_address,n.num_addresses)"
```

### Expected result

192.168.4.64/26, 192.168.4.127 and 64; route output varies.

### Troubleshooting and cleanup

If ip is unavailable, inspect hostname -I. Do not change the WSL network. The calculation is independent of your actual IP.

### Free resource

[Official or free reference](https://docs.python.org/3/library/ipaddress.html)

### Revision

How many total addresses in /26?

What does a default route do?

Take the interactive daily quiz and explicitly save your own study record.

## 5.2 Day 16: DNS: how names become addresses

### Learning objectives

Explain name resolution and diagnose DNS separately from connectivity.

### Concepts

DNS translates names into records. A resolver looks up records, caches them for their TTL, and may ask authoritative servers. A and AAAA are IPv4/IPv6 records, CNAME aliases another name, and MX identifies mail servers. Local hosts files can override resolution.

### Real-world example

If the server IP works but the hostname fails, investigate name resolution before blaming the application.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Resolve localhost without internet. 2. Resolve example.com if online. 3. Identify addresses and note how they differ. 4. Try a deliberately invalid name using the reserved .invalid suffix.

```text
getent hosts localhost
getent ahosts example.com
getent hosts example.invalid; echo $?
```

### Expected result

localhost resolves to loopback; example.com varies; .invalid should not resolve.

### Troubleshooting and cleanup

If only external lookup fails, examine /etc/resolv.conf rather than editing it. WSL manages its resolver settings. A failed ping alone does not establish DNS failure.

### Free resource

[Official or free reference](https://www.cloudflare.com/learning/dns/what-is-dns/)

### Revision

What is an A record?

What does TTL control?

Take the interactive daily quiz and explicitly save your own study record.

## 5.3 Day 17: TCP and UDP

### Learning objectives

Distinguish TCP streams and UDP datagrams; inspect socket endpoints.

### Concepts

TCP establishes a connection, orders bytes and retransmits lost data. UDP sends independent datagrams without built-in reliability or ordering. Applications choose protocol behavior; DNS can use either and HTTP/3 uses QUIC over UDP. A socket combines addresses, ports and protocol.

### Real-world example

SSH generally uses TCP because ordered reliable bytes matter. A realtime voice stream may favor low latency and tolerate packet loss.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Inspect listening TCP and UDP sockets. 2. In terminal A start a loopback HTTP server in a unique directory. 3. In terminal B inspect port 8100 and connect. 4. Stop the server with Ctrl+C.

```text
lab=$(mktemp -d "$HOME/net17.XXXXXX")
cd "$lab"
python3 -m http.server 8100 --bind 127.0.0.1
# terminal B:
ss -ltn | grep ':8100'
curl -I http://127.0.0.1:8100/
```

### Expected result

A TCP listening socket and a successful HTTP response. UDP listing: ss -lun.

### Troubleshooting and cleanup

If port 8100 is busy, use another high port in both commands. Bind only to loopback, never expose your home directory.

### Free resource

[Official or free reference](https://docs.python.org/3/library/socket.html)

### Revision

Which protocol supplies an ordered byte stream?

What does loopback restrict access to?

Take the interactive daily quiz and explicitly save your own study record.

## 5.4 Day 18: HTTP and HTTPS

### Learning objectives

Read an HTTP request and response; explain TLS and status codes.

### Concepts

HTTP is an application protocol. A method such as GET requests a resource; headers describe the request; the response carries a status, headers and optional body. HTTPS adds TLS encryption and authenticates the server using a certificate. 2xx indicates success, 4xx a client-side request problem, and 5xx server failure.

### Real-world example

A 404 response proves the HTTP server was reached, even if the requested page is absent.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Start the local server in a fresh directory. 2. Write an index page. 3. Fetch the page and a missing file using curl in another terminal. 4. Stop with Ctrl+C.

```text
lab=$(mktemp -d "$HOME/net18.XXXXXX")
cd "$lab"
printf '%s\n' 'Hello from HTTP' > index.html
python3 -m http.server 8101 --bind 127.0.0.1
# terminal B:
curl -i http://127.0.0.1:8101/
curl -I http://127.0.0.1:8101/missing
```

### Expected result

200 with Hello from HTTP; 404 for missing path.

### Troubleshooting and cleanup

If curl cannot connect, check server output and port. Do not disable certificate verification to fix HTTPS failures; inspect clock, hostname and trusted certificate chain.

### Free resource

[Official or free reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview)

### Revision

What does a 404 show?

What does TLS contribute?

Take the interactive daily quiz and explicitly save your own study record.

## 5.5 Day 19: Ports and firewalls (ufw)

### Learning objectives

Map ports and firewall rules to service exposure.

### Concepts

A port identifies an application endpoint. A listening service binds an address and port. A host firewall filters traffic, whereas AWS security groups apply at the network interface and network ACLs at a subnet boundary. SSH often listens on TCP 22; HTTPS uses TCP 443 by convention.

### Real-world example

Restrict admin access to trusted sources. Public client access should be limited to required application ports.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Run ss to list listening ports. 2. Review firewall status without changing rules (if ufw is installed). 3. On paper design a rule table for a website and admin access, with protocol, port, and source. 4. Explain why a rule alone cannot start an application.

```text
ss -ltn
command -v ufw || true
# On your own machine only, if ufw is available:
# sudo ufw status verbose
```

### Expected result

A listening socket inventory and a table allowing HTTPS to clients and SSH only to a trusted source.

### Troubleshooting and cleanup

WSL networking and firewall support differ; write a rule plan if inspection fails. Do not enable or reset firewall rules in this lesson.

### Free resource

[Official or free reference](https://documentation.ubuntu.com/server/how-to/security/firewalls/)

### Revision

Which layer does a security group protect?

What should SSH allow?

Take the interactive daily quiz and explicitly save your own study record.

## 5.6 Day 20: Network troubleshooting tools

### Learning objectives

Use a layered troubleshooting sequence and interpret commands.

### Concepts

Begin with the symptom, scope and recent change. Check interface and routes, then DNS, then TCP reachability, then protocol status and logs. ping tests ICMP where allowed; curl tests HTTP; ss checks local sockets. tracert/traceroute may be incomplete because routers can suppress replies.

### Real-world example

Connection refused on loopback usually means no listener or an active reject; an HTTP 500 means the application returned an error.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Capture ip route, getent hosts localhost and ss -ltn. 2. Try curl to an unused loopback port. 3. Start the Day 18 server, then retry the correct port. 4. Record symptoms, evidence and cause.

```text
ip route
getent hosts localhost
ss -ltn
curl --max-time 3 -I http://127.0.0.1:8102/
```

### Expected result

An unused port should fail; a running server responds. Explain the difference using ss.

### Troubleshooting and cleanup

If the supposed unused port is occupied, select another. Avoid probing other hosts or disabling host protections.

### Free resource

[Official or free reference](https://curl.se/docs/manpage.html)

### Revision

Which tool checks a local listening TCP socket?

What should you change first during an incident?

Take the interactive daily quiz and explicitly save your own study record.

## 5.7 Day 21: Networking review lab and mini project

### Learning objectives

Combine addressing, DNS, sockets and HTTP into a reproducible troubleshooting report.

### Concepts

A runbook records intent, observed behavior, commands, expected results and rollback. Start small and isolate the layer at fault. Reachability does not guarantee correct application behavior.

### Real-world example

A local service has a 404 on /health because no health file exists, even though the socket and route are valid.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Make a fresh lab directory with index.html and health.txt. 2. Run a loopback HTTP server. 3. From another terminal request both files and one missing file. 4. Create an incident report describing 200 versus 404 and record how you stopped the server.

```text
lab=$(mktemp -d "$HOME/net21.XXXXXX")
cd "$lab"
printf 'Service ready\n' > index.html
printf 'ok\n' > health.txt
python3 -m http.server 8103 --bind 127.0.0.1
# terminal B: curl -i http://127.0.0.1:8103/health.txt
```

### Expected result

200 and ok for health.txt; 404 for a missing file. Report should distinguish DNS, TCP and HTTP. Stop server with Ctrl+C.

### Troubleshooting and cleanup

If the expected file fails, inspect server working directory and case-sensitive name. No AWS resources were created.

### Free resource

[Official or free reference](https://docs.python.org/3/library/http.server.html)

### Revision

What verifies an application endpoint?

Why write a runbook?

Take the interactive daily quiz and explicitly save your own study record.
