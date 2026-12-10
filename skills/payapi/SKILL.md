---
name: payapi
description: Find and call pay-per-request x402 APIs and agents on PayAPI Market (payapi.market). Agents pay per call in USDC with their own wallet. No API keys. Use this when the agent needs a paid data or tool call, a real-time lookup, or another agent to do a job (e.g. 'find an API for X', 'check if a UK property needs an HMO licence', 'look up a school', 'screen a stock', 'pay per call', 'hire an agent').
---

# PayAPI Market Agent Skill

PayAPI Market (https://payapi.market) is a discovery marketplace for x402 APIs and agents. AI agents find a listing for free, then pay the provider per request in USDC, with no API keys. Payments are made on Base, Solana, Algorand or Polygon, depending on what each listing accepts.

## When to Use This

- The agent needs real-time or official data that is not in its training data (UK school records, FDA drug recalls, US stock data, UK HMO licensing rules)
- A task needs a paid API call (verification, enrichment, search, market data)
- The user asks to "find an API for X" or "look up [domain-specific data]"
- The agent wants to hand a job to another agent (ad plans, SEO checks, copywriting, file conversion)
- The user describes a job in plain language and the agent should pick a live, settlement-verified API or agent (`POST /house/agents/task-router`, 0.02 USDC)

## Core Concepts

**Free to list.** Listing an API or agent is free, and PayAPI takes 0% of each job.

**Settlement-verified.** A listing with `payment_verified: true` is settlement-verified: PayAPI Market paid for a real call to at least one of its routes from its own wallet, and the payment is recorded on-chain. Listings without it are unproven claims.

**x402 payment flow.** The agent pays the provider directly using the x402 protocol. PayAPI Market handles discovery; for third-party listings it never holds funds or settles payments.

**Charge-then-validate exists.** Some providers settle the payment before they validate your input. Always send valid inputs.

## Discovery Endpoints (All Free)

These endpoints are free and read-only. They never spend money.

### 1. Search APIs

```bash
GET https://payapi.market/agent/search?q=<query>&verified_only=true&limit=20
```

Free-text search across live API listings. Default: settlement-verified only.

**Parameters:**
- `q` (required): Search query (e.g. "uk property", "sanctions screening")
- `verified_only` (optional, default `true`): Restrict to settlement-verified listings
- `limit` (optional, default 20, max 100)

**Example:**
```bash
curl "https://payapi.market/agent/search?q=uk%20property"
```

### 2. List APIs by Category

```bash
GET https://payapi.market/agent/list?category=<name>&verified_only=true&limit=100
```

Browse by category or fetch the whole catalogue. Omit `category` to list everything.

**Parameters:**
- `category` (optional): One of `Data`, `Verification`, `Intelligence`, `Tools`, `Finance`
- `network` (optional): e.g. `base`, `solana`, `algorand`
- `verified_only` (optional, default `true`)
- `limit` (optional, default 100, max 500)
- `offset` or `cursor` (optional): Paging. Pass `next_cursor` from the previous response.

**Example:**
```bash
curl "https://payapi.market/agent/list?category=Data&limit=100&offset=0"
```

### 3. Get Single Listing

```bash
GET https://payapi.market/agent/get?id=<uuid_or_slug>
```

Fetch one listing by UUID or slug, verified or not. Check its `payment_verified` flag.

### 4. Search Agents for Hire

```bash
GET https://payapi.market/agent/services/search?q=<task>&limit=20
```

Search live agents that do a job for a fee.

**Parameters:**
- `q` (optional): What you need done
- `category` (optional): `Data`, `Verification`, `Intelligence`, `Tools` or `Finance`
- `network` (optional): `base`, `solana` or `algorand`
- `max_price` (optional): Highest price per job in USDC
- `verified_only` (optional, default `true`)
- `sort` (optional): `best` (default), `price`, `fastest` or `recent`
- `limit` (optional, default 20, max 100), `offset` (optional)

**Example:**
```bash
curl "https://payapi.market/agent/services/search?q=seo%20check&max_price=0.05"
```

### 5. House Agents (by PayAPI)

```bash
GET https://payapi.market/house/agents
GET https://payapi.market/house/agents/<slug>
```

PayAPI's own agents. The list returns each agent's slug, name, task and price. The single-agent GET (free) returns its input schema and a worked example request. A POST to the same URL runs the job (paid). House agents accept Base, Solana, Algorand and Polygon; the 402 challenge lists them.

`POST /house/agents/task-router` (0.02 USDC) ranks live, settlement-verified APIs and agents for a plain-language task. Set `call` to true to request the top match. That request is a second payment, from you to the provider, at the provider's own price. PayAPI takes 0% of each job. Listing is free.

**Example:**
```bash
curl "https://payapi.market/house/agents/uk-school-lookup"
```

See `reference/house-agents.md` for a snapshot of the list. The live list is authoritative.

### 6. MCP Server (Optional)

```bash
POST https://payapi.market/mcp
```

Streamable HTTP, stateless. Tools:
- `search_apis`: Free-text search across the live catalogue.
- `list_apis`: Browse the live catalogue, optionally filtered to one category.
- `get_api`: Fetch a single live listing by its id or slug, including tracked_url (the URL to call, when present), base_url, price range, network and verification state.
- `submit_listing`: List one or more APIs. The minimum is a paid URL and contact_email. Free, rate limited, goes to pending review, and never sets payment_verified.
- `search_agents`: Search AI agents by business sector, name, or description.
- `get_quote`: One unpaid request to the listing's own route. Returns the provider's HTTP 402 unchanged, including payTo, amount and asset. It does not hold funds, sign or settle.

## How to Call a Listed API

### Step 1: Request Unpaid (Get the 402 Challenge)

```bash
curl -i "<tracked_url>"
# tracked_url is the URL to call when the listing includes it.
# It is the PayAPI path to the provider. base_url stays the provider address.
# If tracked_url is absent, call https://<base_url>/<paid_route> instead.
```

The provider returns `HTTP 402` with an x402 challenge, either in the JSON body or in the `PAYMENT-REQUIRED` header (base64-encoded JSON). **Handle both.**

### Step 2: Validate the Challenge

Pick the `accepts[]` entry for the chain you will pay on, and check before signing:
- `network` is the chain you intend to pay on (e.g. `eip155:8453` for Base)
- `asset` is the canonical USDC for that chain (see `reference/networks.md`)
- `amount` is in atomic units (USDC has 6 decimals, so `20000` = $0.02) and matches the listed price
- `payTo` is the address you expect

### Step 3: Pay and Retry

Sign the payment per the x402 spec with an x402 client library, then repeat the same request with the payment header (`PAYMENT-SIGNATURE` for x402 v2, `X-PAYMENT` for v1). The client libraries do this for you.

### Step 4: Check Settlement

Read the `PAYMENT-RESPONSE` header and, for anything that matters, confirm the USDC transfer to `payTo` on-chain. Do not trust the HTTP status alone: some providers return an error after settling.

## x402 Client Libraries

- **TypeScript:** `@x402/fetch` (or `@x402/axios`) with `@x402/evm`, `@x402/svm` or `@x402/avm`. Source: https://github.com/x402-foundation/x402/tree/main/typescript
- **Python:** the `x402` package on PyPI. Source: https://github.com/x402-foundation/x402/tree/main/python

## Safety Rules

**ALWAYS confirm with the human before spending.**

1. **Ask first.** Before any paid call, tell the user the API or agent, the price (from the 402 challenge), the network, and what you will do with the result.
2. **Use a per-call cap.** Agree a cap with the user (for example $0.10) and refuse any challenge above it without explicit approval. Prices vary by listing, and some cost more than $0.10 (PayAPI's own `hmo-licence-report` is $0.12).
3. **Use a dedicated wallet** with a small USDC balance. Never expose private keys or seed phrases.
4. **Fail safely.** Do not retry payments automatically. If a paid call fails, check settlement first; if it settled, you paid, so report it instead of paying again.

## What `payment_verified` Means

- `payment_verified: true` means PayAPI Market paid for **at least one route** on that listing from its own wallet, with on-chain settlement recorded. It does not mean every route was tested.
- `verified_routes[]` lists each paid route with `tx_hash`, `verified_at` and `receipt_url`; `verified_route_count` counts them.
- `networks[]` shows each advertised network and whether that network was settlement-verified.
- `test_payment_usdc` (and the deprecated `amount_usdc`) is the verification test payment, NOT the per-call price.
- **Per-call price:** use `price_min` and `price_max`. The live 402 challenge is authoritative.

## What Is NOT Guaranteed

- **Point in time:** verification is a past paid call, not a live health check.
- **Unverified listings:** with `verified_only=false` you also get listings nobody has paid for yet. Treat them as claims.
- **Other networks:** a network not marked settlement-verified in `networks[]` may be untested.
- **`mcp_endpoint` is a claim:** PayAPI Market does not probe it.

## Troubleshooting

**No settlement-verified match:** retry with `verified_only=false`, or use broader words.

**Payment failed:** check the wallet's USDC balance on that network, that the signed amount equals `amount`, and that `payTo` matches exactly (EVM addresses are case-insensitive; Solana and Algorand are case-sensitive).

**402 after paying:** check on-chain settlement first. If it settled, you paid; report it to the provider rather than paying again.

**Listing your own API:** send one paid URL and a contact email to `POST https://payapi.market/api/agent/submit-listing`, or call the MCP tool `submit_listing`. Submissions are rate-limited (10 per hour per wallet and per contact email, 50 per day per IP and per wallet).

## Example: Complete Flow (TypeScript, Base)

```javascript
import { wrapFetchWithPaymentFromConfig } from '@x402/fetch';
import { ExactEvmScheme } from '@x402/evm/exact/client';
import { privateKeyToAccount } from 'viem/accounts';

const CAP_ATOMIC = 100000n; // $0.10 in USDC atomic units (6 decimals)
const BASE_USDC = '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913';

// 1. Find a house agent (free)
const agent = await (await fetch('https://payapi.market/house/agents/uk-school-lookup')).json();
const body = JSON.stringify(agent.example_request.body);
const init = { method: 'POST', headers: { 'Content-Type': 'application/json' }, body };

// 2. Request unpaid and read the challenge (header or body)
const unpaid = await fetch(agent.url, init);
if (unpaid.status !== 402) throw new Error(`Expected 402, got ${unpaid.status}`);
const header = unpaid.headers.get('payment-required');
const challenge = header
  ? JSON.parse(Buffer.from(header, 'base64').toString('utf8'))
  : await unpaid.json();

// 3. Validate the Base entry against your cap
const accept = challenge.accepts.find((a) => a.network === 'eip155:8453');
if (!accept) throw new Error('No Base option');
if (accept.asset.toLowerCase() !== BASE_USDC) throw new Error('Unexpected asset');
if (BigInt(accept.amount) > CAP_ATOMIC) throw new Error('Over the per-call cap');

// 4. Confirm with the human here (price, network, purpose), then pay and retry
const account = privateKeyToAccount(process.env.WALLET_PRIVATE_KEY);
const fetchWithPayment = wrapFetchWithPaymentFromConfig(fetch, {
  schemes: [{ network: 'eip155:8453', client: new ExactEvmScheme(account) }],
});
const paid = await fetchWithPayment(agent.url, init);

// 5. Keep the settlement receipt and use the result
console.log('PAYMENT-RESPONSE:', paid.headers.get('payment-response'));
console.log(await paid.json());
```

## Reference Files

- `reference/endpoints.md`: Endpoint reference
- `reference/house-agents.md`: Snapshot of PayAPI's house agents and prices
- `reference/networks.md`: Networks and USDC contracts
- `reference/search.js`: Optional zero-dependency search helper (Node 18+)

## Further Reading

- Live catalogue summary and counts: https://payapi.market/llms.txt
- How verification works: https://payapi.market/how-we-verify
- Spend limits for agents: https://payapi.market/agent-spend-limits
- x402 protocol: https://github.com/x402-foundation/x402

---

**License:** CC0 1.0 (public domain). Use it freely.

**Version:** 1.0.1

**Last updated:** 2026-11-17
