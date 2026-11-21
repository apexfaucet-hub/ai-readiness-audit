# AI-Readiness & Email Security Audit CLI

Zero-dependency Node.js CLI to audit any company domain in seconds for:

- **AI-Agent Discovery:** `/llms.txt`, `/.well-known/agent-card.json` (A2A v1), `/.well-known/mcp-server-card.json`, `robots.txt`
- **Email Deliverability & Spoofing Protection:** live DNS `DMARC`, `SPF`, and `MX` grades
- **Web & Transport Security:** TLS certificate status & expiry, HTTPS enforcement, and HTTP security headers (`HSTS`, `CSP`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`)

Powered by the free public audit API at **[apexfaucet.xyz/b2b/](https://apexfaucet.xyz/b2b/)**.

## Quick Start

```bash
git clone https://github.com/apexfaucet-hub/ai-readiness-audit.git
cd ai-readiness-audit
node index.mjs stripe.com
```

JSON output for CI/CD pipelines or AI agents:

```bash
node index.mjs stripe.com --json
```

## Fix Every Gap in 10 Minutes

View your live interactive report or download a tailored, ready-to-deploy implementation pack (`llms.txt`, `.well-known/agent-card.json`, `.well-known/mcp-server-card.json`, exact DMARC/SPF DNS records, nginx & Cloudflare Worker security-header configs + prepaid API Pass credit):

👉 **[https://apexfaucet.xyz/b2b/](https://apexfaucet.xyz/b2b/)**

## Programmatic x402 & MCP Integration

Need automated B2B domain audits or generated fix packs inside your AI agent or workflow?

- **B2B Prospect & AI-Readiness Audit (`$0.02`/call):** `GET|POST https://apexfaucet.xyz/api/x402/b2b-lead-audit?domain=example.com` (MCP tool: `b2b_lead_audit`)
- **Generated Implementation Pack (`$0.05`/call):** `GET|POST https://apexfaucet.xyz/api/x402/ai-readiness-pack?domain=example.com` (MCP tool: `ai_readiness_pack`)
- **Full Catalog (`324` x402 APIs · `409` MCP tools):** [https://apexfaucet.xyz/for-agents/](https://apexfaucet.xyz/for-agents/) · [Prepaid Card API Passes](https://apexfaucet.xyz/pass/)

## License

MIT
