# Read-only inventory practice

Run python3 inventory.py sample.json, then python3 -m unittest -v. The synthetic report flags only stopped records labeled lab, for human verification. It never calls AWS or changes a resource. Change sample.json in a copy and test error handling. For an approved live extension, obtain a scoped read-only role, verify account and Region, iterate paginator responses, sanitize results and review API request costs. Never automatically delete candidates; confirm exact ownership, dependencies, authorization and cleanup separately.
