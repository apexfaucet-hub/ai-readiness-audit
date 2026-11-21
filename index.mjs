#!/usr/bin/env node
// Zero-dependency AI-Agent Readiness, DMARC/SPF, TLS & HTTP Security Audit CLI.
// Powered by the free public live audit API at https://apexfaucet.xyz/b2b/

const args = process.argv.slice(2);
const jsonMode = args.includes('--json');
const domain = args.find((a) => !a.startsWith('-'));

if (!domain || args.includes('-h') || args.includes('--help')) {
  console.log('Usage: node index.mjs <domain> [--json]');
  console.log('Example: node index.mjs stripe.com');
  console.log('Web UI & Instant Fix Packs: https://apexfaucet.xyz/b2b/');
  process.exit(domain ? 0 : 1);
}

const url = `https://apexfaucet.xyz/api/b2b/audit?domain=${encodeURIComponent(domain)}`;
const res = await fetch(url, {
  headers: { 'user-agent': 'ai-readiness-audit-cli/1.0 (+https://github.com/apexfaucet-hub/ai-readiness-audit)' },
  signal: AbortSignal.timeout(25000),
});
const data = await res.json().catch(() => ({ ok: false, error: `HTTP ${res.status}` }));

if (!res.ok || !data.ok) {
  console.error('Audit failed:', data.error || `HTTP ${res.status}`);
  process.exit(1);
}

if (jsonMode) {
  console.log(JSON.stringify(data, null, 2));
  process.exit(0);
}

console.log(`\n=== AI-READINESS & SECURITY AUDIT: ${data.domain} ===`);
console.log(`Overall: ${data.scores.overall}/100 | AI-Agent Readiness: ${data.scores.aiReadiness}/100 | Security & Email Auth: ${data.scores.securityAndEmail}/100`);
console.log(`Measured live in ${data.tookMs}ms (${data.at})\n`);

if (!data.gaps || !data.gaps.length) {
  console.log('No critical gaps detected.');
} else {
  console.log(`Detected ${data.gaps.length} gap(s):`);
  for (const g of data.gaps) {
    console.log(`  [${g.severity}] ${g.title}`);
    console.log(`    -> ${g.fix}`);
  }
}

console.log(`\nInteractive report & instant ready-to-deploy fix pack (/llms.txt, agent-card.json, DMARC/SPF, headers):`);
console.log(`  https://apexfaucet.xyz/b2b/?domain=${encodeURIComponent(data.domain)}`);
console.log(`Programmatic x402 / MCP APIs (324 APIs, 409 MCP tools): https://apexfaucet.xyz/for-agents/\n`);
