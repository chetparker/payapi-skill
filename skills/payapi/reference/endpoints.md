# PayAPI Market Endpoints

Reference for PayAPI Market's public endpoints. Base URL: `https://payapi.market`

Discovery endpoints return JSON, allow CORS (`Access-Control-Allow-Origin: *`), and are free and read-only. They never return HTTP 402. Only provider routes and PayAPI's house agents (`POST /house/agents/<slug>`) ask for payment.

The response examples below show the main fields only. Extra fields may appear.

---

## Search APIs

```
GET /agent/search
```

Free-text search across live API listings.

| Parameter | Required | Default | Description |
|-----------|----------|---------|-------------|
| `q` | Yes | none | Search text (e.g. "uk property") |
| `verified_only` | No | `true` | Settlement-verified listings only |
| `network` | No | none | e.g. `base`, `solana`, `algorand` |
| `limit` | No | 20 | 1 to 100 |

```json
{
  "query": "uk property",
  "verified_only": true,
  "count": 1,
  "total_matches": 1,
  "results": [
    {
      "id": "uuid",
      "slug": "example-slug",
      "name": "Example API",
      "description": "...",
      "category": "Data",
      "provider_name": "Example Ltd",
      "base_url": "https://api.example.com",
      "price_min": 0.02,
      "price_max": 0.02,
      "network": "base",
      "network_id": "eip155:8453",
      "networks": [
        { "id": "eip155:8453", "key": "base", "label": "Base", "advertised": true, "settlement_verified": true }
      ],
      "payment_verified": true,
      "verified_route_count": 1,
      "endpoints_count": 1,
      "verified_routes": [
        {
          "method": "GET",
          "route": "/example",
          "network": "eip155:8453",
          "test_payment_usdc": 0.02,
          "tx_hash": "0x...",
          "verified_at": "2026-11-10T12:00:00Z",
          "receipt_url": "https://basescan.org/tx/0x..."
        }
      ],
      "reliability": { "score": 57.8, "band": "established", "computed_at": "..." },
      "mcp_endpoint": null,
      "marketplace_url": "https://payapi.market/marketplace/..."
    }
  ]
}
```

---

## List APIs

```
GET /agent/list
```

Browse by category, or page through the whole catalogue.

| Parameter | Required | Default | Description |
|-----------|----------|---------|-------------|
| `category` | No | all | `Data`, `Verification`, `Intelligence`, `Tools` or `Finance` |
| `network` | No | none | e.g. `base`, `solana`, `algorand` |
| `verified_only` | No | `true` | Settlement-verified listings only |
| `limit` | No | 100 | 1 to 500 |
| `offset` | No | 0 | Paging offset |
| `cursor` | No | none | `next_cursor` from a previous response (wins over `offset`) |

Filters apply before paging, so `total` is the full filtered count. When you pass `offset` or `cursor`, the response adds `offset`, `limit`, `next_cursor`, `next_offset` and `has_more`.

```json
{
  "category": null,
  "verified_only": true,
  "count": 100,
  "total": 1234,
  "categories": ["Data", "Finance", "Intelligence", "Tools", "Verification"],
  "results": [ ],
  "offset": 0,
  "limit": 100,
  "next_cursor": "opaque-string",
  "next_offset": 100,
  "has_more": true
}
```

---

## Get One Listing

```
GET /agent/get?id=<uuid_or_slug>
GET /agent/get/<uuid_or_slug>
```

Returns one listing, verified or not, with the same fields as a search result.

**Reliability bands** (`reliability.band`): `strong` (80 and up), `established` (50 to 79), `thin` (26 to 49), `caution` (25 or below), `unscored` (no score yet).

---

## Search Agents for Hire

```
GET /agent/services/search
```

Search live agents that do a job for a fee.

