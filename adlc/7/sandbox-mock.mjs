import http from "node:http";

const PORT = Number(process.env.PORT || 4010);

export function createServer() {
  return http.createServer((req, res) => {
    if (req.method === "POST" && req.url === "/verify") {
      const auth = req.headers["authorization"] || "";
      if (!auth.startsWith("Bearer ")) {
        res.writeHead(401, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ code: "UNAUTHENTICATED", message: "Missing OAuth 2.0 Bearer token" }));
        return;
      }
      let raw = "";
      req.on("data", (chunk) => (raw += chunk));
      req.on("end", () => {
        try {
const body = JSON.parse(raw || "{}");
if (!body.phoneNumber || !/^\+[1-9]\d{6,14}$/.test(body.phoneNumber)) {
  res.writeHead(400, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ code: "INVALID_ARGUMENT", message: "Invalid E.164 phoneNumber" }));
  return;
}
res.writeHead(200, {
  "Content-Type": "application/json",
  "X-RateLimit-Remaining": "24",
});
res.end(JSON.stringify({ devicePhoneNumberVerified: true }));
        } catch {
res.writeHead(400, { "Content-Type": "application/json" });
res.end(JSON.stringify({ code: "INVALID_JSON", message: "Malformed JSON payload" }));
        }
      });
      return;
    }
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ code: "NOT_FOUND", message: "Route not mapped in sandbox mock" }));
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  createServer().listen(PORT, () => console.log(`Sandbox mock listening on :${PORT}`));
}
