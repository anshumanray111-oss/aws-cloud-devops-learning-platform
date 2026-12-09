"""A small local service with deterministic, testable routes."""
import json
import os
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

def response_for(path):
    if path == "/health":
        return 200, {"status": "ok"}
    if path == "/":
        return 200, {"message": "AWS and DevOps portfolio service"}
    return 404, {"error": "not found"}

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        status, body = response_for(self.path)
        payload = json.dumps(body).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)

def main():
    host = os.getenv("HOST", "127.0.0.1")
    port = int(os.getenv("PORT", "8080"))
    server = ThreadingHTTPServer((host, port), Handler)
    print(f"Listening on {host}:{port}", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()

if __name__ == "__main__":
    main()