| Parameter | Required | Default | Description |
|-----------|----------|---------|-------------|
| `q` | No | none | What you need done |
| `category` | No | none | `Data`, `Verification`, `Intelligence`, `Tools` or `Finance` |
| `network` | No | none | `base`, `solana` or `algorand` |
| `max_price` | No | none | Highest price per job, in USDC |
| `verified_only` | No | `true` | Settlement-verified agents only |
| `sort` | No | `best` | `best`, `price`, `fastest` or `recent` |
| `limit` | No | 20 | 1 to 100 |
| `offset` | No | 0 | Paging offset |

Each result includes `slug`, `name`, `task`, `description`, `price_usdc`, `price_unit`, `networks`, `paid_route_url`, `paid_route_method`, `input_schema`, `example_input`, `verified` and `marketplace_url`.

---

## House Agents (by PayAPI)

```
GET  /house/agents          list (free)
GET  /house/agents/<slug>   details, input schema, example request (free)
POST /house/agents/<slug>   run the job (paid, x402)
```

```json
{
  "provider": "PayAPI",
  "network": "eip155:8453",
  "asset": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
  "agents": [
    {
      "slug": "uk-school-lookup",
      "name": "UK School Lookup by PayAPI",
      "task": "...",
      "category": "Data",
      "price_usdc": "0.02",
      "url": "https://payapi.market/house/agents/uk-school-lookup",
      "detail": "https://payapi.market/house/agents/uk-school-lookup"
    }
  ]
}
```

The single-agent GET adds `method`, `input_schema`, `output_schema`, `example_request`, `example_response`, `price_unit` and `uses_model`. An unpaid POST with a valid body returns 402 with the challenge in the `PAYMENT-REQUIRED` header; an invalid body returns 400. See `house-agents.md`.

---

## MCP Server

```
POST /mcp
```

Model Context Protocol over streamable HTTP (stateless). `GET /mcp` returns a JSON description of the server.

Tools: `search_apis`, `list_apis`, `get_api`, `submit_listing`, `search_agents` and `get_quote`. search_apis, list_apis, get_api and search_agents are free and read-only. submit_listing is free and rate limited. get_quote makes one unpaid request to the listing's own route and returns the provider's HTTP 402 unchanged, including payTo, amount and asset. It does not hold funds, sign or settle.

```bash
curl -X POST https://payapi.market/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"my-agent","version":"1.0"}}}'
```

---

## List an API

```
POST /api/agent/submit-listing
```

Free. The minimum is one paid URL and a contact email:

```json
{ "url": "https://api.example.com/paid-route", "contact_email": "you@example.com" }
```

- `url`, `paid_route_url`, or `urls` (up to 20 routes)
- `contact_email` (or `email`)
- Price, payTo, network, name and description are read from the route's HTTP 402 when omitted. Category defaults to `Data`.

Each route comes back as listed, pending or rejected. A submission never makes a listing settlement-verified by itself; PayAPI Market may test the route with a real paid call (up to $0.10 USDC on Base) first. Listing is free, and PayAPI takes 0% of each job.

**Rate limits:** 10 per hour per wallet and per contact email, 50 per day per IP and per wallet.

The MCP tool `submit_listing` does the same thing.

---

## Public Documents

| Path | What it is |
|------|------------|
| `/llms.txt` | Short catalogue summary with live counts (text/plain) |
| `/llms-full.txt` | Longer catalogue document (text/plain) |
| `/openapi.json` | OpenAPI description of the discovery endpoints |
| `/.well-known/x402` | x402 index of PayAPI's own first-party resources (not the full catalogue) |
| `/.well-known/mcp.json` | MCP server discovery document |
| `/.well-known/agent-card.json` | Agent card for the marketplace |
| `/skills/payapi/SKILL.md` | This skill |

---

## Notes

1. Discovery is free. If an `/agent/*` route ever returns 402, that is a bug.
2. `payment_verified` is per listing and means at least one route was paid for. Check `verified_routes[]` for the routes that were.
3. Listed prices are a guide. The live 402 challenge is authoritative.
4. A non-null `mcp_endpoint` is the provider's claim. PayAPI Market does not probe it.

---

**Last updated:** 2026-11-17
