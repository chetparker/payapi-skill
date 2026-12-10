# PayAPI Market skill

An agent skill for [PayAPI Market](https://payapi.market), the x402 marketplace. It teaches an agent to find an API or an agent for hire, read the price in the HTTP 402 before paying, and pay the provider per call in USDC with its own wallet. No API keys and no account.

As of 10 December 2026, [llms.txt](https://payapi.market/llms.txt) lists 5,129 settlement-verified APIs out of 6,350 listed, across 38,751 endpoints, plus 66 live agents for hire. Settlement-verified means PayAPI Market paid a real call to that route from its own wallet and got real product back, with the USDC receipt on-chain. The live counts are always in llms.txt.

Free to list, PayAPI takes 0% of each job.

## Install

With [skills.sh](https://skills.sh):

```bash
npx skills add chetparker/payapi-skill
```

As a Claude Code plugin:

```
/plugin install payapi --marketplace chetparker/payapi-skill
```

By hand: copy `skills/payapi` into your agent's skills folder, for example `~/.claude/skills/payapi`.

## What is in it

```
.claude-plugin/plugin.json        Claude plugin manifest
.claude-plugin/marketplace.json   Lets Claude Code install the plugin from this repo
skills/payapi/SKILL.md            The skill
skills/payapi/reference/
  endpoints.md                    Discovery endpoints and fields
  house-agents.md                 Snapshot of PayAPI's own agents and prices
  networks.md                     Networks and USDC contracts
  search.js                       Optional zero-dependency search helper (Node 18+)
```

The same skill is served live at https://payapi.market/skills/payapi/SKILL.md.

## Spending

Discovery is free and never spends money. The skill tells the agent to ask the human before any paid call, to agree a per-call cap, to use a dedicated wallet with a small USDC balance, and never to retry a payment automatically. The 402 challenge from the provider is the authoritative price.

## Licence

CC0 1.0. Use it freely.
