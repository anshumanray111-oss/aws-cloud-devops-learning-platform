# Project 1 - static website delivery

## Objectives
Build and validate two static assets, design a private object-storage origin with CDN delivery, and document cost and teardown.

## Zero-spend implementation
Prerequisite: Python 3. Run from this directory in Ubuntu:
```bash
python3 -m http.server 8110 --bind 127.0.0.1
```
In a second terminal:
```bash
curl -I http://127.0.0.1:8110/
curl -I http://127.0.0.1:8110/style.css
curl -I http://127.0.0.1:8110/not-found
```
Expected 200, 200, 404. Open http://127.0.0.1:8110/ in your browser. Stop the server with Ctrl+C.

## Design
Browser -> HTTPS CloudFront distribution -> OAC-authorized private S3 REST origin -> index.html, style.css. Keep S3 Block Public Access enabled. For free practice, the local HTTP server is the simulated origin; it does not validate CloudFront.

## Optional live deployment
Review account eligibility and current S3 and CloudFront prices, requests, transfer, invalidation and storage; agree a cost/cleanup plan. Budget alerts are delayed and do not cap spend. Never share AWS credentials.

1. In the S3 console choose your approved Region. Create a unique tagged bucket with all Block Public Access settings enabled. Upload only index.html and style.css.
2. In CloudFront choose the bucket's REST origin and configure OAC. Update the private bucket policy to allow only the specific distribution to read the objects. Keep the origin private.
3. Configure default root object index.html; redirect HTTP to HTTPS. Wait for deployment. Test the assigned distribution hostname; check direct anonymous origin access is denied.
4. If testing fails, inspect distribution deployment status, origin policy and asset keys/content types. Do not relax public access settings.
5. Cleanup: disable and delete the lab distribution after deployment settles; remove its unused lab OAC/policy; empty and delete only the owned lab bucket, including any versions, delete markers and incomplete uploads. Check other associated resources and billing after usage reports update.

Read: https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-management.html and https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html.

## Evidence template
- Test environment/version:
- HTTP results:
- Diagram and tradeoffs:
- Local or live (specify):
- Cost estimate and actual resource inventory:
- Cleanup confirmation:
- Problems and solutions:
