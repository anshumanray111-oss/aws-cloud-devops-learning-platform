"""Check only a local loopback demo HTTP service; fail clearly."""
import json
import sys
from urllib.parse import urlsplit
from urllib.request import build_opener, HTTPRedirectHandler

class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None

def check(url):
    parsed=urlsplit(url)
    if parsed.scheme!="http" or parsed.hostname not in ("127.0.0.1","localhost","::1") or parsed.username or parsed.password:
        raise ValueError("Use an HTTP loopback URL for this exercise")
    with build_opener(NoRedirect()).open(url,timeout=3) as response:
        payload=json.loads(response.read(4096))
        if response.status != 200 or payload.get("status") != "ok":
            raise ValueError("Expected status ok")
    return "Healthy: status ok"

def main():
    try:
        print(check(sys.argv[1] if len(sys.argv)>1 else "http://127.0.0.1:8080/health"))
        return 0
    except Exception as error:
        print(f"Health check failed: {error}",file=sys.stderr)
        return 1

if __name__=="__main__":
    raise SystemExit(main())
